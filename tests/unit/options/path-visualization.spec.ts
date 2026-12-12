// @vitest-environment happy-dom
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it, vi } from "vitest"
import { PathVisualization } from "@/entrypoints/options/components/PathVisualization"

vi.mock("@/src/runtime/i18n", () => ({
  t: (key: string) => key,
}))

describe("image names in the output preview", () => {
  it.each([
    ["cbz", true, true, ["01.jpg", "02.jpg", "03.jpg", "04.jpg"]],
    ["zip", false, true, ["01.jpg", "02.jpg", "03.jpg"]],
    [
      "zip",
      true,
      false,
      ["000-cover.jpg", "scan-1.jpg", "scan-2.jpg", "scan-3.jpg"],
    ],
    ["none", true, true, ["000-cover.jpg", "01.jpg", "02.jpg", "03.jpg"]],
  ] as const)(
    "shows %s image order with cover=%s and numbering=%s",
    (format, includeCoverImage, normalizeImageFilenames, expected) => {
      const preview = document.createElement("div")
      preview.innerHTML = renderToStaticMarkup(
        createElement(PathVisualization, {
          template: "Series",
          filenameTemplate: "Chapter",
          format,
          fileOptions: {
            includeCoverImage,
            normalizeImageFilenames,
            imagePaddingDigits: "auto",
            includeComicInfo: false,
          },
        })
      )
      const files = preview.querySelector("details")!.querySelectorAll("li")
      expect(
        Array.from(files, (file) => file.textContent).filter((name) =>
          name.endsWith(".jpg")
        )
      ).toEqual(expected)
    }
  )
})
