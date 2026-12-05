import { afterEach, describe, expect, it, vi } from "vitest"
import { getTabId } from "@/tests/e2e/fixtures/state-helpers"

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe("Chrome tab lookup timing", () => {
  it("matches the requested URL after a slow tab query with a different active tab", async () => {
    vi.useFakeTimers()
    const activeTab = {
      id: 17,
      url: "https://mangadex.org/title/other",
      active: true,
    }
    const targetTab = {
      id: 42,
      url: "https://mangadex.org/title/test",
      active: false,
    }
    const tabs = [activeTab, targetTab]
    vi.stubGlobal("chrome", {
      tabs: {
        async query() {
          await new Promise((resolve) => setTimeout(resolve, 2_200))
          return tabs
        },
      },
      windows: { getAll: async () => [{ focused: true, tabs }] },
    })
    const worker = {
      url: () => "chrome-extension://test/background.js",
      evaluate: (callback: (url?: string) => unknown, url?: string) =>
        Promise.resolve(callback(url)),
    }
    const context = { serviceWorkers: () => [worker] }
    const page = {
      bringToFront: vi.fn(async () => undefined),
      url: () => `${targetTab.url}?ref=reader#chapter-list`,
    }
    await Promise.all([
      expect(getTabId(page as never, context as never)).resolves.toBe(42),
      vi.advanceTimersByTimeAsync(2_200),
    ])
  })
})
