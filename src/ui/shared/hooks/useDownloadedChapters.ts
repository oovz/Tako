import type { StorageReadStatus } from "@/src/ui/shared/hooks/useChromeStorageValue"
import { useCallback, useEffect, useRef, useState } from "react"
import type { DownloadedChapterRecord } from "@/src/domain/history/types"
import { LOCAL_STORAGE_KEYS } from "@/src/runtime/storage-keys"
import { sendRuntimeMessage } from "@/src/runtime/send-runtime-message"
import logger from "@/src/runtime/logger"

const HISTORY_KEYS = [
  LOCAL_STORAGE_KEYS.downloadedChapters,
  LOCAL_STORAGE_KEYS.seriesDownloadHistory,
  LOCAL_STORAGE_KEYS.downloadHistoryClearCutoffs,
]

function historyChanged(
  changes: Record<string, chrome.storage.StorageChange>,
  area: chrome.storage.AreaName
) {
  return area === "local" && HISTORY_KEYS.some((key) => key in changes)
}

export function useDownloadedChapters() {
  const [downloadedChapters, setDownloadedChapters] = useState<
    DownloadedChapterRecord[]
  >([])
  const [status, setStatus] = useState<StorageReadStatus>("loading")
  const [attempt, setAttempt] = useState(0)
  const hasSnapshot = useRef(false)
  const retry = useCallback(() => setAttempt((value) => value + 1), [])
  useEffect(() => {
    let latestRequestId = 0
    let disposed = false
    let subscribed = false
    async function refresh() {
      if (disposed) return
      const requestId = ++latestRequestId
      if (!hasSnapshot.current) setStatus("loading")
      try {
        const response = await sendRuntimeMessage({
          target: "background",
          type: "GET_DOWNLOADED_CHAPTERS",
        })
        if (!response.success) throw new Error(response.error)
        if (requestId === latestRequestId) {
          setDownloadedChapters(response.data.downloadedChapters)
          hasSnapshot.current = true
          setStatus("ready")
        }
      } catch (error) {
        if (requestId === latestRequestId) {
          logger.debug("[History] Downloaded chapter query failed", error)
          setStatus(hasSnapshot.current ? "stale" : "error")
        }
      }
    }
    const handleChange = (
      changes: Record<string, chrome.storage.StorageChange>,
      area: chrome.storage.AreaName
    ) => {
      if (historyChanged(changes, area)) void refresh()
    }
    queueMicrotask(() => {
      if (disposed) return
      try {
        chrome.storage.onChanged.addListener(handleChange)
        subscribed = true
      } catch (error) {
        logger.debug("[History] Chapter subscription failed", error)
        setStatus(hasSnapshot.current ? "stale" : "error")
        return
      }
      void refresh()
    })
    return () => {
      disposed = true
      latestRequestId++
      if (subscribed) chrome.storage.onChanged.removeListener(handleChange)
    }
  }, [attempt])
  return { chapters: downloadedChapters, status, retry }
}
