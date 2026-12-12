import { test, expect } from "./fixtures/extension"
import {
  getTabId,
  openSidepanelHarness,
  waitForGlobalState,
} from "./fixtures/state-helpers"
import {
  MANGADEX_TEST_SERIES_URL,
  buildExampleUrl,
} from "./fixtures/test-domains-constants"
import {
  makeChapter,
  makeTask,
  seedGlobalQueue,
} from "./fixtures/queue-test-helpers"
import type { DownloadTaskState } from "../../src/domain/queue/state"

const exampleRootUrl = buildExampleUrl("/")

test.describe("Queue actions and cross-window behavior", () => {
  test.describe.configure({ mode: "serial" })

  test("opens Options from the panel for download configuration", async ({
    context,
    extensionId,
    page,
  }) => {
    await page.goto(exampleRootUrl, { waitUntil: "domcontentloaded" })

    const sp = await context.newPage()
    await sp.goto(`chrome-extension://${extensionId}/sidepanel.html`, {
      waitUntil: "domcontentloaded",
    })

    await expect(sp.locator("#root")).toBeVisible()

    // Side Panel must not expose archive format selectors or path/filename template editors
    await expect(sp.getByText(/Directory Path Template/i)).toHaveCount(0)
    await expect(sp.getByText(/Filename Template/i)).toHaveCount(0)
    await expect(sp.getByText(/archive format/i)).toHaveCount(0)
    await expect(
      sp.getByRole("button", { name: /CBZ|ZIP|No Archive/i })
    ).toHaveCount(0)

    // Options link should be present and route to the Options page for advanced configuration
    const optionsButton = sp.getByRole("button", { name: /Open Options/i })
    await expect(optionsButton).toBeVisible()

    const [optionsPage] = await Promise.all([
      context.waitForEvent("page"),
      optionsButton.click(),
    ])

    await optionsPage.waitForLoadState("domcontentloaded")
    // Options page has "Tako Settings" in sidebar and "General Settings" as main heading
    await expect(optionsPage.getByText("Tako Settings")).toBeVisible({
      timeout: 10000,
    })

    await optionsPage.close()
    await sp.close()
  })

  test("reflects a cancellation in both browser windows", async ({
    context,
    extensionId,
  }) => {
    const now = Date.now()
    const tasks: DownloadTaskState[] = [
      makeTask({
        id: "multi-window-active",
        seriesTitle: "Multi Window Active",
        status: "downloading",
        created: now - 5000,
        chapters: [makeChapter(buildExampleUrl("/mw1"), "downloading")],
      }),
    ]

    await seedGlobalQueue(context, tasks)

    const panelUrl = `chrome-extension://${extensionId}/sidepanel.html`
    const sp1 = await context.newPage()
    await sp1.goto(panelUrl, { waitUntil: "domcontentloaded" })

    const secondPanel = context.waitForEvent("page")
    await sp1.evaluate(async () => {
      await chrome.windows.create({ url: "about:blank", type: "normal" })
    })
    const sp2 = await secondPanel
    await sp2.goto(panelUrl, { waitUntil: "domcontentloaded" })

    const firstWindowId = await sp1.evaluate(
      async () => (await chrome.windows.getCurrent()).id
    )
    const secondWindowId = await sp2.evaluate(
      async () => (await chrome.windows.getCurrent()).id
    )
    expect(firstWindowId).toBeDefined()
    expect(secondWindowId).toBeDefined()
    expect(secondWindowId).not.toBe(firstWindowId)

    await expect(sp1.getByText(/1\s*active/)).toBeVisible()
    await expect(sp1.getByText(/0\s*queued/)).toBeVisible()
    await expect(sp2.getByText(/1\s*active/)).toBeVisible()
    await expect(sp2.getByText(/0\s*queued/)).toBeVisible()

    await sp1.getByRole("button", { name: "Cancel download" }).click()
    await expect(sp1.getByText("Cancel this task?")).toBeVisible()
    await sp1.getByRole("button", { name: "Cancel task" }).click()

    await waitForGlobalState(context, (state) => {
      const t = state.downloadQueue.find(
        (task) => task.id === "multi-window-active"
      )
      return !!t && t.status === "canceled"
    })

    await expect(sp1.getByText(/0\s*active/)).toBeVisible()
    await expect(sp2.getByText(/0\s*active/)).toBeVisible()

    await sp1.close()
    await sp2.close()
  })

  test("keeps the same queue when switching from an unsupported tab to a series", async ({
    context,
    extensionId,
    page,
  }) => {
    await page.goto(exampleRootUrl, { waitUntil: "domcontentloaded" })

    const now = Date.now()
    const tasks: DownloadTaskState[] = [
      makeTask({
        id: "active-task-multi",
        seriesTitle: "Active Series Multi",
        status: "downloading",
        created: now - 5000,
        chapters: [makeChapter(buildExampleUrl("/mc1"), "downloading")],
      }),
      makeTask({
        id: "queued-1-multi",
        seriesTitle: "Queued One Multi",
        status: "queued",
        created: now - 4000,
        chapters: [makeChapter(buildExampleUrl("/mc2"), "queued")],
      }),
      makeTask({
        id: "queued-2-multi",
        seriesTitle: "Queued Two Multi",
        status: "queued",
        created: now - 3000,
        chapters: [makeChapter(buildExampleUrl("/mc3"), "queued")],
      }),
    ]

    await seedGlobalQueue(context, tasks)

    const sp = await openSidepanelHarness(context, extensionId, page)
    const mangaTab = sp.getByRole("tab", { name: "Manga", exact: true })
    const expectQueue = async () => {
      await expect(sp.getByText(/1\s*active/)).toBeVisible()
      await expect(sp.getByText(/2\s*queued/)).toBeVisible()
      await expect(sp.getByText("Active Series Multi")).toBeVisible()
    }
    await expectQueue()
    await expect(mangaTab).toHaveCount(0)

    const seriesPage = await context.newPage()
    await seriesPage.goto(MANGADEX_TEST_SERIES_URL, {
      waitUntil: "domcontentloaded",
    })
    await seriesPage.bringToFront()
    await expect(mangaTab).toBeVisible()
    await expectQueue()

    await sp.close()
    await seriesPage.close()
  })

  test.describe("Queue rendering", () => {
    test("shows one active task and nine queued tasks", async ({
      context,
      extensionId,
      page,
    }) => {
      await page.goto(exampleRootUrl, { waitUntil: "domcontentloaded" })

      const now = Date.now()
      // Keep one task active so the nine synthetic queued tasks do not resume.
      const tasks: DownloadTaskState[] = Array.from({ length: 10 }, (_, i) =>
        makeTask({
          id: `task-${i}`,
          seriesTitle: `Series ${i + 1}`,
          status: i === 0 ? "downloading" : "queued",
          created: now - (10 - i) * 1000,
          chapters: [
            makeChapter(
              buildExampleUrl(`/queued-${i}`),
              i === 0 ? "downloading" : "queued"
            ),
          ],
        })
      )

      await seedGlobalQueue(context, tasks)

      const sp = await openSidepanelHarness(context, extensionId, page)
      await expect(
        sp.getByRole("heading", { name: "Series 1", exact: true })
      ).toBeVisible({ timeout: 15000 })
      await expect(
        sp.getByRole("heading", { name: /^Series \d+$/ })
      ).toHaveCount(10)

      await expect(sp.getByText(/1\s*active/)).toBeVisible()
      await expect(sp.getByText(/9\s*queued/)).toBeVisible()

      await sp.close()
    })
  })

  test.describe("open-folder action visibility in side panel", () => {
    test("Side Panel does not render Open Folder action for any task state", async ({
      context,
      extensionId,
      page,
    }) => {
      await page.goto(exampleRootUrl, { waitUntil: "domcontentloaded" })

      const now = Date.now()
      const tasks: DownloadTaskState[] = [
        makeTask({
          id: "active-no-folder",
          seriesTitle: "Active No Folder",
          status: "downloading",
          created: now - 5000,
          chapters: [makeChapter(buildExampleUrl("/anf1"), "downloading")],
        }),
        makeTask({
          id: "completed-with-folder",
          seriesTitle: "Completed With Folder",
          status: "completed",
          created: now - 10000,
          started: now - 9000,
          completed: now - 8000,
          lastSuccessfulDownloadId: 12345,
          chapters: [makeChapter(buildExampleUrl("/cwf1"), "completed")],
        }),
      ]

      await seedGlobalQueue(context, tasks)

      await getTabId(page, context)
      const sp = await context.newPage()
      await sp.goto(`chrome-extension://${extensionId}/sidepanel.html`, {
        waitUntil: "domcontentloaded",
      })

      await expect(sp.locator("#root")).toBeVisible()
      await expect(sp.getByText("Active No Folder")).toBeVisible()
      await expect(
        sp.locator(".queue-current").getByText("Completed With Folder")
      ).toBeVisible()
      await expect(sp.getByText("Needs attention")).toHaveCount(0)
      await expect(
        sp.getByRole("button", { name: /open folder/i })
      ).toHaveCount(0)

      await sp.close()
    })
  })
})
