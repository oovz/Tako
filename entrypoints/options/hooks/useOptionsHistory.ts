import { useCallback, useState } from "react"
import { toast } from "sonner"
import logger from "@/src/runtime/logger"
import { t } from "@/src/runtime/i18n"
import type { OptionsHistoryController } from "../controllers/options-history-controller"
import type { OptionsConfigurationData } from "@/src/runtime/runtime-message-contracts"

export type SeriesHistory = OptionsConfigurationData["historySeries"][number]
export type HistoryStats = OptionsConfigurationData["historyStats"]

export function useOptionsHistory(historyController: OptionsHistoryController) {
  const [historyStats, setHistoryStats] = useState<HistoryStats | null>(null)
  const [historySeries, setHistorySeries] = useState<SeriesHistory[]>([])
  const [isClearing, setIsClearing] = useState(false)

  const clearChapterHistory = useCallback(async (): Promise<boolean> => {
    try {
      setIsClearing(true)
      const loaded = await historyController.clear({ scope: "all" })
      setHistoryStats(loaded.historyStats)
      setHistorySeries(loaded.historySeries)
      toast.success(t("options_toastChapterHistoryCleared"))
      return true
    } catch (error) {
      logger.error("[OPTIONS] Failed to clear chapter history:", error)
      toast.error(t("options_toastClearChapterHistoryFailed"))
      return false
    } finally {
      setIsClearing(false)
    }
  }, [historyController])

  const clearSeriesHistory = useCallback(
    async (siteIntegrationId: string, seriesId: string): Promise<boolean> => {
      try {
        setIsClearing(true)
        const loaded = await historyController.clear({
          scope: "series",
          siteIntegrationId,
          seriesId,
        })
        setHistoryStats(loaded.historyStats)
        setHistorySeries(loaded.historySeries)
        toast.success(t("options_toastSeriesHistoryCleared"))
        return true
      } catch (error) {
        logger.error("[OPTIONS] Failed to clear series history:", error)
        toast.error(t("options_toastClearSeriesFailed"))
        return false
      } finally {
        setIsClearing(false)
      }
    },
    [historyController]
  )

  return {
    historyStats,
    setHistoryStats,
    historySeries,
    setHistorySeries,
    isClearing,
    clearChapterHistory,
    clearSeriesHistory,
  }
}
