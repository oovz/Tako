import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { createTaskSettingsSnapshot } from "@/src/runtime/settings-snapshot"
import { NotificationService } from "@/entrypoints/background/notification-service"
import { DEFAULT_SETTINGS } from "@/src/domain/settings/defaults"
import type { DownloadTaskState, TaskChapter } from "@/src/domain/queue/state"

const chromeI18n = chrome.i18n

vi.mock("@/src/runtime/logger", () => ({
  default: {
    info: vi.fn(),
    warn: vi.fn(),
    error: vi.fn(),
    debug: vi.fn(),
  },
}))

vi.mock("@/src/site-integrations/catalog", () => ({
  getDisplayName: vi.fn(() => "MangaDex"),
}))

function makeChapter(overrides: Partial<TaskChapter> = {}): TaskChapter {
  return {
    requestedPath: "Tako/Chapter.cbz",
    id: overrides.id ?? "ch-1",
    url: overrides.url ?? "https://example.com/ch-1",
    title: overrides.title ?? "Chapter 1",
    index: overrides.index ?? 1,
    status: overrides.status ?? "completed",
    outputDestination: overrides.outputDestination,
    saveConfirmedAt: overrides.saveConfirmedAt,
    lastUpdated: overrides.lastUpdated ?? Date.now(),
  }
}

function makeTask(
  overrides: Partial<DownloadTaskState> = {}
): DownloadTaskState {
  const now = Date.now()
  const siteIntegrationId = overrides.siteIntegrationId ?? "mangadex"
  return {
    id: overrides.id ?? "task-1",
    siteIntegrationId,
    mangaId: overrides.mangaId ?? "mangadex:series-1",
    seriesTitle: overrides.seriesTitle ?? "Test Series",
    chapters: overrides.chapters ?? [makeChapter()],
    status: overrides.status ?? "completed",
    created: overrides.created ?? now,
    completed: overrides.completed ?? now,
    settingsSnapshot:
      overrides.settingsSnapshot ??
      createTaskSettingsSnapshot(DEFAULT_SETTINGS, siteIntegrationId),
  }
}

describe("notification content templates", () => {
  const basicNotification = {
    type: "basic",
    iconUrl: "chrome-extension://test/icon/128.png",
    requireInteraction: false,
  }
  const notificationsCreate = vi.fn()
  const notificationsClear = vi.fn()
  const onClickedAddListener = vi.fn()
  const onClosedAddListener = vi.fn()
  const tabsQuery = vi.fn()
  const tabsUpdate = vi.fn()
  const tabsCreate = vi.fn()
  const windowsUpdate = vi.fn()
  const runtimeGetUrl = vi.fn(
    (path: string) => `chrome-extension://test/${path}`
  )

  beforeEach(() => {
    vi.clearAllMocks()
    tabsQuery.mockResolvedValue([])
    tabsUpdate.mockResolvedValue(undefined)
    tabsCreate.mockResolvedValue(undefined)
    windowsUpdate.mockResolvedValue(undefined)

    vi.stubGlobal("chrome", {
      i18n: chromeI18n,
      runtime: { getURL: runtimeGetUrl },
      storage: {
        local: { get: vi.fn().mockResolvedValue({ downloadQueue: [] }) },
      },
      downloads: { show: vi.fn() },
      tabs: { query: tabsQuery, update: tabsUpdate, create: tabsCreate },
      windows: { update: windowsUpdate },
      notifications: {
        create: notificationsCreate,
        clear: notificationsClear,
        onClicked: { addListener: onClickedAddListener },
        onClosed: { addListener: onClosedAddListener },
      },
    })
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  describe("completed task notification", () => {
    it.each([
      {
        destinations: ["downloads-api"],
        proof: undefined,
        title: "Previously processed",
        count: "1/1 chapters",
      },
      {
        destinations: ["fsa"],
        proof: undefined,
        title: "Previously processed",
        count: "1/1 chapters",
      },
      {
        destinations: ["downloads-api"],
        proof: 42,
        title: "Saved",
        count: "1/1 chapters",
      },
      {
        destinations: ["fsa"],
        proof: 42,
        title: "Saved to folder",
        count: "1/1 chapters",
      },
      {
        destinations: [undefined],
        proof: undefined,
        title: "Previously processed",
        count: "1/1 chapters",
      },
      {
        destinations: ["downloads-api", "fsa"],
        proof: 42,
        title: "Saved",
        count: "2/2 chapters",
      },
    ] as const)(
      "describes completed output as $title for $destinations with proof=$proof",
      async ({ destinations, title, count, proof }) => {
        const task = makeTask({
          seriesTitle: "Known Series",
          chapters: destinations.map((outputDestination, index) =>
            makeChapter({
              id: `ch-${index}`,
              outputDestination,
              saveConfirmedAt: proof,
            })
          ),
        })
        await new NotificationService().notifyTaskCompleted({
          task,
          notificationsEnabled: true,
        })
        expect(notificationsCreate).toHaveBeenCalledWith(
          `task_complete_${task.id}`,
          expect.objectContaining({
            title,
            message: `Known Series: ${count}${proof === undefined ? "\nThis record shows earlier processing. Final saving was not confirmed." : ""}`,
          })
        )
      }
    )

    it("uses the generic completion title with series title and chapter count", async () => {
      const service = new NotificationService()
      const task = makeTask({
        seriesTitle: "Kemutai Hanashi",
        chapters: [
          makeChapter({ id: "ch-1", status: "completed" }),
          makeChapter({ id: "ch-2", status: "completed" }),
          makeChapter({ id: "ch-3", status: "completed" }),
        ],
      })

      await service.notifyTaskCompleted({
        task,
        notificationsEnabled: true,
        chaptersCompleted: 3,
        chaptersTotal: 3,
      })

      expect(notificationsCreate).toHaveBeenCalledTimes(1)
      expect(runtimeGetUrl).toHaveBeenCalledWith("icon/128.png")
      const [, notificationOptions] = notificationsCreate.mock.calls[0]
      expect(notificationOptions).toMatchObject({
        ...basicNotification,
        title: "Previously processed",
      })
      expect(notificationOptions.message).toContain("Kemutai Hanashi")
      expect(notificationOptions.message).toContain("3")
    })

    it("sets contextMessage to site integration display name", () => {
      const service = new NotificationService()
      const task = makeTask({ siteIntegrationId: "mangadex" })

      service.notifyTaskCompleted({
        task,
        notificationsEnabled: true,
        chaptersCompleted: 1,
        chaptersTotal: 1,
      })

      const [, options] = notificationsCreate.mock.calls[0]
      expect(options.contextMessage).toBe("MangaDex")
    })
  })

  describe("partial_success task notification", () => {
    it('uses title "Download partially complete" with failure counts', async () => {
      const service = new NotificationService()
      const task = makeTask({
        seriesTitle: "Mixed Series",
        status: "partial_success",
        chapters: [
          makeChapter({ id: "ch-1", status: "completed" }),
          makeChapter({ id: "ch-2", status: "completed" }),
          makeChapter({ id: "ch-3", status: "failed" }),
        ],
      })

      await service.notifyTaskFailed({ task, notificationsEnabled: true })

      expect(notificationsCreate).toHaveBeenCalledTimes(1)
      expect(runtimeGetUrl).toHaveBeenCalledWith("icon/128.png")
      const [, options] = notificationsCreate.mock.calls[0]
      expect(options).toMatchObject({
        ...basicNotification,
        title: "Download partially complete",
      })
      expect(options.message).toContain("Mixed Series")
      expect(options.message).toContain("1")
      expect(options.message).toContain("3")
    })
  })

  describe("failed task notification", () => {
    it('uses title "Download failed" with failure counts', async () => {
      const service = new NotificationService()
      const task = makeTask({
        seriesTitle: "Failed Series",
        status: "failed",
        errorMessage: "Network timeout",
        chapters: [
          makeChapter({ id: "ch-1", status: "failed" }),
          makeChapter({ id: "ch-2", status: "failed" }),
        ],
      })

      await service.notifyTaskFailed({
        task,
        notificationsEnabled: true,
        errorMessage: "Network timeout",
      })

      expect(notificationsCreate).toHaveBeenCalledTimes(1)
      expect(runtimeGetUrl).toHaveBeenCalledWith("icon/128.png")
      const [, options] = notificationsCreate.mock.calls[0]
      expect(options).toMatchObject({
        ...basicNotification,
        title: "Download failed",
      })
      expect(options.message).toContain("Failed Series")
    })
  })

  describe("canceled task notification", () => {
    it("notifyTaskCompleted does not filter by task status — caller must not call it for canceled tasks", () => {
      const service = new NotificationService()
      const task = makeTask({
        status: "canceled",
        seriesTitle: "Canceled Series",
      })

      service.notifyTaskCompleted({
        task,
        notificationsEnabled: true,
        chaptersCompleted: 0,
        chaptersTotal: 5,
      })

      expect(notificationsCreate).toHaveBeenCalledTimes(1)
      const [, options] = notificationsCreate.mock.calls[0]
      expect(options.title).toBe("Previously processed")
      expect(options.message).toContain("Canceled Series")
    })

    it("notifyTaskFailed does not fire for canceled tasks when notifications are disabled", () => {
      const service = new NotificationService()
      const task = makeTask({ status: "canceled" })

      service.notifyTaskFailed({ task, notificationsEnabled: false })

      expect(notificationsCreate).not.toHaveBeenCalled()
    })
  })

  describe("notifications disabled", () => {
    it("does not fire completed notification when notifications are disabled", () => {
      const service = new NotificationService()
      const task = makeTask({ status: "completed" })

      service.notifyTaskCompleted({ task, notificationsEnabled: false })

      expect(notificationsCreate).not.toHaveBeenCalled()
    })

    it("does not fire failed notification when notifications are disabled", () => {
      const service = new NotificationService()
      const task = makeTask({ status: "failed" })

      service.notifyTaskFailed({ task, notificationsEnabled: false })

      expect(notificationsCreate).not.toHaveBeenCalled()
    })
  })
})
