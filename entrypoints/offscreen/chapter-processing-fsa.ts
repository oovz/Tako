import {
  writeBlobToPath,
  type WriteBlobToPathResult,
} from "@/src/storage/fs-access"
import type {
  ChapterProcessingRuntime,
  ProcessChapterStreamingOptions,
} from "./chapter-processing-types"
import { toFsaWriteError } from "./error-categories"

export type ConflictPolicy = "uniquify" | "overwrite"

export function getConflictPolicy(
  opts: ProcessChapterStreamingOptions
): ConflictPolicy {
  return opts.settingsSnapshot.conflictPolicy
}

type WriteProgress = (bytesWritten: number) => void | Promise<void>

export async function writeFsaOutput(input: {
  beginFsaWrite: ChapterProcessingRuntime["beginFsaWrite"]
  dir: FileSystemDirectoryHandle
  path: string
  blob: Blob
  collisionPolicy: ConflictPolicy
  signal?: AbortSignal
  onBytesWritten?: WriteProgress
}): Promise<WriteBlobToPathResult> {
  const settled = Promise.withResolvers<void>()
  try {
    await input.beginFsaWrite(settled.promise)
    return await writeBlobToPath(
      input.dir,
      input.path,
      input.blob,
      input.collisionPolicy,
      {
        signal: input.signal,
        onBytesWritten: abortableProgress(input.onBytesWritten, input.signal),
      }
    )
  } catch (error) {
    if (input.signal?.aborted) throw error
    throw toFsaWriteError(error)
  } finally {
    settled.resolve()
  }
}

// Cancellation can hold the background task gate that a progress reply needs.
// Stop waiting for that reply so the stream can abort and clean up its file.
function abortableProgress(
  report?: WriteProgress,
  signal?: AbortSignal
): WriteProgress | undefined {
  if (!report || !signal) return report
  return async (bytes) => {
    if (signal.aborted) return
    const canceled = Promise.withResolvers<void>()
    const onAbort = () => canceled.resolve()
    signal.addEventListener("abort", onAbort, { once: true })
    try {
      await Promise.race([report(bytes), canceled.promise])
    } finally {
      signal.removeEventListener("abort", onAbort)
    }
  }
}

export async function resolveChapterWritableRoot(
  runtime: ChapterProcessingRuntime,
  input: {
    directoryHandleId?: string
    abortSignal?: AbortSignal
  }
): Promise<FileSystemDirectoryHandle> {
  try {
    if (!input.directoryHandleId) {
      throw new Error("Custom folder is not configured")
    }
    return await runtime.resolveWritableDownloadRoot(input.directoryHandleId)
  } catch (error) {
    if (input.abortSignal?.aborted) {
      throw new Error("job-cancelled", { cause: error })
    }
    throw error
  }
}
