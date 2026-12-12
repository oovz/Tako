import type {
  BackgroundSiteAdapter,
  SeriesDataResolutionInput,
  SeriesDataResolutionResult,
  ServiceWorkerIntegration,
} from "@/src/types/site-integrations"
import {
  fetchMangadexChapterList,
  fetchMangadexSeriesMetadata,
} from "./series-api"
import { MANGADEX_API_BASE, parseUuidFromPath } from "./api"
import { parseMangadexPagePreferences } from "./preferences"
import {
  MANGADEX_PREFERENCES_BY_SERIES_SESSION_KEY,
  parseMangadexPreferencesBySeries,
} from "./preferences-schema"
import { composeSeriesKey } from "@/src/runtime/queue-task-summary"
import { StorageMutationQueue } from "@/src/storage/storage-mutation-queue"
import logger from "@/src/runtime/logger"
import type { MangadexDispatchContext } from "./contracts/dispatch-context"
import type { SiteIntegrationSettingsReader } from "@/src/types/site-integrations"
import { SiteRequestDeniedError } from "../site-request-denied-error"

const pageProbePreferenceWrites = new StorageMutationQueue()

function resolutionError(reason: unknown): string {
  return reason instanceof Error ? reason.message : String(reason)
}

function resolveMangadexSeriesId(input: SeriesDataResolutionInput): string {
  if (input.seriesId) return input.seriesId
  try {
    const seriesId = parseUuidFromPath(
      new URL(input.seriesUrl).pathname,
      "title"
    )
    if (seriesId) return seriesId
  } catch {
    // The caller receives the same series-resolution failure for an invalid URL.
  }
  throw new Error("Could not determine MangaDex series ID from the title URL")
}

async function resolveMangadexSeriesData(
  input: SeriesDataResolutionInput
): Promise<SeriesDataResolutionResult> {
  const seriesId = resolveMangadexSeriesId(input)
  const metadataPromise = fetchMangadexSeriesMetadata(
    seriesId,
    input.rateLimitService,
    "interactive",
    input.signal
  )
  const pageProbePreferences = parseMangadexPagePreferences(input.pageProbeData)
  let chapterListSettled = false
  const chapterListPromise = fetchMangadexChapterList(
    seriesId,
    input.rateLimitService,
    input.language,
    pageProbePreferences,
    "interactive",
    input.signal,
    input.siteIntegrationSettingsReader
  ).finally(() => {
    chapterListSettled = true
  })
  const partialDeliveryPromise = metadataPromise.then(
    async (seriesMetadata) => {
      if (input.onPartial && !chapterListSettled) {
        await input.onPartial({
          seriesId,
          seriesMetadata,
          chaptersLoading: true,
        })
      }
    },
    () => undefined
  )

  const [metadataOutcome, chapterListOutcome, partialDeliveryOutcome] =
    await Promise.allSettled([
      metadataPromise,
      chapterListPromise,
      partialDeliveryPromise,
    ])
  if (partialDeliveryOutcome.status === "rejected") {
    throw partialDeliveryOutcome.reason
  }
  for (const outcome of [metadataOutcome, chapterListOutcome]) {
    if (
      outcome.status === "rejected" &&
      outcome.reason instanceof SiteRequestDeniedError
    ) {
      throw outcome.reason
    }
  }

  return {
    seriesId,
    seriesMetadata:
      metadataOutcome.status === "fulfilled"
        ? metadataOutcome.value
        : undefined,
    chapterList:
      chapterListOutcome.status === "fulfilled"
        ? chapterListOutcome.value
        : undefined,
    metadataError:
      metadataOutcome.status === "rejected"
        ? resolutionError(metadataOutcome.reason)
        : undefined,
    chapterListError:
      chapterListOutcome.status === "rejected"
        ? resolutionError(chapterListOutcome.reason)
        : undefined,
  }
}

const background: ServiceWorkerIntegration<MangadexDispatchContext> = {
  name: "MangaDex API Background",
  async shouldExecutePageProbe(input: {
    siteIntegrationSettingsReader: SiteIntegrationSettingsReader
  }): Promise<boolean> {
    try {
      const settings =
        await input.siteIntegrationSettingsReader.getForSite("mangadex")
      return settings.autoReadMangaDexSettings !== false
    } catch (error) {
      logger.debug("Skipping optional MangaDex page probe", error)
      return false
    }
  },
  async persistPageProbeData(input): Promise<void> {
    const preferences = parseMangadexPagePreferences(input.pageProbeData)
    if (!preferences) return
    await pageProbePreferenceWrites.run(async () => {
      const session = await chrome.storage.session.get(
        MANGADEX_PREFERENCES_BY_SERIES_SESSION_KEY
      )
      const preferencesBySeries = parseMangadexPreferencesBySeries(
        session[MANGADEX_PREFERENCES_BY_SERIES_SESSION_KEY]
      )
      preferencesBySeries[composeSeriesKey("mangadex", input.seriesId)] =
        preferences
      await chrome.storage.session.set({
        [MANGADEX_PREFERENCES_BY_SERIES_SESSION_KEY]: preferencesBySeries,
      })
    })
  },
  series: {
    getCatalogOrigin: () => MANGADEX_API_BASE,
    resolveSeriesData: resolveMangadexSeriesData,
  },
  prepareDispatchContext({ settingsSnapshot }) {
    // Only the captured quality affects chapter output. Live page preferences
    // would change the dispatch fingerprint even when quality stays the same.
    const { imageQuality } = settingsSnapshot.siteSettings
    return Promise.resolve(
      imageQuality === "data" || imageQuality === "data-saver"
        ? { mangadexConfiguredImageQuality: imageQuality }
        : undefined
    )
  },
}

export const backgroundSiteAdapter: BackgroundSiteAdapter<MangadexDispatchContext> =
  {
    background,
  }
