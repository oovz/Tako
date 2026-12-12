import {
  composeSeriesHistoryKey,
  type DownloadedChapterRecord,
} from "@/src/domain/history/types"
import type { OptionsConfigurationData } from "./runtime-message-contracts"

type HistorySummary = Pick<
  OptionsConfigurationData,
  "historyStats" | "historySeries"
>

export function summarizeChapterHistory(
  chapters: readonly DownloadedChapterRecord[]
): HistorySummary {
  const series = new Map<string, HistorySummary["historySeries"][number]>()
  for (const { siteIntegrationId, seriesId, seriesTitle } of chapters) {
    const key = composeSeriesHistoryKey(siteIntegrationId, seriesId)
    const existing = series.get(key)
    if (existing) {
      existing.chapterCount++
    } else {
      series.set(key, {
        siteIntegrationId,
        seriesId,
        seriesTitle: seriesTitle || seriesId,
        chapterCount: 1,
      })
    }
  }
  return {
    historyStats: { totalChapters: chapters.length, totalSeries: series.size },
    historySeries: [...series.values()].sort((a, b) =>
      a.seriesTitle.localeCompare(b.seriesTitle)
    ),
  }
}
