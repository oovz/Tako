import type { CurrentSeriesContext } from "./tab-cache"
import type { HistoryRepository } from "@/src/storage/history-repository"
import type { QueueRepository } from "@/src/storage/queue-repository"
import type { SiteIntegrationEnablementService } from "@/src/storage/site-integration-enablement-service"
import { getDefinition, isEnabled } from "@/src/site-integrations/catalog"
import { hasIntegrationHostPermission } from "@/src/site-integrations/host-permission-service"
import { sendRuntimeMessage } from "@/src/runtime/send-runtime-message"
import type { RuntimeMessageHandlerMap } from "@/src/runtime/runtime-message-dispatcher"
import type { RuntimeMessageRequest } from "@/src/runtime/runtime-message-contracts"
import type { RateLimitService } from "@/src/runtime/rate-limit"
import type { OffscreenDocumentAdmissionContext } from "@/src/runtime/resolve-series-data-offscreen"
import { COVER_PREVIEW_TIMEOUT_MS } from "@/src/runtime/cover-preview-contracts"

export interface CoverPreviewDependencies {
  ensureRuntimeReady: () => Promise<void>
  getCurrentSeriesContext: (
    tabId: number,
    windowId: number
  ) => Promise<CurrentSeriesContext | undefined>
  queueRepository: Pick<QueueRepository, "getTask">
  historyRepository: Pick<HistoryRepository, "getSeriesHistory">
  siteIntegrationEnablementService: Pick<
    SiteIntegrationEnablementService,
    "getAll"
  >
  rateLimitService: Pick<RateLimitService, "resolveEffectivePolicy">
  ensureNetworkReady: (integrationId: string) => Promise<void>
  admit: <T>(
    operation: (context: OffscreenDocumentAdmissionContext) => Promise<T>
  ) => Promise<T>
}

export type CoverPreviewHandlers = Pick<
  RuntimeMessageHandlerMap<"background">,
  "GET_COVER_PREVIEW" | "CANCEL_COVER_PREVIEW"
>

class BackgroundCoverPreviewHandlers {
  constructor(private readonly deps: CoverPreviewDependencies) {}
  private readonly pending = new Map<
    string,
    {
      owner: string
      controller: AbortController
      dispatched: boolean
    }
  >()

  private failure() {
    return {
      success: false as const,
      error: "Cover preview is unavailable",
    }
  }

  private owner(sender: chrome.runtime.MessageSender) {
    return sender.documentId ?? sender.url ?? ""
  }

  private async resolveCover(
    source: RuntimeMessageRequest<"GET_COVER_PREVIEW">["payload"]["source"]
  ) {
    if (source.kind === "task") return this.resolveTaskCover(source.taskId)
    if (source.kind === "history") {
      const history = await this.deps.historyRepository.getSeriesHistory(
        source.siteIntegrationId,
        source.seriesId
      )
      const chapter = history?.downloadedChapters.find(
        (record) =>
          record.siteIntegrationId === source.siteIntegrationId &&
          record.seriesId === source.seriesId &&
          record.chapterId === source.chapterId
      )
      return chapter?.seriesCoverUrl
        ? {
            integrationId: chapter.siteIntegrationId,
            coverUrl: chapter.seriesCoverUrl,
          }
        : undefined
    }
    const current = await this.deps.getCurrentSeriesContext(
      source.tabId,
      source.windowId
    )
    if (
      !current ||
      current.windowId !== source.windowId ||
      current.revision !== source.seriesRevision ||
      current.context.mangaId !== source.seriesId
    )
      return undefined
    return current.context.metadata?.coverUrl
      ? {
          integrationId: current.context.siteIntegrationId,
          coverUrl: current.context.metadata.coverUrl,
        }
      : undefined
  }

  private async resolveTaskCover(taskId: string) {
    const task = await this.deps.queueRepository.getTask(taskId)
    return task?.seriesCoverUrl
      ? {
          integrationId: task.siteIntegrationId,
          coverUrl: task.seriesCoverUrl,
        }
      : undefined
  }

  async handleGetCoverPreview(
    message: Parameters<
      RuntimeMessageHandlerMap<"background">["GET_COVER_PREVIEW"]
    >[0],
    sender: Parameters<
      RuntimeMessageHandlerMap<"background">["GET_COVER_PREVIEW"]
    >[1]
  ): Promise<
    Awaited<
      ReturnType<RuntimeMessageHandlerMap<"background">["GET_COVER_PREVIEW"]>
    >
  > {
    const { requestId, source } = message.payload
    if (this.pending.has(requestId) || this.pending.size >= 16)
      return this.failure()
    const entry = {
      owner: this.owner(sender),
      controller: new AbortController(),
      dispatched: false,
    }
    this.pending.set(requestId, entry)
    const cancel = () => {
      if (entry.dispatched)
        void sendRuntimeMessage({
          target: "offscreen",
          type: "OFFSCREEN_CANCEL_COVER_PREVIEW",
          payload: { requestId },
        }).catch(() => undefined)
    }
    entry.controller.signal.addEventListener("abort", cancel, { once: true })
    let timeout: ReturnType<typeof setTimeout> | undefined
    const aborted = new Promise<never>((_, reject) => {
      entry.controller.signal.addEventListener(
        "abort",
        () => reject(new Error("Cover preview canceled")),
        { once: true }
      )
      timeout = setTimeout(
        () => entry.controller.abort(),
        COVER_PREVIEW_TIMEOUT_MS
      )
    })

    try {
      return await Promise.race([
        this.loadPreview(requestId, source, entry),
        aborted,
      ])
    } catch {
      return this.failure()
    } finally {
      clearTimeout(timeout)
      entry.controller.signal.removeEventListener("abort", cancel)
      this.pending.delete(requestId)
    }
  }

  private async loadPreview(
    requestId: string,
    source: RuntimeMessageRequest<"GET_COVER_PREVIEW">["payload"]["source"],
    entry: { controller: AbortController; dispatched: boolean }
  ) {
    await this.deps.ensureRuntimeReady()
    entry.controller.signal.throwIfAborted()
    const cover = await this.resolveCover(source)
    if (
      !cover ||
      !getDefinition(cover.integrationId)?.shipped ||
      !isEnabled(
        cover.integrationId,
        await this.deps.siteIntegrationEnablementService.getAll()
      ) ||
      !(await hasIntegrationHostPermission(cover.integrationId))
    )
      return this.failure()
    await this.deps.ensureNetworkReady(cover.integrationId)
    const rateLimitSettings = {
      image: await this.deps.rateLimitService.resolveEffectivePolicy(
        cover.integrationId,
        "image"
      ),
      chapter: await this.deps.rateLimitService.resolveEffectivePolicy(
        cover.integrationId,
        "chapter"
      ),
    }
    entry.controller.signal.throwIfAborted()
    const admitted = await this.deps.admit((context) => {
      entry.controller.signal.throwIfAborted()
      const reservation = context.reserveTransientWork()
      entry.dispatched = true
      const response = sendRuntimeMessage({
        target: "offscreen",
        type: "OFFSCREEN_FETCH_COVER_PREVIEW",
        payload: { requestId, ...cover, rateLimitSettings },
      })
      return Promise.resolve({ response, reservation })
    })
    try {
      const response = await admitted.response
      entry.controller.signal.throwIfAborted()
      return response
    } finally {
      admitted.reservation.release()
    }
  }

  handleCancelCoverPreview(
    message: Parameters<
      RuntimeMessageHandlerMap<"background">["CANCEL_COVER_PREVIEW"]
    >[0],
    sender: Parameters<
      RuntimeMessageHandlerMap<"background">["CANCEL_COVER_PREVIEW"]
    >[1]
  ): Promise<
    Awaited<
      ReturnType<RuntimeMessageHandlerMap<"background">["CANCEL_COVER_PREVIEW"]>
    >
  > {
    const entry = this.pending.get(message.payload.requestId)
    if (entry?.owner === this.owner(sender)) entry.controller.abort()
    return Promise.resolve({ success: true })
  }
}

export function createBackgroundCoverPreviewMessageHandlers(
  deps: CoverPreviewDependencies
): CoverPreviewHandlers {
  const handlers = new BackgroundCoverPreviewHandlers(deps)
  return {
    GET_COVER_PREVIEW: handlers.handleGetCoverPreview.bind(handlers),
    CANCEL_COVER_PREVIEW: handlers.handleCancelCoverPreview.bind(handlers),
  }
}
