import { defineConfig } from "@playwright/test"

export default defineConfig({
  testDir: "tests/firefox",
  outputDir: "test-results/firefox",
  forbidOnly: !!process.env.CI,
  workers: 1,
  timeout: 90_000,
})
