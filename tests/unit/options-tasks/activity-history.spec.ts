// @vitest-environment happy-dom
import { act, createElement, useMemo } from "react"
import { createRoot, type Root } from "react-dom/client"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import {
  ActivityTab,
  type ActivityTabProps,
} from "@/entrypoints/options/tabs/ActivityTab"
import type { DownloadedChapterRecord } from "@/src/domain/history/types"
import { DEFAULT_SETTINGS } from "@/src/domain/settings/defaults"
import { createTaskSettingsSnapshot } from "@/src/runtime/settings-snapshot"
import { t } from "@/src/runtime/i18n"
import { useOptionsHistory } from "@/entrypoints/options/hooks/useOptionsHistory"
import {
  OptionsHistoryController,
  type OptionsHistoryScope,
} from "@/entrypoints/options/controllers/options-history-controller"
import type {
  OptionsConfigurationData,
  RuntimeMessage,
  RuntimeMessageResponse,
} from "@/src/runtime/runtime-message-contracts"

let root: Root
let container: HTMLDivElement
const sendMessage = vi.fn()
type StorageListener = Parameters<
  typeof chrome.storage.onChanged.addListener
>[0]
const listeners = new Set<StorageListener>()
const chapter: DownloadedChapterRecord = {
  siteIntegrationId: "mangadex",
  seriesId: "only-series",
  seriesTitle: "Only saved series",
  chapterId: "one",
  title: "First chapter",
  downloadedAt: 100,
  url: "https://mangadex.org/chapter/one",
  format: "cbz",
}
let chapters: DownloadedChapterRecord[]
function updateHistory(next: DownloadedChapterRecord[]) {
  chapters = next
  for (const listener of listeners)
    listener({ downloadedChapters: {} }, "local")
}

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true)
  vi.stubGlobal("chrome", {
    ...chrome,
    runtime: { sendMessage, getURL: (path: string) => path },
    storage: {
      onChanged: {
        addListener: (listener: StorageListener) => listeners.add(listener),
        removeListener: (listener: StorageListener) =>
          listeners.delete(listener),
      },
    },
  })
  container = document.createElement("div")
  document.body.append(container)
  root = createRoot(container)
  chapters = [chapter]
  sendMessage.mockReset()
  sendMessage.mockImplementation(async ({ type }) =>
    type === "GET_OPTIONS_DOWNLOAD_STATE"
      ? {
          success: true,
          data: {
            tasks: [
              {
                id: "completed",
                status: "completed",
                siteIntegrationId: "mangadex",
                mangaId: "series",
                seriesTitle: "Finished series",
                chapters: [],
                created: 1,
                completed: 2,
                settingsSnapshot: createTaskSettingsSnapshot(
                  DEFAULT_SETTINGS,
                  "mangadex"
                ),
              },
            ],
            queueStorageBytes: 1024,
          },
        }
      : type === "GET_DOWNLOADED_CHAPTERS"
        ? { success: true, data: { downloadedChapters: chapters } }
        : { success: true }
  )
})
afterEach(async () => {
  await act(async () => root.unmount())
  expect(listeners.size).toBe(0)
  container.remove()
  window.history.replaceState(null, "", window.location.pathname)
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})
function defaults(): ActivityTabProps {
  return {
    onClearChapterHistory: vi.fn(async () => true),
  }
}
async function mount(props: ActivityTabProps) {
  await act(async () => root.render(createElement(ActivityTab, props)))
}
function button(label: string, parent: ParentNode = document) {
  const found = [...parent.querySelectorAll("button")].find(
    (item) => item.textContent === label
  )
  expect(found, `button ${label}`).toBeDefined()
  return found!
}

it("focuses the linked download card after Activity loads", async () => {
  window.history.replaceState(null, "", "?tab=activity&task=completed")
  const reveal = vi.spyOn(HTMLElement.prototype, "scrollIntoView")

  await mount(defaults())

  const taskCard = container.querySelector(
    '.options-task-card[aria-label="Finished series"]'
  )
  expect(taskCard).toBeTruthy()
  expect(document.activeElement).toBe(taskCard)
  expect(reveal).toHaveBeenCalledWith({ block: "nearest" })
})

it("opens Activity normally if the linked download was removed", async () => {
  window.history.replaceState(null, "", "?tab=activity&task=removed")

  await mount(defaults())

  expect(container.textContent).toContain("Finished series")
  expect(document.activeElement).toBe(document.body)
})

it("pages through all chapters by save time even after task history is removed", async () => {
  chapters = Array.from({ length: 21 }, (_, index) => ({
    ...chapter,
    chapterId: String(index),
    title: `Chapter ${index}`,
    downloadedAt: 100 + index,
  }))
  chapters[1] = {
    ...chapters[1],
    seriesTitle: "",
    title: "",
    outputDestination: "fsa",
    saveConfirmedAt: 500,
  }
  const normal = sendMessage.getMockImplementation()!
  sendMessage.mockImplementation((message) =>
    message.type === "GET_OPTIONS_DOWNLOAD_STATE"
      ? { success: true, data: { tasks: [], queueStorageBytes: 0 } }
      : normal(message)
  )
  await mount(defaults())
  const section = container.querySelector(
    `section[aria-label="${t("options_chapterHistory")}"]`
  )
  expect(section).not.toBeNull()
  const rows = () => [...section!.querySelectorAll("li")]
  expect(rows()).toHaveLength(20)
  expect(rows()[0].textContent).toContain(chapter.seriesId)
  expect(rows()[0].textContent).toContain(t("status_savedToFolder"))
  expect(rows()[1].textContent).toContain("Chapter 20")
  expect(rows()[1].textContent).toContain(t("status_processed"))
  expect(section!.textContent).not.toContain("Chapter 0")
  await act(async () => button(t("options_olderChapters"), section!).click())
  expect(rows()).toHaveLength(1)
  expect(rows()[0].textContent).toContain("Chapter 0")
  expect(button(t("options_olderChapters"), section!).disabled).toBe(true)
  await act(async () => button(t("options_newerChapters"), section!).click())
  expect(button(t("options_newerChapters"), section!).disabled).toBe(true)
  expect(rows()).toHaveLength(20)
  await act(async () => button(t("options_olderChapters"), section!).click())
  await act(async () => updateHistory([chapter]))
  expect(rows()).toHaveLength(1)
  expect(rows()[0].textContent).toContain(chapter.title)
})

it("keeps the last chapter summary after a failed refresh and retries without replacing tasks", async () => {
  await mount(defaults())
  sendMessage.mockRejectedValueOnce(new Error("Private transport details"))
  await act(async () => updateHistory([]))
  const alert = container.querySelector('[role="alert"]')!
  expect(alert.textContent).toContain(t("sidepanel_historyStale"))
  expect(button(t("options_clearChapterHistory")).disabled).toBe(false)
  expect(container.textContent).toContain("Finished series")
  await act(async () => button(t("common_retry"), alert).click())
  expect(container.querySelector('[role="alert"]')).toBeNull()
  expect(button(t("options_clearChapterHistory")).disabled).toBe(true)
  expect(container.textContent).toContain("Finished series")
})

it("routes chapter and task history confirmations to their own operations", async () => {
  const props = defaults()
  await mount(props)
  expect(container.textContent).toContain(
    t("options_queueStorageUsage") + ": 1.0 KB"
  )
  await act(async () =>
    button(t("options_clearChapterHistory"), container).click()
  )
  let dialog = document.querySelector('[role="alertdialog"]')!
  expect(props.onClearChapterHistory).not.toHaveBeenCalled()
  await act(async () =>
    button(t("options_clearChapterHistory"), dialog).click()
  )
  expect(props.onClearChapterHistory).toHaveBeenCalledOnce()
  expect(document.querySelector('[role="alertdialog"]')).toBeNull()
  await act(async () =>
    button(t("options_clearTaskHistory"), container).click()
  )
  dialog = document.querySelector('[role="alertdialog"]')!
  await act(async () => button(t("options_clearTaskHistory"), dialog).click())
  expect(sendMessage).toHaveBeenCalledWith(
    expect.objectContaining({ type: "CLEAR_ALL_HISTORY" })
  )
  expect(props.onClearChapterHistory).toHaveBeenCalledOnce()
  expect(document.querySelector('[role="alertdialog"]')).toBeNull()
})

it("refreshes series choices and retains the selected provider identity after a failed clear", async () => {
  // happy-dom recursively dispatches focus between nested Radix portals.
  // This check exercises selection and clearing; browser tests own focus trapping.
  vi.spyOn(HTMLElement.prototype, "focus").mockImplementation(() => {})
  const clear = vi.fn(async () => true).mockResolvedValueOnce(false)
  await mount({
    ...defaults(),
    onClearSeriesHistory: clear,
  })
  await act(async () =>
    button(t("options_clearSeriesHistory"), container).click()
  )
  await act(async () =>
    updateHistory([
      { ...chapter, seriesId: "same-id", seriesTitle: "One provider" },
      {
        ...chapter,
        siteIntegrationId: "unknown-site",
        seriesId: "same-id",
        seriesTitle: "Other provider",
      },
    ])
  )
  let dialog = document.querySelector('[role="dialog"]')!
  expect(button(t("options_clearSelected"), dialog).disabled).toBe(true)
  await act(async () =>
    dialog.querySelector<HTMLButtonElement>("#series-select")!.click()
  )
  const options = [...document.querySelectorAll<HTMLElement>('[role="option"]')]
  expect(options.map((item) => item.textContent)).toEqual([
    "One provider (MangaDex)",
    "Other provider (unknown-site)",
  ])
  await act(async () => options[1].click())
  await act(async () => button(t("options_clearSelected"), dialog).click())
  expect(clear).toHaveBeenCalledExactlyOnceWith("unknown-site", "same-id")
  expect(document.querySelector('[role="dialog"]')).not.toBeNull()
  expect(button(t("options_clearSelected"), dialog).disabled).toBe(false)
  await act(async () => button(t("options_clearSelected"), dialog).click())
  expect(clear).toHaveBeenCalledTimes(2)
  expect(document.querySelector('[role="dialog"]')).toBeNull()
  await act(async () =>
    button(t("options_clearSeriesHistory"), container).click()
  )
  dialog = document.querySelector('[role="dialog"]')!
  expect(button(t("options_clearSelected"), dialog).disabled).toBe(true)
  await act(async () => button(t("common_cancel"), dialog).click())
  expect(document.querySelector('[role="dialog"]')).toBeNull()
})

type HistoryClearResponse =
  RuntimeMessageResponse<"CLEAR_PERSISTED_DOWNLOAD_HISTORY">

function HistoryWorkspace() {
  const controller = useMemo(() => new OptionsHistoryController(), [])
  const history = useOptionsHistory(controller)
  return createElement(ActivityTab, {
    stats: history.historyStats,
    series: history.historySeries,
    isClearingHistory: history.isClearing,
    onClearChapterHistory: history.clearChapterHistory,
    onClearSeriesHistory: history.clearSeriesHistory,
  })
}

function configureHistoryRuntime(
  clear: (scope: OptionsHistoryScope) => Promise<HistoryClearResponse>
): OptionsConfigurationData {
  const projection: OptionsConfigurationData = {
    configuration: {
      settings: structuredClone(DEFAULT_SETTINGS),
      overrides: {},
      enablement: {},
      integrationSettings: {},
    },
    historyStats: { totalChapters: 1, totalSeries: 1 },
    historySeries: [
      {
        siteIntegrationId: "mangadex",
        seriesId: "only-series",
        seriesTitle: "Only saved series",
        chapterCount: 1,
      },
    ],
  }
  const normal = sendMessage.getMockImplementation()!
  sendMessage.mockImplementation((message: RuntimeMessage) => {
    if (message.type === "GET_OPTIONS_CONFIGURATION")
      return { success: true, data: projection }
    if (message.type === "CLEAR_PERSISTED_DOWNLOAD_HISTORY")
      return clear(message.payload)
    return normal(message)
  })
  return projection
}

function historyCommandTypes() {
  return sendMessage.mock.calls
    .map(([message]) => message.type)
    .filter((type) =>
      [
        "GET_OPTIONS_CONFIGURATION",
        "GET_DOWNLOADED_CHAPTERS",
        "CLEAR_PERSISTED_DOWNLOAD_HISTORY",
      ].includes(type)
    )
}

it("retries a failed chapter-history clear while locking pending actions and clearing its failure alert", async () => {
  const retry = Promise.withResolvers<HistoryClearResponse>()
  const clear = vi
    .fn<(scope: OptionsHistoryScope) => Promise<HistoryClearResponse>>()
    .mockResolvedValueOnce({ success: false, error: "History unavailable" })
    .mockReturnValueOnce(retry.promise)
  const projection = configureHistoryRuntime(clear)
  await act(async () => root.render(createElement(HistoryWorkspace)))
  expect(button(t("options_clearChapterHistory"), container).disabled).toBe(
    false
  )
  expect(button(t("options_clearSeriesHistory"), container).disabled).toBe(
    false
  )
  await act(async () =>
    button(t("options_clearChapterHistory"), container).click()
  )
  let dialog = document.querySelector('[role="alertdialog"]')!
  expect(dialog.querySelector('[role="alert"]')).toBeNull()
  await act(async () =>
    button(t("options_clearChapterHistory"), dialog).click()
  )

  dialog = document.querySelector('[role="alertdialog"]')!
  expect(dialog).not.toBeNull()
  expect(dialog.querySelector('[role="alert"]')).not.toBeNull()
  expect(button(t("options_clearChapterHistory"), container).disabled).toBe(
    false
  )
  expect(clear).toHaveBeenCalledExactlyOnceWith({ scope: "all" })
  await act(async () =>
    button(t("options_clearChapterHistory"), dialog).click()
  )

  expect(dialog.querySelector('[role="alert"]')).toBeNull()
  expect(button(t("options_clearChapterHistory"), dialog).disabled).toBe(true)
  expect(button(t("options_clearChapterHistory"), container).disabled).toBe(
    true
  )
  expect(button(t("options_clearSeriesHistory"), container).disabled).toBe(true)
  await act(async () =>
    button(t("options_clearChapterHistory"), dialog).click()
  )
  expect(clear).toHaveBeenCalledTimes(2)
  projection.historyStats = { totalChapters: 0, totalSeries: 0 }
  projection.historySeries = []
  await act(async () => updateHistory([]))
  await act(async () => retry.resolve({ success: true }))

  expect(document.querySelector('[role="alertdialog"]')).toBeNull()
  expect(document.querySelector('[role="alert"]')).toBeNull()
  expect(button(t("options_clearChapterHistory"), container).disabled).toBe(
    true
  )
  expect(button(t("options_clearSeriesHistory"), container).disabled).toBe(true)
  expect(historyCommandTypes()).toEqual([
    "GET_DOWNLOADED_CHAPTERS",
    "CLEAR_PERSISTED_DOWNLOAD_HISTORY",
    "CLEAR_PERSISTED_DOWNLOAD_HISTORY",
    "GET_DOWNLOADED_CHAPTERS",
    "GET_OPTIONS_CONFIGURATION",
  ])
})

it("selects one saved series and keeps other history actions locked after closing its pending clear view", async () => {
  // Browser tests own nested Radix focus trapping; happy-dom recursively focuses portals.
  vi.spyOn(HTMLElement.prototype, "focus").mockImplementation(() => {})
  const pending = Promise.withResolvers<HistoryClearResponse>()
  const clear = vi
    .fn<(scope: OptionsHistoryScope) => Promise<HistoryClearResponse>>()
    .mockReturnValue(pending.promise)
  const projection = configureHistoryRuntime(clear)
  await act(async () => root.render(createElement(HistoryWorkspace)))
  expect(button(t("options_clearSeriesHistory"), container).disabled).toBe(
    false
  )
  await act(async () =>
    button(t("options_clearSeriesHistory"), container).click()
  )
  const dialog = document.querySelector('[role="dialog"]')!
  await act(async () =>
    dialog.querySelector<HTMLButtonElement>("#series-select")!.click()
  )
  const options = [...document.querySelectorAll<HTMLElement>('[role="option"]')]
  expect(options).toHaveLength(1)
  expect(options[0].getAttribute("aria-disabled")).not.toBe("true")
  await act(async () => options[0].click())
  expect(button(t("options_clearSelected"), dialog).disabled).toBe(false)
  await act(async () => button(t("options_clearSelected"), dialog).click())

  expect(clear).toHaveBeenCalledExactlyOnceWith({
    scope: "series",
    siteIntegrationId: "mangadex",
    seriesId: "only-series",
  })
  expect(button(t("options_clearSelected"), dialog).disabled).toBe(true)
  await act(async () => button(t("options_clearSelected"), dialog).click())
  expect(clear).toHaveBeenCalledOnce()
  await act(async () => button(t("common_cancel"), dialog).click())
  expect(document.querySelector('[role="dialog"]')).toBeNull()
  expect(button(t("options_clearChapterHistory"), container).disabled).toBe(
    true
  )
  expect(button(t("options_clearSeriesHistory"), container).disabled).toBe(true)
  projection.historyStats = { totalChapters: 0, totalSeries: 0 }
  projection.historySeries = []
  await act(async () => updateHistory([]))
  await act(async () => pending.resolve({ success: true }))

  expect(document.querySelector('[role="dialog"]')).toBeNull()
  expect(clear).toHaveBeenCalledOnce()
  expect(historyCommandTypes()).toEqual([
    "GET_DOWNLOADED_CHAPTERS",
    "CLEAR_PERSISTED_DOWNLOAD_HISTORY",
    "GET_DOWNLOADED_CHAPTERS",
    "GET_OPTIONS_CONFIGURATION",
  ])
})

it("closes the series selector on Escape without waiting for another background refresh", async () => {
  const clear = vi
    .fn<(scope: OptionsHistoryScope) => Promise<HistoryClearResponse>>()
    .mockResolvedValue({ success: true })
  const projection = configureHistoryRuntime(clear)
  await act(async () => root.render(createElement(HistoryWorkspace)))
  await act(async () =>
    button(t("options_clearSeriesHistory"), container).click()
  )
  expect(document.querySelector('[role="dialog"]')).not.toBeNull()
  const readsBeforeClose = historyCommandTypes().length
  const delayedRead = Promise.withResolvers<unknown>()
  const normal = sendMessage.getMockImplementation()!
  sendMessage.mockImplementation((message: RuntimeMessage) =>
    message.type === "GET_OPTIONS_CONFIGURATION"
      ? delayedRead.promise
      : normal(message)
  )
  try {
    await act(async () => {
      document.dispatchEvent(
        new KeyboardEvent("keydown", {
          key: "Escape",
          bubbles: true,
          cancelable: true,
        })
      )
    })
    expect(document.querySelector('[role="dialog"]')).toBeNull()
    expect(historyCommandTypes()).toHaveLength(readsBeforeClose)
    expect(clear).not.toHaveBeenCalled()
  } finally {
    await act(async () =>
      delayedRead.resolve({ success: true, data: projection })
    )
  }
})
