import {
  normalizeDownloadErrorCategory,
  type DownloadErrorCategory,
} from "@/src/shared/download-contract"
import { t } from "@/src/runtime/i18n"
import { tBrowser } from "@/src/runtime/browser-i18n"

const DOWNLOAD_ERROR_MESSAGE_KEYS: Record<
  Exclude<
    DownloadErrorCategory,
    "browser_download_interrupted" | "browser_output_unconfirmed"
  >,
  string
> = {
  network_unavailable: "downloadError_networkUnavailable",
  provider_rate_limited: "downloadError_providerRateLimited",
  provider_access_denied: "downloadError_providerAccessDenied",
  provider_changed: "downloadError_providerChanged",
  chapter_unavailable: "downloadError_chapterUnavailable",
  folder_permission_required: "downloadError_folderPermissionRequired",
  folder_unavailable: "downloadError_folderUnavailable",
  folder_write_failed: "downloadError_folderWriteFailed",
  disk_full: "downloadError_diskFull",
  archive_creation_failed: "downloadError_archiveCreationFailed",
  unknown: "downloadError_unknown",
}

/**
 * Convert a structured internal failure category to safe user-facing copy.
 * Raw provider, URL, browser, and exception strings must remain diagnostics.
 */
export function getDownloadErrorMessage(category: unknown): string {
  const normalized = normalizeDownloadErrorCategory(category) ?? "unknown"
  if (normalized === "browser_download_interrupted")
    return tBrowser("downloadError_browserDownloadInterrupted")
  if (normalized === "browser_output_unconfirmed")
    return tBrowser("downloadError_browserOutputUnconfirmed")
  return t(DOWNLOAD_ERROR_MESSAGE_KEYS[normalized])
}

export function getDownloadFailureMessage(
  category: DownloadErrorCategory | undefined,
  outputUncertain: boolean
): string | undefined {
  const message = category ? getDownloadErrorMessage(category) : undefined
  if (!outputUncertain || category === "browser_output_unconfirmed") {
    return message
  }
  const unconfirmed = getDownloadErrorMessage("browser_output_unconfirmed")
  if (!message) return unconfirmed
  return message.endsWith("。")
    ? `${message}${unconfirmed}`
    : `${message} ${unconfirmed}`
}

export interface DownloadCancelPresentation {
  title: string
  description: string
  confirmLabel: string
}

/** Keep destructive cancellation scope identical across extension surfaces. */
export function getDownloadCancelPresentation(): DownloadCancelPresentation {
  return {
    title: t("sidepanel_cancelThisDownload"),
    description: tBrowser("sidepanel_cancelProgressWarning"),
    confirmLabel: t("common_yes"),
  }
}
