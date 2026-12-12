import { HistoryRepository } from "@/src/storage/history-repository"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import {
  NativeOutputCoordinator,
  type NativeOutputCoordinatorDependencies,
} from "@/entrypoints/background/native-output-coordinator"
import { initializeFromStorage } from "@/entrypoints/background/initialize-from-storage"
import { isBlobProducerAbsent } from "@/entrypoints/background/native-output-blob-revocation"
import { OffscreenJobTerminalCoordinator } from "@/entrypoints/background/offscreen-job-terminal-coordinator"
import {
  hasOffscreenDocument,
  scheduleOffscreenCloseIfIdle,
} from "@/entrypoints/background/offscreen-lifecycle"
import {
  closeProcessingDocument,
  createProcessingDocument,
} from "@/entrypoints/background/processing-document"
import { QueueScheduler } from "@/entrypoints/background/queue-scheduler"
import type { DownloadTaskExecutor } from "@/entrypoints/background/download-task-executor"
import { createDispatchLease } from "@/src/runtime/dispatch-lease"
import type { OffscreenJobState } from "@/src/runtime/offscreen-job-contracts"
import { InvalidDurableStateError } from "@/src/runtime/runtime-phase-errors"
import { createTaskSettingsSnapshot } from "@/src/runtime/settings-snapshot"
import { LOCAL_STORAGE_KEYS } from "@/src/runtime/storage-keys"
import { DEFAULT_SETTINGS } from "@/src/domain/settings/defaults"
import { toQueueTaskSummary } from "@/src/runtime/queue-task-summary"
import { NativeOutputRepository } from "@/src/storage/native-output-repository"
import { QueueProjectionService } from "@/src/storage/queue-projection-service"
import { QueueRepository } from "@/src/storage/queue-repository"
import { SettingsRepository } from "@/src/storage/settings-repository"
import type { DownloadTaskState } from "@/src/domain/queue/state"

const jobIdentity = {
  jobId: "job-1",
  attempt: 1,
  taskId: "task-1",
  chapterId: "chapter-1",
  fingerprint: "a".repeat(64),
  documentInstanceId: "document-instance-1",
}

const output = {
  ...jobIdentity,
  outputId: "output-1",
  outputIndex: 0,
  outputCount: 1,
  fileUrl: "blob:output-1",
  filename: "Series/Chapter 1.cbz",
  outputKind: "archive" as const,
}

function activeTask(): DownloadTaskState {
  return {
    id: output.taskId,
    siteIntegrationId: "mangadex",
    mangaId: "series-1",
    seriesTitle: "Series",
    chapters: [
      {
        requestedPath: "Tako/Chapter.cbz",
        id: output.chapterId,
        url: "https://mangadex.org/chapter/chapter-1",
        title: "Chapter 1",
        index: 0,
        status: "downloading",
        dispatchAttempt: output.attempt,
        lastUpdated: 1,
      },
    ],
    status: "downloading",
    created: 1,
    started: 2,
    settingsSnapshot: createTaskSettingsSnapshot(DEFAULT_SETTINGS, "mangadex"),
  }
}

function completeDownloadItem(): chrome.downloads.DownloadItem {
  return {
    id: 42,
    url: output.fileUrl,
    finalUrl: output.fileUrl,
    filename: output.filename,
    incognito: false,
    danger: "safe",
    mime: "application/vnd.comicbook+zip",
    startTime: new Date(10).toISOString(),
    endTime: new Date(20).toISOString(),
    estimatedEndTime: new Date(20).toISOString(),
    state: "complete",
    paused: false,
    canResume: false,
    referrer: "",
    error: undefined,
    bytesReceived: 1,
    totalBytes: 1,
    fileSize: 1,
    exists: true,
    byExtensionId: "extension-id",
    byExtensionName: "Tako",
  }
}

describe("native output cold-start recovery", () => {
  let local: Record<string, unknown>
  let download: ReturnType<typeof vi.fn>
  let search: ReturnType<typeof vi.fn>
  let revoke: ReturnType<typeof vi.fn>
  let settingsRepository: SettingsRepository

  const queueScheduler = {
    requestContinuation: vi.fn(),
    resumeTask: vi.fn(async () => undefined),
    isTaskActive: vi.fn(() => false),
  } as unknown as QueueScheduler

  beforeEach(() => {
    local = {
      [LOCAL_STORAGE_KEYS.downloadQueue]: [activeTask()],
      [LOCAL_STORAGE_KEYS.activeDispatchLease]: {
        ...createDispatchLease({
          ...jobIdentity,
          saveMode: "downloads-api",
          now: 100,
        }),
        documentInstanceId: jobIdentity.documentInstanceId,
      },
      [LOCAL_STORAGE_KEYS.pendingUndoActions]: [],
    }
    download = vi.fn(async () => 42)
    search = vi.fn(async () => [] as chrome.downloads.DownloadItem[])
    revoke = vi.fn(async () => undefined)
    settingsRepository = new SettingsRepository("warn")
    vi.stubGlobal("chrome", {
      runtime: { id: "extension-id" },
      storage: {
        local: {
          get: vi.fn(async (keys: string | string[]) => {
            const requested = Array.isArray(keys) ? keys : [keys]
            return Object.fromEntries(
              requested
                .filter((key) => key in local)
                .map((key) => [key, structuredClone(local[key])])
            )
          }),
          set: vi.fn(async (values: Record<string, unknown>) => {
            Object.assign(local, structuredClone(values))
          }),
          remove: vi.fn(async (keys: string | string[]) => {
            for (const key of Array.isArray(keys) ? keys : [keys])
              delete local[key]
          }),
        },
        session: { set: vi.fn(async () => undefined) },
      },
      action: {
        setBadgeText: vi.fn(async () => undefined),
        setBadgeBackgroundColor: vi.fn(async () => undefined),
      },
      downloads: { download, search },
    } as unknown as typeof chrome)
    vi.spyOn(settingsRepository, "getSettings").mockResolvedValue({
      downloads: { suppressSaveAsDialog: true },
    } as Awaited<ReturnType<typeof settingsRepository.getSettings>>)
  })

  afterEach(() => vi.unstubAllEnvs())

  function createRuntime(
    queryOffscreenJob: NativeOutputCoordinatorDependencies["queryOffscreenJob"] = async (
      identity
    ) => ({
      ...identity,
      status: "active",
      stage: "saving",
      lastSequence: 1,
    })
  ) {
    const queueRepository = new QueueRepository(
      new QueueProjectionService(),
      new HistoryRepository()
    )
    const repository = new NativeOutputRepository()
    const coordinator = new NativeOutputCoordinator({
      settingsRepository,
      repository,
      queueRepository,
      queryOffscreenJob,
      requestBlobRevocation:
        revoke as NativeOutputCoordinatorDependencies["requestBlobRevocation"],
      isBlobProducerAbsent: import.meta.env.FIREFOX
        ? isBlobProducerAbsent
        : undefined,
      ensureLivenessAlarm: vi.fn(async () => undefined),
    })
    return { queueRepository, repository, coordinator }
  }

  function finalizationDependencies() {
    return {
      settingsRepository,
      historyRepository: {} as never,
    }
  }

  function observeDownloads(...items: chrome.downloads.DownloadItem[]) {
    search.mockImplementation(
      async ({ id, url }: chrome.downloads.DownloadQuery) =>
        items.filter(
          (item) =>
            (id ?? item.id) === item.id && (url ?? item.url) === item.url
        )
    )
  }

  it.each([true, false])(
    "uses the task's Save As preference after the default changes (suppress=%s)",
    async (suppressSaveAsDialog) => {
      const task = activeTask()
      task.settingsSnapshot = createTaskSettingsSnapshot(
        {
          ...DEFAULT_SETTINGS,
          downloads: { ...DEFAULT_SETTINGS.downloads, suppressSaveAsDialog },
        },
        task.siteIntegrationId
      )
      local[LOCAL_STORAGE_KEYS.downloadQueue] = [task]
      vi.mocked(settingsRepository.getSettings).mockResolvedValue({
        ...DEFAULT_SETTINGS,
        downloads: {
          ...DEFAULT_SETTINGS.downloads,
          suppressSaveAsDialog: !suppressSaveAsDialog,
        },
      })

      const { coordinator, queueRepository } = createRuntime()
      await queueRepository.initialize()
      await coordinator.handleOutputReady(output)
      expect(download).toHaveBeenCalledWith(
        expect.objectContaining({ saveAs: !suppressSaveAsDialog })
      )
    }
  )

  it.each([0, 1, 2])(
    "retains the producer cause across a cold settlement with %i requested outputs",
    async (requested) => {
      const first = createRuntime()
      await first.queueRepository.initialize()
      const hasUncertainOutput = requested === 2
      await seedOpenManifest(first, requested, hasUncertainOutput ? [0] : [])
      if (hasUncertainOutput) {
        await first.repository.markAcceptanceUnknown({
          outputId: "output-0",
          now: 210,
        })
      }
      const terminal = new OffscreenJobTerminalCoordinator(
        first.queueRepository,
        first.coordinator,
        queueScheduler,
        finalizationDependencies()
      )
      const producerError = {
        errorMessage: hasUncertainOutput
          ? "Image fetch failed"
          : "Archive size exceeds byte limit",
        errorCategory: hasUncertainOutput
          ? ("network_unavailable" as const)
          : ("archive_creation_failed" as const),
      }
      await terminal.settle({
        ...jobIdentity,
        sequence: 2,
        stage: "archiving",
        terminalAt: 300,
        outcome: {
          status: "failed",
          outputsRequested: requested,
          outputsCommitted: 0,
          outputsFailedBeforeHandoff: hasUncertainOutput ? 1 : requested,
          ...producerError,
        },
      })
      expect(
        await first.repository.getManifest(jobIdentity.jobId)
      ).toMatchObject({ phase: "sealed", ...producerError })

      const cold = createRuntime()
      await cold.queueRepository.initialize()
      const effects = await cold.coordinator.initialize()
      const failed = await cold.queueRepository.getTask(jobIdentity.taskId)
      expect(failed).toMatchObject({
        status: "failed",
        ...producerError,
        chapters: [
          {
            status: "failed",
            ...producerError,
            ...(hasUncertainOutput
              ? { nativeOutputSettlement: { outputUncertain: true } }
              : {}),
          },
        ],
      })
      expect(download).not.toHaveBeenCalled()
      expect(await new HistoryRepository().getDownloadedChapters()).toEqual([])
      for (const effect of effects)
        await cold.coordinator.acknowledgeSettlement(effect)
      await cold.coordinator.reconcile()
      const reloaded = new QueueRepository(
        new QueueProjectionService(),
        new HistoryRepository()
      )
      await reloaded.initialize()
      expect(await reloaded.getTask(jobIdentity.taskId)).toEqual(failed)
    }
  )

  it.each(["completed", "failed"] as const)(
    "retains chapter failure causes when the final chapter is %s across a cold read",
    async (finalStatus) => {
      const initial = activeTask()
      initial.chapters.push({
        ...initial.chapters[0],
        id: "chapter-2",
        title: "Chapter 2",
        index: 1,
        status: "queued",
        dispatchAttempt: undefined,
      })
      local[LOCAL_STORAGE_KEYS.downloadQueue] = [initial]
      const runtime = createRuntime()
      await runtime.queueRepository.initialize()
      const terminal = new OffscreenJobTerminalCoordinator(
        runtime.queueRepository,
        runtime.coordinator,
        queueScheduler,
        finalizationDependencies()
      )
      const earlierFailure = {
        errorMessage: "Archive size exceeds byte limit",
        errorCategory: "archive_creation_failed" as const,
      }
      await terminal.settle({
        ...jobIdentity,
        sequence: 2,
        stage: "archiving",
        terminalAt: 300,
        outcome: {
          status: "failed",
          outputsRequested: 0,
          outputsCommitted: 0,
          outputsFailedBeforeHandoff: 0,
          ...earlierFailure,
        },
      })
      const firstEffects = await runtime.coordinator.reconcile()
      for (const effect of firstEffects)
        await runtime.coordinator.acknowledgeSettlement(effect)
      expect(
        await runtime.queueRepository.getTask(jobIdentity.taskId)
      ).toMatchObject({
        status: "downloading",
        chapters: [
          { status: "failed", ...earlierFailure },
          { status: "queued" },
        ],
      })

      const lastIdentity = {
        ...jobIdentity,
        jobId: "job-2",
        chapterId: "chapter-2",
      }
      const lease = {
        ...createDispatchLease({
          ...lastIdentity,
          saveMode: "downloads-api",
          now: 400,
        }),
        documentInstanceId: lastIdentity.documentInstanceId,
      }
      expect(
        await runtime.queueRepository.beginChapterDispatch({
          taskId: lastIdentity.taskId,
          chapterId: lastIdentity.chapterId,
          lease,
          expectedPreviousLease: null,
          now: 400,
        })
      ).toMatchObject({ outcome: "applied" })
      const finalFailure = {
        errorMessage: "The provider became unavailable",
        errorCategory: "network_unavailable" as const,
      }
      if (finalStatus === "completed") {
        await runtime.coordinator.handleOutputReady({
          ...output,
          ...lastIdentity,
          outputId: "output-2",
        })
      }
      await terminal.settle({
        ...lastIdentity,
        sequence: 2,
        stage: "saving",
        terminalAt: 500,
        outcome: {
          status: finalStatus,
          outputsRequested: finalStatus === "completed" ? 1 : 0,
          outputsCommitted: 0,
          outputsFailedBeforeHandoff: 0,
          ...(finalStatus === "failed" ? finalFailure : {}),
        },
      })
      if (finalStatus === "completed")
        search.mockResolvedValue([completeDownloadItem()])
      const cold = createRuntime()
      await cold.queueRepository.initialize()
      await cold.coordinator.initialize()
      const reloaded = new QueueRepository(
        new QueueProjectionService(),
        new HistoryRepository()
      )
      await reloaded.initialize()
      const settled = await reloaded.getTask(jobIdentity.taskId)
      const expectedFailure = earlierFailure
      expect(settled).toMatchObject({
        status: finalStatus === "completed" ? "partial_success" : "failed",
        ...expectedFailure,
        chapters: [
          { status: "failed", ...earlierFailure },
          { status: finalStatus },
        ],
      })
      expect(toQueueTaskSummary(settled!)).toMatchObject({
        failureCategory: expectedFailure.errorCategory,
      })
    }
  )

  it.each([
    { firstFailureIndex: 0, firstFailureStatus: "partial_success" },
    { firstFailureIndex: 1, firstFailureStatus: "failed" },
    { firstFailureIndex: 2, firstFailureStatus: "partial_success" },
    { firstFailureIndex: -1, firstFailureStatus: "failed" },
  ] as const)(
    "keeps the task-order cause after general finalization and cold hydration at index $firstFailureIndex",
    async ({ firstFailureIndex, firstFailureStatus }) => {
      const initial = activeTask()
      initial.errorMessage = "Stale final-chapter error"
      initial.errorCategory = "provider_changed"
      initial.chapters = Array.from({ length: 3 }, (_, index) => ({
        ...initial.chapters[0]!,
        id: `chapter-${index + 1}`,
        title: `Chapter ${index + 1}`,
        index,
        status:
          index === firstFailureIndex
            ? firstFailureStatus
            : firstFailureIndex >= 0 && index > firstFailureIndex
              ? "failed"
              : "completed",
        ...(index === firstFailureIndex
          ? {
              errorMessage: "Original folder write failed",
              errorCategory: "folder_write_failed" as const,
            }
          : firstFailureIndex >= 0 && index > firstFailureIndex
            ? {
                errorMessage: "Later provider failure",
                errorCategory: "network_unavailable" as const,
              }
            : {}),
      }))
      local[LOCAL_STORAGE_KEYS.downloadQueue] = [initial]
      local[LOCAL_STORAGE_KEYS.activeDispatchLease] = null
      const runtime = createRuntime()
      await runtime.queueRepository.initialize()
      expect(
        await runtime.queueRepository.finalizeDownloadTask({
          taskId: initial.id,
          chapterOutcomesByIndex: initial.chapters.map((chapter) => ({
            chapterId: chapter.id,
            status: chapter.status as
              "completed" | "partial_success" | "failed",
            errorMessage: chapter.errorMessage,
            errorCategory: chapter.errorCategory,
          })),
          completedAt: 500,
        })
      ).toMatchObject({ outcome: "applied" })
      const reloaded = createRuntime()
      await reloaded.queueRepository.initialize()
      const settled = await reloaded.queueRepository.getTask(initial.id)
      expect(settled).toMatchObject({
        status: firstFailureIndex < 0 ? "completed" : "partial_success",
        errorMessage:
          firstFailureIndex < 0 ? undefined : "Original folder write failed",
        errorCategory:
          firstFailureIndex < 0 ? undefined : "folder_write_failed",
      })
      expect(toQueueTaskSummary(settled!).failureCategory).toBe(
        firstFailureIndex < 0 ? undefined : "folder_write_failed"
      )
    }
  )

  it("seals an exact canceled manifest after the coordinator dies at a failed seal write", async () => {
    const identity = jobIdentity
    const first = createRuntime()
    await first.queueRepository.initialize()
    await first.coordinator.initialize()
    await seedOpenManifest(first, 0, [])
    await expect(
      first.queueRepository.cancelDownloadTask({
        taskId: output.taskId,
        commandId: "active-cancel",
        now: 250,
      })
    ).resolves.toMatchObject({ outcome: "applied", undo: null })
    vi.spyOn(first.repository, "sealManifest").mockRejectedValueOnce(
      new Error("native storage unavailable")
    )

    await expect(
      first.coordinator.cancelTask(output.taskId, identity)
    ).rejects.toThrow("native storage unavailable")
    await expect(
      first.repository.getManifest(output.jobId)
    ).resolves.toMatchObject({ phase: "open" })

    const queryExactJob = vi.fn(async (queriedIdentity) => ({
      ...queriedIdentity,
      status: "canceled" as const,
      stage: "saving" as const,
      lastSequence: 2,
    }))
    const restarted = createRuntime(queryExactJob)
    await restarted.queueRepository.initialize()
    const effects = await restarted.coordinator.initialize()
    const requestContinuation = vi.fn()
    const terminal = new OffscreenJobTerminalCoordinator(
      restarted.queueRepository,
      restarted.coordinator,
      { requestContinuation } as unknown as QueueScheduler,
      finalizationDependencies()
    )
    await terminal.continueAfterNativeOutputSettlement(effects)

    expect(queryExactJob).toHaveBeenCalledWith(identity)
    expect(requestContinuation).toHaveBeenCalledOnce()
    // The canceled task's output is fully released and pruned; the queue
    // keeps the terminal accounting.
    await expect(
      restarted.repository.getManifest(output.jobId)
    ).resolves.toBeUndefined()
    await expect(restarted.repository.hasLiveDependencies()).resolves.toBe(
      false
    )
  })

  async function seedOpenManifest(
    runtime: ReturnType<typeof createRuntime>,
    outputsRequested: number,
    trackedOutputIndexes: readonly number[]
  ): Promise<void> {
    await expect(
      runtime.repository.ensureManifest({
        ...jobIdentity,
        outputsRequested,
        now: 200,
      })
    ).resolves.toMatchObject({ outcome: "applied" })

    for (const outputIndex of trackedOutputIndexes) {
      await expect(
        runtime.repository.prepare({
          ...jobIdentity,
          outputId: `output-${outputIndex}`,
          outputIndex,
          outputCount: outputsRequested,
          blobUrl: `blob:output-${outputIndex}`,
          filename: `Series/Chapter 1-${outputIndex}.cbz`,
          outputKind: "archive",
          now: 201 + outputIndex,
        })
      ).resolves.toMatchObject({ outcome: "applied" })
    }
  }

  function exactJobState(
    status: "active" | "terminal" | "canceled",
    outputsRequested = 0
  ): OffscreenJobState {
    return {
      ...jobIdentity,
      status,
      stage: "saving",
      lastSequence: 5,
      ...(status === "terminal"
        ? {
            outcome: {
              status: "failed" as const,
              outputsRequested,
              outputsFailedBeforeHandoff: 0,
              outputsCommitted: 0,
            },
          }
        : {}),
    }
  }

  async function runStartup(
    runtime: ReturnType<typeof createRuntime>,
    observation: OffscreenJobState | null
  ) {
    const setLivenessAlarmArmed = vi.fn(async () => undefined)
    const terminalCoordinator = new OffscreenJobTerminalCoordinator(
      runtime.queueRepository,
      runtime.coordinator,
      queueScheduler,
      finalizationDependencies()
    )
    const result = await initializeFromStorage({
      queueRepository: runtime.queueRepository,
      nativeOutputCoordinator: runtime.coordinator,
      terminalCoordinator,
      settingsRepository,
      writeSession: vi.fn(async () => undefined),
      getOffscreenActiveTaskIds: vi.fn(async () => []),
      hasOffscreenDocument: vi.fn(async () => observation !== null),
      terminateOffscreenDocumentForUnboundLease: vi.fn(async () => undefined),
      cancelOffscreenJob: vi.fn(async () => true),
      getOffscreenJobState: vi.fn(async () => observation),
      setLivenessAlarmArmed,
    })
    return { result, setLivenessAlarmArmed }
  }

  it.each(["absent", "ambiguous", "unavailable"] as const)(
    "interrupts a handoff with %s browser evidence after restart and releases its scheduling owner",
    async (evidence) => {
      const first = createRuntime()
      await first.queueRepository.initialize()
      await first.coordinator.initialize()
      await seedOpenManifest(first, 1, [0])
      await first.repository.markAcceptanceUnknown({
        outputId: "output-0",
        now: 210,
      })
      await first.coordinator.sealManifest({
        ...jobIdentity,
        outputsRequested: 1,
        outputsFailedBeforeHandoff: 0,
      })
      await first.queueRepository.clearDispatchLease(jobIdentity)
      await first.queueRepository.enqueueDownloadTask({
        ...activeTask(),
        id: "next-task",
        status: "queued",
        chapters: [
          {
            ...activeTask().chapters[0],
            status: "queued",
            dispatchAttempt: undefined,
          },
        ],
      })
      if (evidence === "ambiguous") {
        search.mockResolvedValue(
          [41, 42].map((id) => ({
            ...completeDownloadItem(),
            id,
            url: "blob:output-0",
          }))
        )
      } else if (evidence === "unavailable") {
        search.mockRejectedValue(new Error("Chrome history unavailable"))
      }

      const restarted = createRuntime()
      await restarted.queueRepository.initialize()
      const effects = await restarted.coordinator.initialize()
      expect(
        await restarted.queueRepository.getTask(output.taskId)
      ).toMatchObject({
        status: "failed",
        errorCategory: "browser_output_unconfirmed",
        chapters: [
          {
            status: "failed",
            outputs: { requested: 1, committed: 0, failed: 1 },
          },
        ],
      })
      const execute = vi.fn(async (taskId: string) => {
        await restarted.queueRepository.startDownloadTask({
          taskId,
          now: Date.now(),
        })
        return "active" as const
      })
      const scheduler = new QueueScheduler(
        restarted.queueRepository,
        {
          execute,
          isActive: () => false,
        } as unknown as DownloadTaskExecutor,
        async () => undefined
      )
      const terminal = new OffscreenJobTerminalCoordinator(
        restarted.queueRepository,
        restarted.coordinator,
        scheduler,
        finalizationDependencies()
      )
      await terminal.continueAfterNativeOutputSettlement(effects)
      await scheduler.activate()
      expect(execute).toHaveBeenCalledExactlyOnceWith("next-task")
      expect(
        await restarted.queueRepository.getTask("next-task")
      ).toMatchObject({ status: "downloading" })
      expect(await restarted.coordinator.getLiveTaskIds()).toEqual([])
      expect(await restarted.repository.hasLiveDependencies()).toBe(true)
      expect(revoke).not.toHaveBeenCalled()
      expect(download).not.toHaveBeenCalled()
      const settled = await restarted.queueRepository.getTask(output.taskId)
      const again = createRuntime()
      await again.queueRepository.initialize()
      const replayEffects = await again.coordinator.initialize()
      expect(replayEffects).toEqual([])
      expect(await again.queueRepository.getTask(output.taskId)).toEqual(
        settled
      )
      expect(download).not.toHaveBeenCalled()
      expect(revoke).not.toHaveBeenCalled()
    }
  )

  it("recovers a Firefox transfer by source when the original download ID is reused", async () => {
    vi.stubEnv("FIREFOX", "true")
    const pending = createRuntime()
    await pending.queueRepository.initialize()
    await pending.coordinator.initialize()
    await pending.coordinator.handleOutputReady(output)
    await pending.coordinator.sealManifest({
      ...jobIdentity,
      outputsRequested: 1,
      outputsFailedBeforeHandoff: 0,
    })
    await pending.queueRepository.clearDispatchLease(jobIdentity)

    const unrelated = {
      ...completeDownloadItem(),
      url: "https://example.com/other.zip",
    }
    observeDownloads(unrelated)
    await expect(
      pending.coordinator.handleDownloadChanged({
        id: 42,
        state: { current: "complete" },
      })
    ).resolves.toMatchObject({ handled: false })
    await expect(
      pending.coordinator.handleDownloadErased(42)
    ).resolves.toMatchObject({ handled: false })
    expect(revoke).not.toHaveBeenCalled()
    expect(await pending.queueRepository.getTask(output.taskId)).toMatchObject({
      status: "downloading",
    })

    const saved = { ...completeDownloadItem(), id: 71 }
    observeDownloads(unrelated, saved)
    const restarted = createRuntime()
    await restarted.queueRepository.initialize()
    await restarted.coordinator.initialize()
    expect(
      await restarted.queueRepository.getTask(output.taskId)
    ).toMatchObject({
      status: "completed",
      chapters: [
        {
          status: "completed",
          outputs: { requested: 1, committed: 1, failed: 0 },
        },
      ],
    })
    expect(
      (await restarted.queueRepository.getTask(output.taskId))
        ?.lastSuccessfulDownloadId
    ).toBeUndefined()
    expect(download).toHaveBeenCalledOnce()
  })

  it.each(["absent", "replaced", "current"] as const)(
    "keeps unconfirmed accounting and holds a Firefox frame only while the producer is still current (%s)",
    async (producer) => {
      vi.stubEnv("FIREFOX", "true")
      let documentInstanceId = jobIdentity.documentInstanceId
      vi.stubGlobal("document", {
        createElement: () =>
          Object.assign(new EventTarget(), { remove: () => undefined }),
        documentElement: {
          append: (frame: EventTarget) =>
            frame.dispatchEvent(new Event("load")),
        },
      })
      Object.assign(chrome.runtime, {
        getURL: (path: string) => `moz-extension://profile-id/${path}`,
        getDocumentId: () => documentInstanceId,
        sendMessage: async ({ type }: { type: string }) =>
          type === "OFFSCREEN_STATUS"
            ? {
                success: true,
                initializationState: "ready",
                documentInstanceId,
                activeJobCount: 0,
                activeTransientWorkCount: 0,
                activeTaskIds: [],
              }
            : { success: true },
      })
      try {
        await createProcessingDocument("liveness")
        const pending = createRuntime()
        await pending.queueRepository.initialize()
        await pending.coordinator.initialize()
        await pending.coordinator.handleOutputReady(output)
        await pending.coordinator.sealManifest({
          ...jobIdentity,
          outputsRequested: 1,
          outputsFailedBeforeHandoff: 0,
        })
        await pending.queueRepository.clearDispatchLease(jobIdentity)

        if (producer !== "current") {
          await closeProcessingDocument()
          documentInstanceId = "replacement-document"
        }
        if (producer === "replaced") await createProcessingDocument("liveness")

        const restarted = createRuntime()
        await restarted.queueRepository.initialize()
        const effects = await restarted.coordinator.initialize()
        for (const effect of effects)
          await restarted.coordinator.acknowledgeSettlement(effect)
        expect(
          await restarted.queueRepository.getTask(output.taskId)
        ).toMatchObject({
          status: "failed",
          errorCategory: "browser_output_unconfirmed",
          chapters: [{ outputs: { requested: 1, committed: 0, failed: 1 } }],
        })

        if (producer === "absent") await createProcessingDocument("liveness")
        await scheduleOffscreenCloseIfIdle(
          restarted.queueRepository,
          restarted.coordinator
        )
        expect(await hasOffscreenDocument()).toBe(producer === "current")
        expect(revoke).not.toHaveBeenCalled()
        expect(download).toHaveBeenCalledOnce()
      } finally {
        await closeProcessingDocument()
        vi.unstubAllGlobals()
      }
    }
  )

  it("saves a new Firefox output when its ID belongs to an unconfirmed older handoff", async () => {
    vi.stubEnv("FIREFOX", "true")
    const pending = createRuntime()
    await pending.queueRepository.initialize()
    await pending.coordinator.initialize()
    await pending.coordinator.handleOutputReady(output)
    await pending.coordinator.sealManifest({
      ...jobIdentity,
      outputsRequested: 1,
      outputsFailedBeforeHandoff: 0,
    })
    await pending.queueRepository.clearDispatchLease(jobIdentity)

    const restarted = createRuntime()
    await restarted.queueRepository.initialize()
    await restarted.coordinator.initialize()
    const unconfirmed = await restarted.queueRepository.getTask(output.taskId)
    expect(unconfirmed).toMatchObject({
      status: "failed",
      errorCategory: "browser_output_unconfirmed",
    })

    const next = {
      ...output,
      taskId: "next-task",
      jobId: "next-job",
      outputId: "next-output",
      fileUrl: "blob:next-output",
    }
    const task = activeTask()
    await restarted.queueRepository.enqueueDownloadTask({
      ...task,
      id: next.taskId,
      status: "queued",
      started: undefined,
      chapters: [
        { ...task.chapters[0], status: "queued", dispatchAttempt: undefined },
      ],
    })
    const now = Date.now()
    await restarted.queueRepository.startDownloadTask({
      taskId: next.taskId,
      now,
    })
    await expect(
      restarted.queueRepository.beginChapterDispatch({
        taskId: next.taskId,
        chapterId: next.chapterId,
        lease: {
          ...createDispatchLease({ ...next, saveMode: "downloads-api", now }),
          documentInstanceId: next.documentInstanceId,
        },
        expectedPreviousLease: null,
        now,
      })
    ).resolves.toMatchObject({ outcome: "applied" })
    await expect(
      restarted.coordinator.handleOutputReady(next)
    ).resolves.toMatchObject({
      response: { phase: "waiting" },
    })
    await restarted.coordinator.sealManifest({
      ...next,
      outputsRequested: 1,
      outputsFailedBeforeHandoff: 0,
    })
    await restarted.queueRepository.clearDispatchLease(next)
    observeDownloads({ ...completeDownloadItem(), url: next.fileUrl })
    await expect(
      restarted.coordinator.handleDownloadChanged({
        id: 42,
        state: { current: "complete" },
      })
    ).resolves.toMatchObject({ handled: true })
    expect(await restarted.queueRepository.getTask(next.taskId)).toMatchObject({
      status: "completed",
      chapters: [{ status: "completed" }],
    })
    expect(await restarted.queueRepository.getTask(output.taskId)).toEqual(
      unconfirmed
    )
    expect(download).toHaveBeenCalledTimes(2)
  })

  it("adopts a lost Chrome ID after restart without issuing a second download", async () => {
    const first = createRuntime()
    await first.queueRepository.initialize()
    await first.coordinator.initialize()
    vi.spyOn(first.repository, "attachDownload").mockRejectedValueOnce(
      new Error("worker stopped before ID persistence")
    )

    await expect(
      first.coordinator
        .handleOutputReady(output)
        .then((result) => result.response)
    ).resolves.toMatchObject({
      success: true,
      disposition: "tracked",
      phase: "acceptance_unknown",
    })
    await first.coordinator.sealManifest({
      ...jobIdentity,
      outputsRequested: 1,
      outputsFailedBeforeHandoff: 0,
    })
    await first.queueRepository.clearDispatchLease(output)
    expect(download).toHaveBeenCalledOnce()

    search.mockResolvedValue([completeDownloadItem()])
    const restarted = createRuntime()
    await restarted.queueRepository.initialize()
    const restartedEffects = await restarted.coordinator.initialize()
    for (const effect of restartedEffects) {
      await restarted.coordinator.acknowledgeSettlement(effect)
    }

    expect(download).toHaveBeenCalledOnce()
    await expect(
      restarted.queueRepository.getTask(output.taskId)
    ).resolves.toMatchObject({
      status: "completed",
      lastSuccessfulDownloadId: 42,
      chapters: [
        {
          id: output.chapterId,
          status: "completed",
          outputs: { requested: 1, committed: 1, failed: 0 },
          nativeOutputSettlement: {
            jobId: output.jobId,
            attempt: output.attempt,
            requested: 1,
            completed: 1,
            interrupted: 0,
          },
        },
      ],
    })
    await expect(
      restarted.repository.getByOutputId(output.outputId)
    ).resolves.toBeUndefined()
    await expect(restarted.repository.hasLiveDependencies()).resolves.toBe(
      false
    )
    expect(revoke).toHaveBeenCalledOnce()
  })

  it("keeps an uncertain attempt interrupted when late acceptance is found after manual retry", async () => {
    const first = createRuntime()
    await first.queueRepository.initialize()
    await first.coordinator.initialize()
    vi.spyOn(first.repository, "attachDownload").mockRejectedValueOnce(
      new Error("worker stopped before acknowledgement persistence")
    )
    await first.coordinator.handleOutputReady(output)
    await first.coordinator.sealManifest({
      ...jobIdentity,
      outputsRequested: 1,
      outputsFailedBeforeHandoff: 0,
    })
    await first.queueRepository.clearDispatchLease(jobIdentity)

    const restarted = createRuntime()
    await restarted.queueRepository.initialize()
    const effects = await restarted.coordinator.initialize()
    expect(effects).toHaveLength(1)
    for (const effect of effects)
      await restarted.coordinator.acknowledgeSettlement(effect)
    const original = await restarted.queueRepository.getTask(output.taskId)
    expect(original).toMatchObject({
      status: "failed",
      errorCategory: "browser_output_unconfirmed",
    })
    expect(await new HistoryRepository().getDownloadedChapters()).toEqual([])
    expect(
      await restarted.queueRepository.restartDownloadTask({
        taskId: output.taskId,
        restartTaskId: "manual-retry",
        now: Date.now(),
      })
    ).toMatchObject({ outcome: "applied" })
    const retry = await restarted.queueRepository.getTask("manual-retry")
    expect(retry).toMatchObject({
      status: "queued",
      chapters: [{ status: "queued" }],
    })
    expect(retry?.chapters[0].nativeOutputSettlement).toBeUndefined()
    expect(retry?.chapters[0].errorCategory).toBeUndefined()

    search.mockResolvedValue([completeDownloadItem()])
    expect(await restarted.coordinator.reconcile()).toEqual([])
    expect(await restarted.queueRepository.getTask("manual-retry")).toEqual(
      retry
    )
    expect(await restarted.queueRepository.getTask(output.taskId)).toEqual({
      ...original,
      isRetried: true,
    })
    expect(await new HistoryRepository().getDownloadedChapters()).toEqual([])
    expect(await restarted.repository.hasLiveDependencies()).toBe(false)
    expect(revoke).toHaveBeenCalledOnce()
    expect(download).toHaveBeenCalledOnce()
  })

  it("recovers an open uncertain handoff and its retained dispatch lease when the producer is absent", async () => {
    const first = createRuntime()
    await first.queueRepository.initialize()
    await first.coordinator.initialize()
    await seedOpenManifest(first, 1, [0])
    await first.repository.markAcceptanceUnknown({
      outputId: "output-0",
      now: 210,
    })

    const restarted = createRuntime(async () => null)
    await restarted.queueRepository.initialize()
    await restarted.coordinator.initialize()
    await runStartup(restarted, null)

    expect(await restarted.queueRepository.getActiveDispatchLease()).toBeNull()
    expect(
      await restarted.queueRepository.getTask(output.taskId)
    ).toMatchObject({
      status: "failed",
      chapters: [
        { errorCategory: "browser_output_unconfirmed", status: "failed" },
      ],
    })
    expect(await restarted.coordinator.getLiveTaskIds()).toEqual([])
    expect(await restarted.repository.hasLiveDependencies()).toBe(true)
    expect(await new HistoryRepository().getDownloadedChapters()).toEqual([])
    expect(download).not.toHaveBeenCalled()
    expect(revoke).not.toHaveBeenCalled()
  })

  it("fails strict cold-start hydration before touching Chrome for invalid current state", async () => {
    local["pendingOutputs:index"] = {
      jobIds: [],
      outputIds: ["orphan"],
      downloadIdToOutputId: {},
    }
    local["pendingOutputs:output:orphan"] = { outputId: "orphan" }
    const runtime = createRuntime()
    await runtime.queueRepository.initialize()

    await expect(runtime.coordinator.initialize()).rejects.toBeInstanceOf(
      InvalidDurableStateError
    )
    expect(download).not.toHaveBeenCalled()
    expect(search).not.toHaveBeenCalled()
  })

  it("seals an exact terminal producer before clearing its lease and reconciling manifest totals", async () => {
    const runtime = createRuntime()
    await runtime.queueRepository.initialize()
    await runtime.coordinator.initialize()

    await runtime.repository.ensureManifest({
      ...jobIdentity,
      outputsRequested: 1,
      now: 1,
    })
    await runtime.repository.prepare({
      ...jobIdentity,
      outputId: output.outputId,
      outputIndex: output.outputIndex,
      outputCount: output.outputCount,
      blobUrl: output.fileUrl,
      filename: output.filename,
      outputKind: output.outputKind,
      now: 2,
    })

    const exactTerminalJob: OffscreenJobState = {
      ...jobIdentity,
      status: "terminal",
      stage: "saving",
      lastSequence: 4,
      // The durable manifest and terminal producer agree on the exact output
      // count before startup settlement.
      outcome: {
        status: "failed",
        outputsRequested: 1,
        outputsFailedBeforeHandoff: 0,
        outputsCommitted: 0,
      },
    }

    const startup = await initializeFromStorage({
      queueRepository: runtime.queueRepository,
      nativeOutputCoordinator: runtime.coordinator,
      terminalCoordinator: new OffscreenJobTerminalCoordinator(
        runtime.queueRepository,
        runtime.coordinator,
        queueScheduler,
        finalizationDependencies()
      ),
      settingsRepository,
      writeSession: async () => undefined,
      getOffscreenActiveTaskIds: async () => [],
      hasOffscreenDocument: async () => true,
      terminateOffscreenDocumentForUnboundLease: async () => undefined,
      cancelOffscreenJob: vi.fn(async () => true),
      getOffscreenJobState: async () => exactTerminalJob,
      setLivenessAlarmArmed: async () => undefined,
    })

    expect(startup.queueActivation).toBeUndefined()
    await expect(
      runtime.queueRepository.getActiveDispatchLease()
    ).resolves.toBe(null)
    await expect(
      runtime.queueRepository.getTask(output.taskId)
    ).resolves.toMatchObject({
      status: "failed",
      chapters: [
        {
          id: output.chapterId,
          status: "failed",
          outputs: { requested: 1, committed: 0, failed: 1 },
          nativeOutputSettlement: {
            jobId: output.jobId,
            attempt: output.attempt,
            requested: 1,
            completed: 0,
            interrupted: 1,
          },
        },
      ],
    })
    // The interrupted output is fully released and pruned; the queue keeps
    // the terminal accounting.
    await expect(
      runtime.repository.getManifest(output.jobId)
    ).resolves.toBeUndefined()
    await expect(
      runtime.repository.getByOutputId(output.outputId)
    ).resolves.toBeUndefined()
    await expect(runtime.repository.hasLiveDependencies()).resolves.toBe(false)
    expect(download).not.toHaveBeenCalled()
    expect(search).not.toHaveBeenCalled()
    expect(revoke).toHaveBeenCalledOnce()
  })

  it.each(["terminal", "canceled"] as const)(
    "reuses an exact durable seal for a %s producer after worker death so the next startup clears the lease",
    async (status) => {
      const observedLease = jobIdentity
      const stoppedJob = exactJobState(status)
      const first = createRuntime()
      await first.queueRepository.initialize()
      await first.coordinator.initialize()
      await seedOpenManifest(first, 1, [0])

      await expect(
        first.coordinator.reconcileStartupOpenManifests({
          offscreenJob: stoppedJob,
          activeLease: observedLease,
        })
      ).resolves.toEqual({ observedJobSealed: true, effects: [] })
      const firstManifest = await first.repository.getManifest(output.jobId)
      expect(firstManifest).toMatchObject({ phase: "sealed" })
      expect(firstManifest).not.toHaveProperty("dependencyReleasedAt")
      await expect(
        first.queueRepository.getActiveDispatchLease()
      ).resolves.toMatchObject(observedLease)

      const restarted = createRuntime()
      await restarted.queueRepository.initialize()
      await restarted.coordinator.initialize()
      const sealedEvidence =
        await restarted.coordinator.reconcileStartupOpenManifests({
          offscreenJob: stoppedJob,
          activeLease: observedLease,
        })
      expect(sealedEvidence).toEqual({ observedJobSealed: true, effects: [] })

      const recovery = await restarted.queueRepository.recoverQueueAfterStartup(
        {
          normalizationTime: 300,
          interruptedAt: 300,
          observedLease,
          offscreenJob: sealedEvidence.observedJobSealed ? null : stoppedJob,
          nativeOutputTaskIds: await restarted.coordinator.getLiveTaskIds(),
        }
      )
      expect(recovery).toMatchObject({
        outcome: "applied",
        leaseCleared: true,
      })
      await restarted.coordinator.reconcile()

      await expect(
        restarted.queueRepository.getActiveDispatchLease()
      ).resolves.toBeNull()
      await expect(
        restarted.queueRepository.getTask(output.taskId)
      ).resolves.toMatchObject({
        status: "failed",
        chapters: [
          {
            id: output.chapterId,
            outputs: { requested: 1, committed: 0, failed: 1 },
            nativeOutputSettlement: {
              jobId: output.jobId,
              attempt: output.attempt,
              requested: 1,
              completed: 0,
              interrupted: 1,
            },
          },
        ],
      })
    }
  )

  it("recovers a prepared slot after death immediately following the durable manifest seal", async () => {
    const first = createRuntime()
    await first.queueRepository.initialize()
    await first.coordinator.initialize()
    await seedOpenManifest(first, 1, [0])
    await first.repository.sealManifest({
      ...jobIdentity,
      outputsRequested: 1,
      outputsFailedBeforeHandoff: 0,
      now: 250,
      error: "producer sealed before worker death",
    })
    await expect(
      first.repository.getByOutputId("output-0")
    ).resolves.toMatchObject({ phase: "prepared" })

    const restarted = createRuntime()
    await restarted.queueRepository.initialize()
    await restarted.coordinator.initialize()
    await expect(
      restarted.repository.getByOutputId("output-0")
    ).resolves.toMatchObject({
      phase: "interrupted",
      accountingDisposition: "pending",
      blobReleasedAt: expect.any(Number),
    })
    const startup = await runStartup(restarted, exactJobState("terminal", 1))

    await expect(
      restarted.queueRepository.getActiveDispatchLease()
    ).resolves.toBeNull()
    await expect(
      restarted.queueRepository.getTask(output.taskId)
    ).resolves.toMatchObject({
      status: "failed",
      chapters: [
        {
          id: output.chapterId,
          nativeOutputSettlement: {
            requested: 1,
            completed: 0,
            interrupted: 1,
          },
        },
      ],
    })
    // The output was interrupted, accounted, and fully released (pruned).
    await expect(
      restarted.repository.getByOutputId("output-0")
    ).resolves.toBeUndefined()
    await expect(restarted.repository.hasLiveDependencies()).resolves.toBe(
      false
    )
    expect(startup.result.queueActivation).toBeUndefined()
    expect(revoke).toHaveBeenCalledOnce()
  })

  it("retains exact lease ownership when an active producer conflicts with an already sealed manifest", async () => {
    const observedLease = jobIdentity
    const runtime = createRuntime()
    await runtime.queueRepository.initialize()
    await runtime.coordinator.initialize()
    await seedOpenManifest(runtime, 1, [0])
    await runtime.coordinator.reconcileStartupOpenManifests({
      offscreenJob: exactJobState("terminal"),
      activeLease: observedLease,
    })

    await expect(
      runtime.coordinator.reconcileStartupOpenManifests({
        offscreenJob: exactJobState("active"),
        activeLease: observedLease,
      })
    ).resolves.toEqual({ observedJobSealed: false, effects: [] })
    await expect(
      runtime.queueRepository.getActiveDispatchLease()
    ).resolves.toMatchObject(observedLease)
    const manifest = await runtime.repository.getManifest(output.jobId)
    expect(manifest).toMatchObject({ phase: "sealed" })
    expect(manifest).not.toHaveProperty("dependencyReleasedAt")
  })

  it.each([
    {
      name: "partially populated manifest for an exact canceled producer",
      outputsRequested: 3,
      trackedOutputIndexes: [1],
      observation: "canceled",
    },
    {
      name: "zero-output manifest for an authoritatively absent producer",
      outputsRequested: 0,
      trackedOutputIndexes: [],
      observation: "absent",
    },
  ] as const)(
    "seals and settles a $name after clearing its exact lease",
    async ({ outputsRequested, trackedOutputIndexes, observation }) => {
      const runtime = createRuntime()
      await runtime.queueRepository.initialize()
      await runtime.coordinator.initialize()
      await seedOpenManifest(runtime, outputsRequested, trackedOutputIndexes)

      const startup = await runStartup(
        runtime,
        observation === "absent" ? null : exactJobState(observation)
      )

      await expect(
        runtime.queueRepository.getActiveDispatchLease()
      ).resolves.toBeNull()
      await expect(
        runtime.queueRepository.getTask(output.taskId)
      ).resolves.toMatchObject({
        status: "failed",
        chapters: [
          {
            id: output.chapterId,
            status: "failed",
            outputs: {
              requested: outputsRequested,
              committed: 0,
              failed: outputsRequested,
            },
            nativeOutputSettlement: {
              jobId: output.jobId,
              attempt: output.attempt,
              requested: outputsRequested,
              completed: 0,
              interrupted: outputsRequested,
            },
          },
        ],
      })

      // Fully released state is pruned; the queue keeps the accounting.
      const nativeState = await runtime.repository.snapshot()
      expect(nativeState.manifestsByJobId[output.jobId]).toBeUndefined()
      for (const outputIndex of trackedOutputIndexes) {
        expect(
          nativeState.outputsByOutputId[`output-${outputIndex}`]
        ).toBeUndefined()
      }
      await expect(runtime.repository.hasLiveDependencies()).resolves.toBe(
        false
      )
      expect(revoke).toHaveBeenCalledTimes(trackedOutputIndexes.length)
      expect(download).not.toHaveBeenCalled()
      expect(search).not.toHaveBeenCalled()
      expect(startup.result.queueActivation).toBeUndefined()
      // A canceled producer leaves a document for the next idle check.
      expect(startup.setLivenessAlarmArmed).toHaveBeenLastCalledWith(
        observation !== "absent"
      )
    }
  )

  it("keeps an open manifest and exact lease for an active producer", async () => {
    const runtime = createRuntime()
    await runtime.queueRepository.initialize()
    await runtime.coordinator.initialize()
    await seedOpenManifest(runtime, 1, [0])

    const startup = await runStartup(runtime, exactJobState("active"))

    await expect(
      runtime.queueRepository.getActiveDispatchLease()
    ).resolves.toMatchObject({
      jobId: output.jobId,
      attempt: output.attempt,
      taskId: output.taskId,
      chapterId: output.chapterId,
    })
    await expect(
      runtime.queueRepository.getTask(output.taskId)
    ).resolves.toMatchObject({ status: "downloading" })
    await expect(
      runtime.repository.getManifest(output.jobId)
    ).resolves.toMatchObject({
      phase: "open",
      slots: [{ disposition: "tracked", outputId: "output-0" }],
    })
    expect(startup.result.queueActivation).toEqual({
      kind: "resume-task",
      taskId: output.taskId,
    })
    expect(revoke).not.toHaveBeenCalled()
  })

  it("does not treat an offscreen query failure as producer absence", async () => {
    const runtime = createRuntime()
    await runtime.queueRepository.initialize()
    await runtime.coordinator.initialize()
    await seedOpenManifest(runtime, 1, [0])
    const setLivenessAlarmArmed = vi.fn(async () => undefined)

    await expect(
      initializeFromStorage({
        queueRepository: runtime.queueRepository,
        nativeOutputCoordinator: runtime.coordinator,
        terminalCoordinator: new OffscreenJobTerminalCoordinator(
          runtime.queueRepository,
          runtime.coordinator,
          queueScheduler,
          finalizationDependencies()
        ),
        settingsRepository,
        writeSession: vi.fn(async () => undefined),
        getOffscreenActiveTaskIds: vi.fn(async () => []),
        hasOffscreenDocument: vi.fn(async () => true),
        terminateOffscreenDocumentForUnboundLease: vi.fn(async () => undefined),
        cancelOffscreenJob: vi.fn(async () => true),
        getOffscreenJobState: vi.fn(async () => {
          throw new Error("offscreen query transport failed")
        }),
        setLivenessAlarmArmed,
      })
    ).resolves.toMatchObject({ queue: [{ id: output.taskId }] })

    await expect(
      runtime.queueRepository.getActiveDispatchLease()
    ).resolves.toMatchObject({
      jobId: output.jobId,
      attempt: output.attempt,
      taskId: output.taskId,
      chapterId: output.chapterId,
    })
    await expect(
      runtime.repository.getManifest(output.jobId)
    ).resolves.toMatchObject({ phase: "open" })
    expect(setLivenessAlarmArmed).toHaveBeenCalledWith(true)
    expect(revoke).not.toHaveBeenCalled()
  })
})
