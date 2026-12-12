import { useMemo, useRef, useState } from "react"
import { ArrowDown, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { summarizeChapterHistory } from "@/src/runtime/chapter-history-summary"
import { useDownloadedChapters } from "@/src/ui/shared/hooks/useDownloadedChapters"
import { QueueReadNotice } from "@/src/ui/shared/QueueReadNotice"
import { t } from "@/src/runtime/i18n"
import { ChapterHistory } from "../components/ChapterHistory"
import { HistoryBySite } from "../components/HistoryBySite"
import { SettingsSectionHeader } from "../components/primitives/SettingsSectionHeader"
import { useDownloadsTabState } from "../hooks/useDownloadsTabState"
import type { ActivityTabProps } from "./ActivityTab-contract"
import { useActivitySeriesHistory } from "./ActivityTab-series-history"
import { ActivityTabQueue } from "./ActivityTab-queue"
import {
  ActivityTabHistory,
  ActivityTabHistoryConfirmation,
  type ActivityHistoryKind,
} from "./ActivityTab-history"

export type { ActivityTabProps } from "./ActivityTab-contract"

export function ActivityTab(props: ActivityTabProps) {
  const [historyDialog, setHistoryDialog] = useState<{
    kind: ActivityHistoryKind
    open: boolean
    id: number
  } | null>(null)
  const state = useDownloadsTabState()
  const history = useDownloadedChapters()
  const chapterHistory = useRef<HTMLElement>(null)
  const showChapterHistory = () => {
    chapterHistory.current?.focus({ preventScroll: true })
    chapterHistory.current?.scrollIntoView({ block: "start" })
  }
  const summary = useMemo(
    () =>
      history.status === "ready" || history.status === "stale"
        ? summarizeChapterHistory(history.chapters)
        : null,
    [history.status, history.chapters]
  )
  const series = summary?.historySeries ?? props.series ?? []
  const seriesHistory = useActivitySeriesHistory({
    series,
    onClearSeriesHistory: props.onClearSeriesHistory,
  })
  if (state.isLoading) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center rounded-xl border border-border bg-card">
        <Loader2 className="size-8 animate-spin text-primary mb-4" />
        <p className="text-sm text-muted-foreground">
          {t("options_loadingDownloads")}
        </p>
      </div>
    )
  }

  const clearHistory = {
    tasks: state.clearTaskHistory,
    chapters: props.onClearChapterHistory,
  }
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SettingsSectionHeader
          id="options-activity-heading"
          title={t("options_activity")}
        />
        {state.tasks.length > 0 && history.chapters.length > 0 && (
          <Button
            type="button"
            variant="link"
            size="sm"
            onClick={showChapterHistory}
          >
            {t("options_chapterHistory")} <ArrowDown aria-hidden="true" />
          </Button>
        )}
      </div>
      <QueueReadNotice status={state.readStatus} onRetry={state.retryRead} />
      <ActivityTabQueue
        state={state}
        onClearHistory={() =>
          setHistoryDialog((prev) => ({
            kind: "tasks",
            open: true,
            id: (prev?.id ?? 0) + 1,
          }))
        }
      />
      {(history.status === "error" || history.status === "stale") && (
        <div
          role="alert"
          className="flex items-center justify-between gap-3 text-sm"
        >
          {t(
            history.status === "error"
              ? "sidepanel_historyReadFailed"
              : "sidepanel_historyStale"
          )}
          <Button variant="outline" size="sm" onClick={history.retry}>
            {t("common_retry")}
          </Button>
        </div>
      )}
      {history.chapters.length > 0 && (
        <section
          aria-label={t("options_chapterHistory")}
          ref={chapterHistory}
          tabIndex={-1}
          className="scroll-mt-4 rounded-lg focus-visible:outline-2 focus-visible:outline-ring"
        >
          <ChapterHistory
            chapters={history.chapters}
            onPageChange={showChapterHistory}
          />
        </section>
      )}
      <HistoryBySite series={series} />
      <ActivityTabHistory
        isClearingHistory={props.isClearingHistory}
        stats={summary?.historyStats ?? props.stats}
        seriesHistory={seriesHistory}
        readStatus={state.readStatus}
        queueStorageBytes={state.queueStorageBytes}
        onClearChapterHistoryRequest={() =>
          setHistoryDialog((prev) => ({
            kind: "chapters",
            open: true,
            id: (prev?.id ?? 0) + 1,
          }))
        }
      />
      {historyDialog && (
        <ActivityTabHistoryConfirmation
          key={historyDialog.id}
          kind={historyDialog.kind}
          open={historyDialog.open}
          onClose={() =>
            setHistoryDialog((prev) => prev && { ...prev, open: false })
          }
          onConfirm={clearHistory[historyDialog.kind]}
        />
      )}
    </div>
  )
}
