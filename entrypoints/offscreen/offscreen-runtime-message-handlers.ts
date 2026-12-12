import { refreshOffscreenDiagnosticPreference } from "@/src/runtime/diagnostic-preference"
import { flushDiagnostics } from "@/src/runtime/logger"
import type { RuntimeMessageHandlerMap } from "@/src/runtime/runtime-message-dispatcher"
import type {
  OffscreenInitializationState,
  RuntimeMessageRequest,
  RuntimeMessageResponse,
} from "@/src/runtime/runtime-message-contracts"
import type { OffscreenJobState } from "@/src/runtime/offscreen-job-contracts"

type OffscreenDownloadChapterPayload =
  RuntimeMessageRequest<"OFFSCREEN_DOWNLOAD_CHAPTER">["payload"]
type OffscreenParseSeriesHtmlPayload =
  RuntimeMessageRequest<"OFFSCREEN_PARSE_SERIES_HTML">["payload"]

export interface OffscreenWorkerRuntime {
  readonly documentInstanceId: string
  initialize: () => Promise<void>
  processDownloadChapter: (
    payload: OffscreenDownloadChapterPayload
  ) => Promise<
    Omit<
      Extract<
        RuntimeMessageResponse<"OFFSCREEN_DOWNLOAD_CHAPTER">,
        { success: true }
      >,
      "success"
    >
  >
  parseSeriesHtml: (
    payload: OffscreenParseSeriesHtmlPayload
  ) => Promise<RuntimeMessageResponse<"OFFSCREEN_PARSE_SERIES_HTML">>
  fetchCoverPreview: (
    payload: RuntimeMessageRequest<"OFFSCREEN_FETCH_COVER_PREVIEW">["payload"]
  ) => Promise<RuntimeMessageResponse<"OFFSCREEN_FETCH_COVER_PREVIEW">>
  cancelCoverPreview: (requestId: string) => boolean
  cancelSeriesHtml: (requestId: string) => boolean
  cancelJob: (
    input: RuntimeMessageRequest<"OFFSCREEN_CANCEL_JOB">["payload"]
  ) => Promise<
    Omit<
      Extract<
        RuntimeMessageResponse<"OFFSCREEN_CANCEL_JOB">,
        { success: true }
      >,
      "success"
    >
  >
  revokeBlobUrl: (
    input: RuntimeMessageRequest<"REVOKE_BLOB_URL">["payload"]
  ) => boolean
  getJobState: (
    input: RuntimeMessageRequest<"OFFSCREEN_CANCEL_JOB">["payload"]
  ) => OffscreenJobState | null
  getActiveJobCount: () => number
  getActiveTransientWorkCount: () => number
  getActiveTaskIds: () => string[]
}

export function createOffscreenRuntimeMessageHandlers(
  worker: OffscreenWorkerRuntime,
  getInitializationState: () => OffscreenInitializationState
): RuntimeMessageHandlerMap<"offscreen"> {
  return {
    OFFSCREEN_FETCH_COVER_PREVIEW: (message) =>
      worker.fetchCoverPreview(message.payload),
    OFFSCREEN_CANCEL_COVER_PREVIEW: (message) => {
      worker.cancelCoverPreview(message.payload.requestId)
      return { success: true }
    },
    OFFSCREEN_DOWNLOAD_CHAPTER: async (message) => ({
      success: true,
      ...(await worker.processDownloadChapter(message.payload)),
    }),
    REFRESH_OFFSCREEN_DIAGNOSTIC_PREFERENCE: () => {
      void refreshOffscreenDiagnosticPreference()
      return { success: true }
    },
    FLUSH_OFFSCREEN_DIAGNOSTICS: async ({ payload }) => {
      if (
        payload.documentInstanceId &&
        payload.documentInstanceId !== worker.documentInstanceId
      ) {
        return { success: false, error: "Offscreen document has changed" }
      }
      await flushDiagnostics()
      return { success: true }
    },
    OFFSCREEN_STATUS: () => ({
      success: true,
      initializationState: getInitializationState(),
      documentInstanceId: worker.documentInstanceId,
      activeJobCount: worker.getActiveJobCount(),
      activeTransientWorkCount: worker.getActiveTransientWorkCount(),
      activeTaskIds: [...new Set(worker.getActiveTaskIds())].sort(
        (left, right) => left.localeCompare(right)
      ),
    }),
    OFFSCREEN_QUERY_JOB: (message) => ({
      success: true,
      requestId: message.payload.requestId,
      job: worker.getJobState(message.payload.identity),
    }),
    OFFSCREEN_CANCEL_JOB: async (message) => ({
      success: true,
      ...(await worker.cancelJob(message.payload)),
    }),
    OFFSCREEN_PARSE_SERIES_HTML: async (message) =>
      await worker.parseSeriesHtml(message.payload),
    OFFSCREEN_CANCEL_SERIES_HTML: (message) => ({
      success: true,
      canceled: worker.cancelSeriesHtml(message.payload.requestId),
    }),
    REVOKE_BLOB_URL: (message) =>
      worker.revokeBlobUrl(message.payload)
        ? { success: true }
        : {
            success: false,
            error: "Blob URL identity does not match a pending output",
          },
  }
}
