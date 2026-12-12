import { afterEach, describe, expect, it, vi } from "vitest"
import { cancelOffscreenJob } from "@/entrypoints/background/offscreen-lifecycle"
import * as fsAccess from "@/src/storage/fs-access"
import { SHONEN_JUMP_PLUS_SCRAMBLED_PNG } from "@/tests/e2e/fixtures/mock-data/site-integrations/shonenjumpplus/scrambled-image-fixture"
import {
  backgroundOutputRuntime,
  disposeBackgroundOutputRuntime,
} from "./background-output-runtime"

afterEach(async () => {
  try {
    await disposeBackgroundOutputRuntime()
  } finally {
    vi.restoreAllMocks()
    vi.clearAllTimers()
    vi.useRealTimers()
    vi.unstubAllGlobals()
  }
})

function delayedFolder(existing: boolean) {
  const files = new Map<string, Uint8Array>()
  const writes = [Promise.withResolvers<void>(), Promise.withResolvers<void>()]
  const cleanup = [Promise.withResolvers<void>(), Promise.withResolvers<void>()]
  const opened: string[] = []
  const aborted: string[] = []
  const root = {
    queryPermission: async () => "granted",
    getDirectoryHandle: async (): Promise<FileSystemDirectoryHandle> =>
      root as unknown as FileSystemDirectoryHandle,
    getFileHandle: async (name: string, options?: { create?: boolean }) => {
      if (!files.has(name)) {
        if (!existing && !options?.create)
          throw new DOMException("Missing file", "NotFoundError")
        files.set(name, new Uint8Array(existing ? [42] : []))
      }
      return {
        createWritable: async () => {
          const index = opened.length
          opened.push(name)
          const chunks: Uint8Array[] = []
          return {
            write: async (data: Uint8Array) => {
              chunks.push(data)
              await writes[index]?.promise
            },
            close: async () => {
              files.set(name, new Uint8Array(Buffer.concat(chunks)))
            },
            abort: async () => {
              aborted.push(name)
              await cleanup[index]?.promise
            },
          }
        },
      }
    },
    removeEntry: async (name: string) => files.delete(name),
  }
  vi.spyOn(fsAccess, "loadDownloadRootHandle").mockResolvedValue(
    root as unknown as FileSystemDirectoryHandle
  )
  return { files, writes, cleanup, opened, aborted }
}

describe("cancellation during folder output", () => {
  it.each([
    { policy: "overwrite", existing: false, last: 0 },
    { policy: "overwrite", existing: false, last: 1 },
    { policy: "overwrite", existing: true, last: 0 },
    { policy: "uniquify", existing: false, last: 1 },
  ] as const)(
    "protects the next task's files when writer $last finishes last ($policy, existing=$existing)",
    async ({ policy, existing, last }) => {
      const runtime = await backgroundOutputRuntime()
      const folder = delayedFolder(existing)
      runtime.settings.downloads.destination = "file-system-access"
      runtime.settings.downloads.customDirectoryHandleId = "test-folder"
      runtime.settings.downloads.conflictPolicy = policy
      runtime.settings.globalPolicy.image.concurrency = 2
      await runtime.enqueue("first")
      await runtime.enqueue("next")
      try {
        await runtime.scheduler.activate()
        await vi.waitFor(() => expect(folder.opened).toHaveLength(2), {
          interval: 1,
          timeout: 2000,
        })
        const lease = (await runtime.queue.getActiveDispatchLease())!
        const identity = {
          jobId: lease.jobId,
          attempt: lease.attempt,
          taskId: lease.taskId,
          chapterId: lease.chapterId,
          fingerprint: lease.fingerprint,
          documentInstanceId: lease.documentInstanceId!,
        }

        // One writer awaits progress from the background. The other is still writing.
        runtime.holdProgress()
        folder.writes[0]!.resolve()
        await vi.advanceTimersByTimeAsync(1)
        const cancel = runtime.cancellation.cancelTask("first", "cancel")
        await vi.waitFor(() => expect(runtime.cancellations).toHaveLength(1))
        const replayed = vi.fn()
        const replay = cancelOffscreenJob(identity).then(replayed)
        await vi.advanceTimersByTimeAsync(1)
        expect(runtime.worker.getJobState(identity)?.status).toBe("active")
        expect(runtime.worker.getActiveTaskIds()).toEqual(["first"])
        expect(runtime.worker.getActiveJobCount()).toBe(1)
        expect(folder.aborted).toEqual([folder.opened[0]])

        folder.writes[1]!.resolve()
        await vi.waitFor(() => expect(folder.aborted).toHaveLength(2))
        folder.cleanup[1 - last].resolve()
        await vi.advanceTimersByTimeAsync(1)
        expect(replayed).not.toHaveBeenCalled()
        expect(await runtime.queue.getTask("first")).toMatchObject({
          status: "canceled",
        })
        expect(await runtime.queue.getActiveDispatchLease()).toMatchObject({
          taskId: "first",
        })
        await runtime.scheduler.activate()
        expect(runtime.dispatches).toHaveLength(1)

        folder.cleanup[last].resolve()
        await expect(cancel).resolves.toMatchObject({ queueCanContinue: true })
        await replay
        expect(replayed).toHaveBeenCalledWith(true)
        expect(runtime.worker.getJobState(identity)?.status).toBe("canceled")
        expect(folder.files.size).toBe(existing ? 2 : 0)
        await runtime.scheduler.activate()
        await vi.waitFor(
          async () =>
            expect(await runtime.queue.getTask("next")).toMatchObject({
              status: "completed",
            }),
          { interval: 1, timeout: 2000 }
        )
        runtime.releaseProgress()
        await vi.advanceTimersByTimeAsync(1)
        expect(folder.files.size).toBe(2)
        for (const name of folder.opened.slice(0, 2))
          expect(folder.files.get(name)).toEqual(
            new Uint8Array(SHONEN_JUMP_PLUS_SCRAMBLED_PNG)
          )
      } finally {
        for (const write of folder.writes) write.resolve()
        for (const cleanup of folder.cleanup) cleanup.resolve()
        runtime.releaseProgress()
      }
    }
  )
})
