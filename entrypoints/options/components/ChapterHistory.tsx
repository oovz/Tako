import { useMemo, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  composeDownloadedChapterKey,
  type DownloadedChapterRecord,
} from "@/src/domain/history/types"
import { t } from "@/src/runtime/i18n"
import { getOutputResultLabel } from "@/src/runtime/output-result-presentation"
import { getDisplayName } from "@/src/site-integrations/catalog"
import { formatTaskTimestamp } from "./downloads-tab-helpers"
import { SettingsGroup } from "./primitives/SettingsGroup"

const PAGE_SIZE = 20

function ChapterRow({ chapter }: { chapter: DownloadedChapterRecord }) {
  const site =
    getDisplayName(chapter.siteIntegrationId) ?? chapter.siteIntegrationId
  const format =
    chapter.format === "none"
      ? t("common_images")
      : chapter.format.toUpperCase()
  return (
    <li className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-3 text-sm wrap-anywhere">
      <div className="min-w-0 flex-[1_1_14rem]">
        <p className="font-medium">{chapter.seriesTitle || chapter.seriesId}</p>
        <p className="text-muted-foreground">
          {chapter.title || chapter.chapterId}
        </p>
      </div>
      <div className="text-xs leading-relaxed @lg:text-right">
        <p>
          {site} · {format} ·{" "}
          {getOutputResultLabel(
            chapter.outputDestination,
            chapter.saveConfirmedAt
          )}
        </p>
        <p className="text-muted-foreground tabular-nums">
          {formatTaskTimestamp(chapter.saveConfirmedAt ?? chapter.downloadedAt)}
        </p>
      </div>
    </li>
  )
}

export function ChapterHistory({
  chapters,
  onPageChange,
}: {
  chapters: readonly DownloadedChapterRecord[]
  onPageChange: () => void
}) {
  const ordered = useMemo(
    () =>
      [...chapters].sort(
        (a, b) =>
          (b.saveConfirmedAt ?? b.downloadedAt) -
          (a.saveConfirmedAt ?? a.downloadedAt)
      ),
    [chapters]
  )
  const [page, setPage] = useState(0)
  const lastPage = Math.ceil(ordered.length / PAGE_SIZE) - 1
  const current = Math.min(page, lastPage)
  const start = current * PAGE_SIZE
  const entries = ordered.slice(start, start + PAGE_SIZE)

  function showPage(next: number) {
    setPage(next)
    onPageChange()
  }

  return (
    <SettingsGroup
      title={t("options_chapterHistory")}
      action={
        <span
          role="status"
          className="text-xs text-muted-foreground tabular-nums"
        >
          {start + 1}–{start + entries.length} / {ordered.length}
        </span>
      }
    >
      <ol start={start + 1} className="divide-y divide-border/70">
        {entries.map((chapter) => (
          <ChapterRow
            key={composeDownloadedChapterKey(
              chapter.siteIntegrationId,
              chapter.seriesId,
              chapter.chapterId
            )}
            chapter={chapter}
          />
        ))}
      </ol>
      {lastPage > 0 && (
        <div className="flex flex-wrap justify-between gap-2 px-4 py-3">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={current === 0}
            onClick={() => showPage(current - 1)}
          >
            <ChevronLeft aria-hidden="true" />
            {t("options_newerChapters")}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={current === lastPage}
            onClick={() => showPage(current + 1)}
          >
            {t("options_olderChapters")}
            <ChevronRight aria-hidden="true" />
          </Button>
        </div>
      )}
    </SettingsGroup>
  )
}
