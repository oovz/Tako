import { describe, it, expect, afterEach, vi } from "vitest"
import { readFile } from "node:fs/promises"

import { DEFAULT_SETTINGS } from "@/src/domain/settings/defaults"
import { parseSettingsDocument } from "@/src/domain/settings/schema"

import {
  t,
  getUILanguage,
  getLocaleDisplayName,
  SUPPORTED_LOCALES,
  DEFAULT_LOCALE,
  applyUiLanguagePreference,
  getI18nSnapshot,
  subscribeI18n,
  __resetI18nForTests,
} from "@/src/runtime/i18n"

describe("i18n infrastructure", () => {
  const originalChrome = globalThis.chrome

  afterEach(() => {
    if (typeof __resetI18nForTests === "function") {
      __resetI18nForTests()
    }
    vi.unstubAllGlobals()
    // Restore the global chrome mock from setup.ts
    ;(globalThis as Record<string, unknown>).chrome = originalChrome
  })

  describe("t() function", () => {
    it("returns the message for a known key", () => {
      expect(t("common_cancel")).toBe("Cancel")
    })

    it("returns the key when chrome.i18n returns an empty message", () => {
      vi.stubGlobal("chrome", { i18n: { getMessage: () => "" } })
      expect(t("nonexistent_key")).toBe("nonexistent_key")
    })

    it("returns the key as fallback when chrome.i18n is not available", () => {
      vi.stubGlobal("chrome", undefined)
      expect(t("common_cancel")).toBe("common_cancel")
    })

    it("passes substitutions to chrome.i18n.getMessage", () => {
      expect(t("options_chaptersCount", ["5", "10"])).toBe("5/10 chapters")
    })

    it("handles single string substitution", () => {
      expect(t("sidepanel_chaptersCount", "42")).toBe("42 Chapters")
    })
  })

  describe("SUPPORTED_LOCALES", () => {
    it("declares the fully supported locales", () => {
      expect(new Set(SUPPORTED_LOCALES)).toEqual(
        new Set(["en", "ja", "zh_CN", "zh_TW", "ko"])
      )
    })
  })

  describe("DEFAULT_LOCALE", () => {
    it('is "en"', () => {
      expect(DEFAULT_LOCALE).toBe("en")
    })
  })

  describe("getUILanguage()", () => {
    it("returns the UI language from chrome.i18n", () => {
      expect(getUILanguage()).toBe("en")
    })

    it("returns DEFAULT_LOCALE when chrome.i18n is not available", () => {
      vi.stubGlobal("chrome", undefined)
      expect(getUILanguage()).toBe(DEFAULT_LOCALE)
    })
  })

  describe("getLocaleDisplayName()", () => {
    it("returns display name for en", () => {
      expect(getLocaleDisplayName("en")).toBe("English")
    })

    it("returns display name for zh_CN", () => {
      expect(getLocaleDisplayName("zh_CN")).toBe("简体中文")
    })

    it("returns display name for zh_TW", () => {
      expect(getLocaleDisplayName("zh_TW")).toBe("繁體中文")
    })

    it("returns display name for ja", () => {
      expect(getLocaleDisplayName("ja")).toBe("日本語")
    })

    it("returns the Korean language name", () => {
      expect(getLocaleDisplayName("ko")).toBe("한국어")
    })

    it("returns the code itself for unknown locales", () => {
      expect(getLocaleDisplayName("fr")).toBe("fr")
    })
  })

  describe("manual UI language", () => {
    function stubPackagedCatalogFetch() {
      const fetchMock = vi.fn(async (url: string) => {
        const pathname = new URL(url).pathname
        const content = await readFile(
          new URL(`../../public${pathname}`, import.meta.url),
          "utf8"
        )
        return { ok: true, json: async () => JSON.parse(content) }
      })
      vi.stubGlobal("fetch", fetchMock)
      vi.stubGlobal("chrome", {
        runtime: {
          getURL: (path: string) => `chrome-extension://test/${path}`,
        },
      })
      return fetchMock
    }

    it("preserves literal dollar signs and placeholders in substitutions", async () => {
      stubPackagedCatalogFetch()
      await applyUiLanguagePreference("en")

      for (const value of ["$$", "$&", "$`", "$'"]) {
        expect(t("sidepanel_chaptersCount", value)).toBe(`${value} Chapters`)
      }
      expect(t("options_chaptersCount", ["$TOTAL$", "10"])).toBe(
        "$TOTAL$/10 chapters"
      )
    })

    it("loads the persisted Korean preference and substitutes its packaged messages", async () => {
      const settings = parseSettingsDocument({
        ...DEFAULT_SETTINGS,
        uiLanguage: "ko",
      })
      const fetchMock = stubPackagedCatalogFetch()

      await applyUiLanguagePreference(settings.uiLanguage)

      expect(getUILanguage()).toBe("ko")
      expect(t("common_cancel")).toBe("취소")
      expect(t("sidepanel_chaptersCount", "42")).toBe("42개 챕터")
      expect(t("progressStage_downloading", ["2", "10"])).toBe(
        "이미지 다운로드 중: 2/10"
      )
      expect(fetchMock).toHaveBeenCalledWith(
        expect.stringContaining("/_locales/ko/messages.json")
      )
    })

    it("uses the selected packaged catalog with English fallback and placeholders", async () => {
      const catalogs = {
        ja: {
          greeting: {
            message: "こんにちは、$NAME$",
            placeholders: { name: { content: "$1" } },
          },
        },
        en: {
          greeting: {
            message: "Hello, $NAME$",
            placeholders: { name: { content: "$1" } },
          },
          englishOnly: { message: "English fallback" },
        },
      } as const
      const fetchMock = vi.fn(async (url: string) => {
        const locale = url.includes("/ja/") ? "ja" : "en"
        return {
          ok: true,
          json: async () => catalogs[locale],
        }
      })
      vi.stubGlobal("fetch", fetchMock)
      ;(globalThis as Record<string, unknown>).chrome = {
        i18n: {
          getMessage: vi.fn((key: string) => `browser:${key}`),
          getUILanguage: vi.fn(() => "en-US"),
        },
        runtime: {
          getURL: (path: string) => `chrome-extension://test/${path}`,
        },
      }

      await applyUiLanguagePreference("ja")

      expect(t("greeting", "Hao")).toBe("こんにちは、Hao")
      expect(t("englishOnly")).toBe("English fallback")
      expect(t("missing")).toBe("missing")
      expect(getUILanguage()).toBe("ja")
      expect(fetchMock).toHaveBeenCalledTimes(2)
    })

    it("notifies subscribers after a selected locale is ready", async () => {
      vi.stubGlobal(
        "fetch",
        vi.fn(async () => ({ ok: true, json: async () => ({}) }))
      )
      ;(globalThis as Record<string, unknown>).chrome = {
        i18n: {
          getMessage: vi.fn(),
          getUILanguage: vi.fn(() => "en"),
        },
        runtime: {
          getURL: (path: string) => `chrome-extension://test/${path}`,
        },
      }
      const listener = vi.fn()
      const unsubscribe = subscribeI18n(listener)

      await applyUiLanguagePreference("zh_CN")

      expect(listener).toHaveBeenCalledTimes(1)
      expect(getI18nSnapshot()).toBeGreaterThan(0)
      unsubscribe()
    })
  })
})
