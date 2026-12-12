import { usePanelLayoutMotion } from "./hooks/usePanelLayoutMotion"
import { useLayoutEffect, useRef, useState } from "react"
import { t } from "@/src/runtime/i18n"
import { useActiveTaskProgress } from "./hooks/useActiveTaskProgress"
import { useCommandCenterActions } from "./hooks/useCommandCenterActions"
import { useInlineSelectionState } from "./hooks/useInlineSelectionState"
import { useOptionsActionItemSeverity } from "./hooks/useOptionsActionItemSeverity"
import { useQueueView } from "./hooks/useQueueView"
import { useSidepanelSeriesContext } from "./hooks/useSidepanelSeriesContext"
import { TooltipProvider } from "@/components/ui/tooltip"
import { PanelFeedbackProvider } from "./components/PanelFeedback"
import { PanelFeedbackRegion } from "./components/PanelFeedbackRegion"
import { SidePanelHeader } from "./components/SidePanelHeader"
import { SidePanelQueueRegion } from "./components/SidePanelQueueRegion"
import { resolveSeriesCardMessage } from "./components/SeriesContextCard"
import { SeriesInlineSelection } from "./components/SeriesInlineSelection"
import { MangaTabContent } from "./components/MangaTabContent"
import { RecentDownloads } from "./components/RecentDownloads"
import { QueueUndoProvider } from "./components/QueueUndo"
import { useSidePanelDocumentPreferences } from "./SidePanelApp-document"

type PanelView = "queue" | "manga" | "recent"

export function SidePanelApp() {
  useSidePanelDocumentPreferences()
  return (
    <TooltipProvider delayDuration={300}>
      <PanelFeedbackProvider>
        <QueueUndoProvider>
          <PanelContent />
        </QueueUndoProvider>
      </PanelFeedbackProvider>
    </TooltipProvider>
  )
}

function PanelContent() {
  const data = useSidepanelSeriesContext()
  const selection = useInlineSelectionState(data)
  const actions = useCommandCenterActions()
  const queue = useQueueView()
  const { progress } = useActiveTaskProgress()
  const optionsActionSeverity = useOptionsActionItemSeverity()
  const [view, setView] = useState<PanelView>("queue")
  const queueTab = useRef<HTMLButtonElement>(null)
  const navigation = useRef<HTMLElement>(null)
  const mangaPending = data.isLoadingManga || data.isRetryingSeries
  const mangaError = !!data.retrySeriesContext && !mangaPending
  const recognizedManga =
    !data.isLoading && Boolean(data.mangaState || data.retrySeriesContext)
  const [knownManga, setKnownManga] = useState(false)
  const hasManga =
    recognizedManga || mangaPending || (data.isLoading && knownManga)
  if (!data.isLoading && knownManga !== recognizedManga)
    setKnownManga(recognizedManga)
  const contextNotice = resolveSeriesCardMessage(data.blockingMessage)
  const notice = !hasManga ? (contextNotice?.description ?? null) : null
  const [knownNotice, setKnownNotice] = useState<string | null>(null)
  if (!data.isLoading && knownNotice !== notice) setKnownNotice(notice)
  const introText = hasManga ? null : data.isLoading ? knownNotice : notice
  const available = queue.status === "ready" || queue.status === "stale"
  const visibleView = view === "manga" && !hasManga ? "queue" : view
  if (visibleView !== view) {
    setView(visibleView)
  }
  const wasManga = useRef(false)
  useLayoutEffect(() => {
    if (
      wasManga.current &&
      !hasManga &&
      document.activeElement === document.body
    ) {
      queueTab.current?.focus({ preventScroll: true })
    }
    wasManga.current = view === "manga"
  }, [hasManga, view])
  const tabs: PanelView[] = hasManga
    ? ["queue", "manga", "recent"]
    : ["queue", "recent"]
  const selectedTabIndex = tabs.indexOf(visibleView)
  usePanelLayoutMotion(navigation, '[role="tab"]', tabs.join(","))
  const openQueue = () => {
    setView("queue")
    queueMicrotask(() => queueTab.current?.focus())
  }
  return (
    <div className="tako-sidepanel">
      <a className="sr-only focus:not-sr-only" href="#sidepanel-main">
        {t("sidepanel_skipToContent")}
      </a>
      <SidePanelHeader
        activeCount={available ? queue.activeCount : null}
        queuedCount={available ? queue.queuedCount : null}
        optionsActionSeverity={optionsActionSeverity}
        onOpenSettings={actions.openSettings}
      />
      <nav
        className="panel-tabs"
        ref={navigation}
        role="tablist"
        aria-label={t("sidepanel_navigation")}
        onKeyDown={(event) => {
          if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key))
            return
          event.preventDefault()
          const index = tabs.indexOf(visibleView)
          const next =
            event.key === "Home"
              ? 0
              : event.key === "End"
                ? tabs.length - 1
                : (index +
                    (event.key === "ArrowRight" ? 1 : -1) +
                    tabs.length) %
                  tabs.length
          setView(tabs[next])
          event.currentTarget
            .querySelector<HTMLButtonElement>(
              '[data-view="' + tabs[next] + '"]'
            )
            ?.focus()
        }}
      >
        {tabs.map((tab) => (
          <button
            key={tab}
            ref={tab === "queue" ? queueTab : undefined}
            id={"panel-tab-" + tab}
            type="button"
            role="tab"
            data-view={tab}
            aria-selected={visibleView === tab}
            aria-controls={"panel-view-" + tab}
            aria-describedby={
              tab === "manga" && (mangaPending || mangaError)
                ? "manga-tab-status"
                : undefined
            }
            tabIndex={visibleView === tab ? 0 : -1}
            onClick={() => setView(tab)}
          >
            {t("sidepanel_tab_" + tab)}
            {tab === "manga" && (
              <span
                className="manga-tab-cue"
                data-status={
                  mangaPending ? "loading" : mangaError ? "error" : undefined
                }
                aria-hidden="true"
              />
            )}
          </button>
        ))}
        <span
          className="panel-tab-indicator"
          aria-hidden="true"
          style={{
            transform: `translateX(${(selectedTabIndex / tabs.length) * 100}%) scaleX(${1 / tabs.length})`,
          }}
        />
      </nav>
      {hasManga && (mangaPending || mangaError) && (
        <span id="manga-tab-status" className="sr-only">
          {t(
            mangaPending
              ? "sidepanel_loadingManga"
              : "sidepanel_seriesLoadFailed"
          )}
        </span>
      )}
      <main id="sidepanel-main" className="panel-main" tabIndex={-1}>
        <section
          className="panel-page"
          role="tabpanel"
          id="panel-view-queue"
          aria-labelledby="panel-tab-queue"
          hidden={visibleView !== "queue"}
        >
          <SidePanelQueueRegion
            intro={
              introText && queue.queueView.length === 0 ? (
                <p className="panel-empty">{introText}</p>
              ) : null
            }
            queueTasks={queue.queueView}
            historyTasks={queue.historyTasks}
            isLoading={queue.isLoading}
            readStatus={queue.status}
            onRefresh={queue.refresh}
            activeTaskProgress={progress}
            showActiveProgress={progress !== null}
            cancelingTaskIds={actions.cancelingTaskIds}
            retryingTaskIds={actions.retryingTaskIds}
            restartingTaskIds={actions.restartingTaskIds}
            removingTaskIds={actions.removingTaskIds}
            taskActionErrors={actions.taskActionErrors}
            movingTaskIds={actions.movingTaskIds}
            onCancelTask={actions.handleCancelTask}
            onRetryFailed={actions.handleRetryFailed}
            onRestartTask={actions.handleRestartTask}
            onMoveTaskToTop={actions.handleMoveTaskToTop}
            onRemoveTask={actions.handleRemoveTask}
          />
        </section>
        {hasManga && (
          <section
            className="panel-page panel-manga"
            role="tabpanel"
            id="panel-view-manga"
            aria-labelledby="panel-tab-manga"
            hidden={visibleView !== "manga"}
          >
            <MangaTabContent
              key={[data.windowId, data.tabId, data.sourceUrl].join(":")}
              data={data}
              visible={visibleView === "manga"}
            >
              <SeriesInlineSelection
                key={[data.windowId, data.tabId, data.seriesRevision].join(":")}
                data={data}
                chapterSelectionsBySeries={selection.chapterSelectionsBySeries}
                setChapterSelectionsBySeries={
                  selection.setChapterSelectionsBySeries
                }
                presentationBySeries={selection.presentationBySeries}
                setPresentationBySeries={selection.setPresentationBySeries}
                onAfterStart={openQueue}
              />
            </MangaTabContent>
          </section>
        )}
        <section
          className="panel-page"
          role="tabpanel"
          id="panel-view-recent"
          aria-labelledby="panel-tab-recent"
          hidden={visibleView !== "recent"}
        >
          <RecentDownloads
            chapters={data.downloadedChapters ?? []}
            visible={visibleView === "recent"}
            coverTasks={[...queue.queueView, ...queue.historyTasks]}
            status={data.historyReadStatus}
            onRetry={data.retryHistory}
            onViewHistory={actions.openFullHistory}
          />
        </section>
      </main>
      <PanelFeedbackRegion />
    </div>
  )
}
