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
