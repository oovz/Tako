import { test, expect } from "./fixtures/extension"
import {
  getTabId,
  openSidepanelHarness,
  waitForTabSeriesTitle,
  waitForTabStateCleared,
} from "./fixtures/state-helpers"
import { MANGAMILLION_BASE_URL } from "./fixtures/test-domains-constants"
import { MangaMillion } from "./fixtures/mock-data"

test.describe("MangaMillion navigation", () => {
  test("front page -> title page initializes tab state", async ({
    context,
    extensionId,
    page,
  }) => {
    await page.goto(MANGAMILLION_BASE_URL, { waitUntil: "domcontentloaded" })
    const tabId = await getTabId(page, context)

    const sp = await openSidepanelHarness(context, extensionId, page)
    await expect(sp.locator("#root")).toBeVisible()

    await page.bringToFront()
    await page.goto(
      `${MANGAMILLION_BASE_URL}/en/title/${MangaMillion.BASIC_SERIES.series.seriesId}`,
      {
        waitUntil: "domcontentloaded",
      }
    )

    await waitForTabSeriesTitle(
      context,
      tabId,
      MangaMillion.BASIC_SERIES.series.seriesTitle
    )

    await sp.getByRole("tab", { name: "Manga", exact: true }).click()
    if (await sp.getByRole("radio", { name: "Chapters", exact: true }).count())
      await sp.getByRole("radio", { name: "Chapters", exact: true }).click()
    await expect(
      sp.getByRole("checkbox", { name: /Chapter 1:Romance Dawn/i })
    ).toBeEnabled()
    await expect(
      sp.getByRole("checkbox", { name: /Chapter 2:They Call Him/i })
    ).toBeEnabled()

    await sp.close()
  })

  test("title page -> front page clears tab state", async ({
    context,
    extensionId,
    page,
  }) => {
    const tabId = await getTabId(page, context)
    const sp = await openSidepanelHarness(context, extensionId, page)
    await expect(sp.locator("#root")).toBeVisible()

    await page.bringToFront()
    const titleUrl = `${MANGAMILLION_BASE_URL}/en/title/${MangaMillion.BASIC_SERIES.series.seriesId}`
    await page.goto(titleUrl, { waitUntil: "domcontentloaded" })

    await waitForTabSeriesTitle(
      context,
      tabId,
      MangaMillion.BASIC_SERIES.series.seriesTitle
    )

    await page.bringToFront()
    await page.goto(MANGAMILLION_BASE_URL, { waitUntil: "domcontentloaded" })
    await waitForTabStateCleared(context, tabId)

    await sp.close()
  })

  test("navigates to title with query language parameter (zh-CN)", async ({
    context,
    extensionId,
    page,
  }) => {
    const tabId = await getTabId(page, context)
    const sp = await openSidepanelHarness(context, extensionId, page)
    await expect(sp.locator("#root")).toBeVisible()

    await page.bringToFront()
    const titleUrl = `${MANGAMILLION_BASE_URL}/en/title/10?lang=zh-CN`
    await page.goto(titleUrl, { waitUntil: "domcontentloaded" })

    await waitForTabSeriesTitle(context, tabId, "胆大党")

    await sp.getByRole("tab", { name: "Manga", exact: true }).click()
    if (await sp.getByRole("radio", { name: "Chapters", exact: true }).count())
      await sp.getByRole("radio", { name: "Chapters", exact: true }).click()
    await expect(
      sp.getByRole("checkbox", { name: /第1话 冒险的序幕/i })
    ).toBeEnabled()
    await expect(
      sp.getByRole("checkbox", { name: /第2话 太空人不是吗？！/i })
    ).toBeEnabled()

    await sp.close()
  })

  test("enables the available chapters and disables both locked chapters", async ({
    context,
    extensionId,
    page,
  }) => {
    const tabId = await getTabId(page, context)
    const sp = await openSidepanelHarness(context, extensionId, page)
    await expect(sp.locator("#root")).toBeVisible()

    await page.bringToFront()
    const titleUrl = `${MANGAMILLION_BASE_URL}/en/title/10`
    await page.goto(titleUrl, { waitUntil: "domcontentloaded" })

    await waitForTabSeriesTitle(context, tabId, "Dandadan")

    await sp.getByRole("tab", { name: "Manga", exact: true }).click()
    if (await sp.getByRole("radio", { name: "Chapters", exact: true }).count())
      await sp.getByRole("radio", { name: "Chapters", exact: true }).click()
    await expect(
      sp.getByRole("checkbox", { name: /1:That's How Love Starts/i })
    ).toBeEnabled()
    await expect(
      sp.getByRole("checkbox", { name: /2:That's a Space Alien/i })
    ).toBeEnabled()
    await expect(
      sp.getByRole("checkbox", { name: /24:Merge! Serpo/i })
    ).toBeDisabled()
    await expect(
      sp.getByRole("checkbox", { name: /25:It Makes Your Heart Race/i })
    ).toBeDisabled()

    await sp.close()
  })
})
