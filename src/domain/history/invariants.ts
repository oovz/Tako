import { groupSeriesHistory } from "./cleanup-policy"
import {
  composeDownloadedChapterKey,
  composeSeriesHistoryKey,
  type DownloadedChapterRecord,
  type SeriesDownloadHistory,
} from "./types"

export class HistoryDocumentError extends Error {
  constructor(message: string) {
    super(`Stored download history is invalid: ${message}`)
    this.name = "HistoryDocumentError"
  }
}

function chapterKey(record: DownloadedChapterRecord): string {
  return composeDownloadedChapterKey(
    record.siteIntegrationId,
    record.seriesId,
    record.chapterId
  )
}

export function validateHistoryIndex(
  records: DownloadedChapterRecord[],
  index: Record<string, SeriesDownloadHistory>
): void {
  const remaining = new Map<string, DownloadedChapterRecord>()
  for (const record of records) {
    const key = chapterKey(record)
    if (remaining.has(key)) throw new HistoryDocumentError("duplicate chapter")
    remaining.set(key, record)
  }

  const grouped = groupSeriesHistory(records)
  if (Object.keys(index).length !== Object.keys(grouped).length)
    throw new HistoryDocumentError("series history keys")

  for (const [key, expected] of Object.entries(grouped)) {
    const series = index[key]
    if (!series) throw new HistoryDocumentError("series history keys")
    if (
      series.siteIntegrationId !== expected.siteIntegrationId ||
      series.seriesId !== expected.seriesId ||
      series.seriesTitle !== expected.seriesTitle ||
      series.lastUpdated !== expected.lastUpdated ||
      series.downloadedChapters.length !== expected.downloadedChapters.length
    )
      throw new HistoryDocumentError("series history divergence")

    // The writing locale determines display order. Each parsed record must
    // still appear exactly once in its own series, with all evidence intact.
    for (const chapter of series.downloadedChapters) {
      const id = chapterKey(chapter)
      if (
        composeSeriesHistoryKey(chapter.siteIntegrationId, chapter.seriesId) !==
          key ||
        JSON.stringify(remaining.get(id)) !== JSON.stringify(chapter)
      )
        throw new HistoryDocumentError("series history divergence")
      remaining.delete(id)
    }
  }
}
