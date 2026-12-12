import { selectHistoryRecord } from "@/src/domain/history/cleanup-policy"
import {
  composeDownloadedChapterKey,
  type DownloadedChapterRecord,
} from "@/src/domain/history/types"
import type { DownloadTaskState } from "@/src/domain/queue/state"
import type { HistoryRepository } from "@/src/storage/history-repository"

export type ChapterHistoryWriter = Pick<
  HistoryRepository,
  | "getDownloadedChapters"
  | "restoreChapterFromCompletedTask"
  | "backfillChapterCovers"
>

/**
 * Reconcile chapter history with completed task snapshots and their save evidence.
 * The repository enforces explicit clear cutoffs during each restoration.
 */
export async function reconcileCompletedChapterHistory(
  tasks: DownloadTaskState[],
  historyRepository: ChapterHistoryWriter
): Promise<void> {
  const existing = await historyRepository.getDownloadedChapters()
  const persisted = new Map(
    existing.map((record) => [
      composeDownloadedChapterKey(
        record.siteIntegrationId,
        record.seriesId,
        record.chapterId
      ),
      record,
    ])
  )

  const coverSources = new Map<string, DownloadedChapterRecord>()
  for (const task of tasks) {
    for (const chapter of task.chapters) {
      if (chapter.status !== "completed") continue

      const key = composeDownloadedChapterKey(
        task.siteIntegrationId,
        task.mangaId,
        chapter.id
      )
      const record: DownloadedChapterRecord = {
        siteIntegrationId: task.siteIntegrationId,
        chapterId: chapter.id,
        url: chapter.url,
        title: chapter.title,
        seriesId: task.mangaId,
        seriesTitle: task.seriesTitle,
        seriesCoverUrl: task.seriesCoverUrl,
        chapterNumber: chapter.chapterNumber,
        volumeNumber: chapter.volumeNumber,
        downloadedAt: chapter.lastUpdated,
        outputDestination: chapter.outputDestination,
        saveConfirmedAt: chapter.saveConfirmedAt,
        fileSize: 0,
        format: task.settingsSnapshot.archiveFormat,
      }
      const current = persisted.get(key)
      const selected = selectHistoryRecord(current, record)
      if (!selected) {
        if (
          !current?.seriesCoverUrl &&
          record.seriesCoverUrl &&
          record.downloadedAt > (coverSources.get(key)?.downloadedAt ?? 0)
        )
          coverSources.set(key, record)
        continue
      }

      const restored = await historyRepository.restoreChapterFromCompletedTask(
        record,
        chapter.lastUpdated
      )
      if (restored) persisted.set(key, selected)
    }
  }
  if (coverSources.size)
    await historyRepository.backfillChapterCovers(coverSources)
}
