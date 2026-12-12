import {
  getExtensionFromMimeType,
  normalizeImageFilename,
} from "./filename-sanitizer"
import { normalizeAllowedImageMimeType } from "./site-integration-utils"

type ImageFilenameInput = {
  index: number
  totalImages: number
  originalFilename: string
  mimeType: string
  normalizeImageFilenames: boolean
  imagePaddingDigits: "auto" | 2 | 3 | 4 | 5
}

export function getArchiveImageLayout(
  pageCount: number,
  includeCover: boolean
) {
  const coverCount = includeCover ? 1 : 0
  return {
    coverCount,
    totalImages: pageCount + coverCount,
    pageIndex: (index: number) => index + coverCount,
  }
}

export function buildArchiveImageFilename(input: ImageFilenameInput): string {
  if (input.normalizeImageFilenames) return buildImageOutputFilename(input)

  const { originalFilename, mimeType } = input
  const extension = getExtensionFromMimeType(
    normalizeAllowedImageMimeType(mimeType)
  )
  const suffix = originalFilename.match(/\.(jpe?g|png|webp|gif|avif)$/i)
  if (!suffix) return `${originalFilename}.${extension}`

  const current = suffix[1].toLowerCase()
  if (current === extension || (current === "jpeg" && extension === "jpg"))
    return originalFilename
  return `${originalFilename.slice(0, -suffix[0].length)}.${extension}`
}

export function buildImageOutputFilename(input: ImageFilenameInput): string {
  const {
    index,
    totalImages,
    originalFilename,
    mimeType,
    normalizeImageFilenames,
    imagePaddingDigits,
  } = input
  const canonicalMimeType = normalizeAllowedImageMimeType(mimeType)
  if (normalizeImageFilenames) {
    return normalizeImageFilename(
      index,
      totalImages,
      canonicalMimeType,
      imagePaddingDigits
    )
  }

  const baseFilename = originalFilename.replace(
    /\.(?:jpe?g|png|webp|gif)$/i,
    ""
  )
  return `${String(index + 1).padStart(3, "0")}-${baseFilename}.${getExtensionFromMimeType(canonicalMimeType)}`
}

export function buildCoverOutputFilename(mimeType: string): string {
  const extension = getExtensionFromMimeType(
    normalizeAllowedImageMimeType(mimeType)
  )
  return `000-cover.${extension}`
}
