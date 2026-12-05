import {
  chromium,
  expect,
  test as base,
  type CDPSession,
  type Page,
} from "@playwright/test"
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join, relative, resolve, sep } from "node:path"
import { unzipSync } from "fflate"
import {
  mangaMillionSeries,
  startMangaMillionFixture,
} from "../shared/mangamillion-fixture"
import { MOCK_PLAIN_WEBP_BUFFER } from "../e2e/fixtures/mock-data/site-integrations/mangamillion/image-fixtures"
import { OptionsPageObject } from "../e2e/pages/options"

type FixtureNetwork = Awaited<ReturnType<typeof startMangaMillionFixture>>

const test = base.extend<{
  network: FixtureNetwork
  extension: { id: string; page: Page; cdp: CDPSession }
}>({
  // eslint-disable-next-line no-empty-pattern
  async network({}, use, testInfo) {
    await mkdir(testInfo.outputDir, { recursive: true })
    const network = await startMangaMillionFixture(testInfo.outputDir)
    try {
      await use(network)
    } finally {
      await network.close()
    }
  },
  async context({ channel, launchOptions, network }, use, testInfo) {
    const downloadsPath = testInfo.outputPath("Downloads")
    await mkdir(downloadsPath, { recursive: true })
    const profile = await mkdtemp(join(tmpdir(), "tako-branded-"))
    try {
      await mkdir(join(profile, "Default"))
      await writeFile(
        join(profile, "Default", "Preferences"),
        JSON.stringify({
          download: {
            default_directory: downloadsPath,
            prompt_for_download: false,
          },
        })
      )
      const context = await chromium.launchPersistentContext(profile, {
        ...launchOptions,
        channel,
        headless: true,
        ignoreDefaultArgs: ["--disable-extensions"],
        proxy: { server: `http://127.0.0.1:${network.port}` },
        args: [
          // Playwright uses a debugging pipe. Stable Chrome and Edge accept
          // loadUnpacked there, even though they removed --load-extension.
          "--enable-unsafe-extension-debugging",
          `--ignore-certificate-errors-spki-list=${network.certificateSpki}`,
        ],
      })
      try {
        await use(context)
      } finally {
        await context.close()
      }
    } finally {
      await rm(profile, { recursive: true, force: true })
    }
  },
  async extension({ channel, context }, use, testInfo) {
    const browser = context.browser()
    if (!browser) throw new Error("Expected a Chromium browser")
    testInfo.annotations.push({
      type: channel ?? "browser version",
      description: browser.version(),
    })
    const cdp = await browser.newBrowserCDPSession()
    const { id } = await cdp.send("Extensions.loadUnpacked", {
      path: resolve(".output/chrome-mv3"),
    })
    const page = context.pages()[0] ?? (await context.newPage())
    await page.goto(`chrome-extension://${id}/options.html`)
    expect(
      await page.evaluate(() => navigator.userAgent.includes(" Edg/"))
    ).toBe(channel === "msedge")
    const uiLanguage = page.locator("#ui-language")
    await uiLanguage.click()
    await page.getByRole("option", { name: "English", exact: true }).click()
    const saveLabel = await page.evaluate(() =>
      chrome.i18n.getMessage("options_saveChanges")
    )
    const save = page.getByRole("button", { name: saveLabel, exact: true })
    await save.click()
    await expect(save).toHaveCount(0)
    await page.reload()
    await expect(uiLanguage).toHaveText("English")
    await use({ id, page, cdp })
  },
})

test("opens the toolbar side panel and saves a chapter from the production build", async ({
  context,
  extension: { id, page, cdp },
}, testInfo) => {
  const origin = `chrome-extension://${id}`
  // Exercise the browser's normal filename handling in the isolated profile.
  await cdp.send("Browser.setDownloadBehavior", { behavior: "default" })

  await page.goto(mangaMillionSeries)
  const worker =
    context
      .serviceWorkers()
      .find((candidate) => candidate.url().startsWith(origin)) ??
    (await context.waitForEvent("serviceworker", {
      predicate: (candidate) => candidate.url().startsWith(origin),
      timeout: 10_000,
    }))
  await expect
    .poll(() =>
      worker.evaluate(
        async () =>
          (await chrome.sidePanel.getPanelBehavior()).openPanelOnActionClick
      )
    )
    .toBe(true)

  const { targetInfos } = await cdp.send("Target.getTargets", {
    filter: [{ type: "tab" }],
  })
  const sourceTab = targetInfos.find(
    (candidate) => candidate.url === mangaMillionSeries
  )
  if (!sourceTab)
    throw new Error("Browser target for the fixture tab is missing")
  await cdp.send("Extensions.triggerAction", {
    id,
    targetId: sourceTab.targetId,
  })

  const sidePanelUrl = `${origin}/sidepanel.html`
  await expect
    .poll(() =>
      worker.evaluate(async () => {
        const panels = await chrome.runtime.getContexts({
          contextTypes: ["SIDE_PANEL"],
        })
        return panels.map((panel) => panel.documentUrl)
      })
    )
    .toContain(sidePanelUrl)
  const sidePanel = (await cdp.send("Target.getTargets")).targetInfos.find(
    (candidate) => candidate.type === "page" && candidate.url === sidePanelUrl
  )
  if (!sidePanel)
    throw new Error("Browser target for the side panel is missing")
  const panel = await attachPanel(cdp, sidePanel.targetId)
  await panel.click("#panel-tab-manga")
  await expect.poll(panel.text).toContain("One Piece")
  await panel.click('[role="checkbox"][aria-label*="Romance Dawn"]')
  await panel.click('button[aria-label="Download (1)"]')

  // A completed Downloads API item confirms offscreen output reached disk.
  const completedFiles = () =>
    worker.evaluate(async () =>
      (await chrome.downloads.search({ state: "complete" })).map(
        ({ filename }) => filename
      )
    )
  const downloadsPath = testInfo.outputPath("Downloads")
  await expect
    .poll(async () =>
      (await completedFiles()).map((file) =>
        relative(downloadsPath, file).split(sep).join("/")
      )
    )
    .toEqual([expect.stringMatching(/^TMD\/One Piece\/.*Romance Dawn\.cbz$/)])
  const [filename] = await completedFiles()
  const archive = unzipSync(await readFile(filename))
  expect(Object.keys(archive).sort()).toEqual([
    "1.webp",
    "2.webp",
    "3.webp",
    "ComicInfo.xml",
  ])
  for (const name of ["1.webp", "2.webp", "3.webp"]) {
    expect(Buffer.from(archive[name])).toEqual(MOCK_PLAIN_WEBP_BUFFER)
  }

  await panel.click("#panel-tab-recent")
  await expect
    .poll(panel.text)
    .toMatch(/One Piece[\s\S]*Romance Dawn[\s\S]*Saved/)
})

test("continues folder setup through a browser page and returns to Options with the folder ready", async ({
  extension: { id, page },
}) => {
  const options = new OptionsPageObject(page, id)
  await options.switchToSection("storage")
  // Supply a real, permission-granted directory handle at the OS picker seam.
  const folderName = "Tako download folder"
  await page.evaluate(async (name) => {
    const root = await navigator.storage.getDirectory()
    const handle = await root.getDirectoryHandle(name, { create: true })
    Object.defineProperty(window, "showDirectoryPicker", {
      configurable: true,
      value: async () => handle,
    })
  }, folderName)
  await page.getByRole("button", { name: "Select folder" }).click()
  await options.saveSettings()

  const continueSetup = page.getByRole("button", { name: "Continue setup" })
  const permissionChoice = await page.evaluate(() =>
    chrome.i18n.getMessage("options_folderSetupAlwaysAllow")
  )
  await expect(
    page.getByText("Finish setup before downloading to this folder.", {
      exact: false,
    })
  ).toBeVisible()
  await expect(page.getByText(permissionChoice, { exact: true })).toBeVisible()
  await Promise.all([
    page.waitForURL(/^(chrome|edge):\/\//, { waitUntil: "commit" }),
    continueSetup.click(),
  ])

  const ready = page.getByRole("status").filter({ hasText: "Folder ready." })
  await expect(ready).toBeVisible()
  await expect(page).toHaveURL(
    `chrome-extension://${id}/options.html?tab=storage`
  )
  await expect(page.getByText(`Current folder: ${folderName}`)).toBeVisible()
  await expect(continueSetup).toHaveCount(0)
  await page.reload()
  await expect(page.getByText(`Current folder: ${folderName}`)).toBeVisible()
  await expect(continueSetup).toHaveCount(0)
})

// The native panel is a CDP target outside Playwright's tab Pages.
async function attachPanel(cdp: CDPSession, targetId: string) {
  const { sessionId } = await cdp.send("Target.attachToTarget", { targetId })
  let nextCommandId = 0

  async function evaluate<T>(expression: string): Promise<T> {
    const reply = Promise.withResolvers<T>()
    const id = ++nextCommandId
    const onMessage = (event: { sessionId: string; message: string }) => {
      if (event.sessionId !== sessionId) return
      const message = JSON.parse(event.message)
      if (message.id !== id) return
      const error =
        message.error?.message ?? message.result?.exceptionDetails?.text
      if (error) reply.reject(new Error(error))
      else reply.resolve(message.result.result.value as T)
    }
    cdp.on("Target.receivedMessageFromTarget", onMessage)
    const timeout = setTimeout(
      () => reply.reject(new Error("Side panel did not respond")),
      5_000
    )
    try {
      const [, value] = await Promise.all([
        cdp.send("Target.sendMessageToTarget", {
          sessionId,
          message: JSON.stringify({
            id,
            method: "Runtime.evaluate",
            params: { expression, returnByValue: true, userGesture: true },
          }),
        }),
        reply.promise,
      ])
      return value
    } finally {
      clearTimeout(timeout)
      cdp.off("Target.receivedMessageFromTarget", onMessage)
    }
  }

  return {
    text: () => evaluate<string>("document.body.innerText"),
    async click(selector: string) {
      await expect
        .poll(() =>
          evaluate<boolean>(`
            (() => {
              const control = document.querySelector(${JSON.stringify(selector)});
              if (!control || control.disabled || !control.checkVisibility()) return false;
              control.click();
              return true;
            })()
          `)
        )
        .toBe(true)
    },
  }
}
