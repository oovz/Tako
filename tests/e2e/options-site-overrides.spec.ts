import type { Page } from "@playwright/test"
import { test, expect } from "./fixtures/extension"

test("blocks a mistyped site path and lets the user correct it or restore the global path", async ({
  page,
  extensionId,
}) => {
  await page.goto(
    `chrome-extension://${extensionId}/options.html?tab=integrations`
  )
  const configure = page.getByTestId("configure-site-integration-mangadex")
  const path = page.locator("#mangadex-path")
  const save = page.getByRole("button", { name: "Save Changes", exact: true })
  await configure.click()
  await path.fill("Library/<SERES_TITLE>")
  await expect(path).toHaveAttribute("aria-invalid", "true")
  await page.getByRole("button", { name: "General", exact: true }).click()
  await save.click()
  await expect(page.getByText(/subfolder path.*MangaDex/i)).toBeVisible()
  await expect(save).toBeEnabled()

  await page
    .getByRole("button", { name: "Site Integrations", exact: true })
    .click()
  await configure.click()
  await expect(path).toHaveValue("Library/<SERES_TITLE>")
  await path.fill("Library/<SERIES_TITLE>")
  await expect(path).toHaveAttribute("aria-invalid", "false")
  await save.press("Enter")
  await expect(save).toHaveCount(0)
  await page.reload()
  await configure.click()
  await expect(path).toHaveValue("Library/<SERIES_TITLE>")

  await path.clear()
  await save.press("Enter")
  await expect(save).toHaveCount(0)
  await page.reload()
  await configure.click()
  await expect(path).toHaveValue("")
  await expect(path).toHaveAccessibleDescription(/Global Default/)
})

async function openImageOverrides(page: Page, extensionId: string) {
  await page.goto(
    `chrome-extension://${extensionId}/options.html?tab=integrations`
  )
  await page.getByTestId("configure-site-integration-mangadex").click()
  return {
    concurrency: page.locator("#mangadex-image-concurrency"),
    delay: page.locator("#mangadex-image-delay"),
    save: page.getByRole("button", { name: "Save Changes", exact: true }),
    conflict: page.getByText("Settings changed elsewhere", { exact: true }),
  }
}

for (const [cleared, retained, initial, next] of [
  ["delay", "concurrency", "4", "3"],
  ["concurrency", "delay", "500", "0"],
] as const) {
  test(`can save again after clearing only the image ${cleared} override`, async ({
    page,
    extensionId,
  }) => {
    const editor = await openImageOverrides(page, extensionId)
    const save = async () => {
      await expect(editor.save).toBeEnabled()
      await editor.save.press("Enter")
      await expect(editor.save).toHaveCount(0)
      await expect(editor.conflict).toBeHidden()
    }

    await editor.concurrency.fill("4")
    await editor.delay.fill("500")
    await save()
    await editor[cleared].clear()
    await save()
    await expect(editor[retained]).toHaveValue(initial)
    await editor[retained].fill(next)
    await save()

    await page.reload()
    await page.getByTestId("configure-site-integration-mangadex").click()
    await expect(editor[cleared]).toHaveValue("")
    await expect(editor[retained]).toHaveValue(next)
  })
}

test("warns when another Options editor saves a conflicting image policy", async ({
  page,
  context,
  extensionId,
}) => {
  const first = await openImageOverrides(page, extensionId)
  const second = await openImageOverrides(await context.newPage(), extensionId)
  await first.concurrency.fill("4")
  await second.concurrency.fill("3")
  await second.save.click()
  await expect(second.save).toHaveCount(0)
  await expect(first.conflict).toBeVisible()
  await expect(first.concurrency).toHaveValue("4")
  await expect(first.save).toBeDisabled()
})
