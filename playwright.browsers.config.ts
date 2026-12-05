import { defineConfig } from "@playwright/test"

export default defineConfig({
  testDir: "tests/browsers",
  outputDir: "test-results/branded",
  forbidOnly: !!process.env.CI,
  timeout: 90_000,
  expect: { timeout: 10_000 },
  projects: [
    {
      name: "chrome",
      use: { channel: "chrome" },
    },
    {
      name: "msedge",
      use: {
        channel: "msedge",
        launchOptions: { executablePath: process.env.TAKO_TEST_EDGE_BINARY },
      },
    },
  ],
})
