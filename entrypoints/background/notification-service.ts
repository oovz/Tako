import { t } from "@/src/runtime/i18n"
import {
  getCompletedOutputDestination,
  getCompletedSaveConfirmedAt,
  getOutputResultLabel,
} from "@/src/runtime/output-result-presentation"
import logger from "@/src/runtime/logger"
import { getDisplayName } from "@/src/site-integrations/catalog"
import type { QueueRepository } from "@/src/storage/queue-repository"
import type { DownloadTaskState } from "@/src/domain/queue/state"
import { OptionsActivityTaskIdSchema } from "@/src/runtime/runtime-message-contracts"
import { openOptionsTab } from "./open-options-tab"

interface TaskCompletionNotificationInput {
  task: DownloadTaskState
  notificationsEnabled: boolean
  chaptersCompleted?: number
  chaptersTotal?: number
}

interface DownloadCompleteNotificationData {
  task: DownloadTaskState
  notificationsEnabled: boolean
  chaptersCompleted?: number
  chaptersTotal?: number
}

interface TaskFailureNotificationInput {
  task: DownloadTaskState
  notificationsEnabled: boolean
  errorMessage?: string
}

function getIconUrl(): string {
  return chrome.runtime.getURL("icon/128.png")
}

const COMPLETE_NOTIFICATION_PREFIX = "task_complete_"
const ERROR_NOTIFICATION_PREFIX = "task_error_"

export class NotificationService {
  async showDownloadCompleteNotification(
    data: DownloadCompleteNotificationData
  ): Promise<void> {
    await this.notifyTaskCompleted(data)
  }

  async handleNotificationClick(
    notificationId: string,
    queueRepository: QueueRepository
  ): Promise<void> {
    const complete = notificationId.startsWith(COMPLETE_NOTIFICATION_PREFIX)
    if (!complete && !notificationId.startsWith(ERROR_NOTIFICATION_PREFIX))
      return

    const prefix = complete
      ? COMPLETE_NOTIFICATION_PREFIX
      : ERROR_NOTIFICATION_PREFIX
    const taskId = OptionsActivityTaskIdSchema.safeParse(
      notificationId.slice(prefix.length)
    )
    if (!taskId.success) return

    const downloadId =
      complete && !import.meta.env.FIREFOX
        ? await this.readPersistedDownloadId(taskId.data, queueRepository)
        : undefined
    if (downloadId === undefined) {
      await openOptionsTab({ page: "activity", taskId: taskId.data })
    } else {
      chrome.downloads.show(downloadId)
    }
    await chrome.notifications.clear(notificationId)
  }

  private async readPersistedDownloadId(
    taskId: string,
    queueRepository: QueueRepository
  ): Promise<number | undefined> {
    try {
      const task = await queueRepository.getTask(taskId)

      return typeof task?.lastSuccessfulDownloadId === "number"
        ? task.lastSuccessfulDownloadId
        : undefined
    } catch (error) {
      logger.debug(
        "[NotificationService] Failed to resolve persisted notification click target",
        {
          taskId,
          error,
        }
      )
      return undefined
    }
  }

  async notifyTaskCompleted({
    task,
    notificationsEnabled,
    chaptersCompleted,
    chaptersTotal,
  }: TaskCompletionNotificationInput): Promise<void> {
    if (!notificationsEnabled) {
      return
    }

    const notificationId = `${COMPLETE_NOTIFICATION_PREFIX}${task.id}`
    const totalCount = chaptersTotal ?? task.chapters.length
    const completedCount =
      chaptersCompleted ??
      (task.chapters.filter((chapter) => chapter.status === "completed")
        .length ||
        totalCount)

    const destination = getCompletedOutputDestination(task.chapters)
    const chapterCount = t("options_chaptersCount", [
      String(completedCount),
      String(totalCount),
    ])
    const saveConfirmedAt = getCompletedSaveConfirmedAt(task.chapters)
    const saveGuidance =
      saveConfirmedAt === undefined
        ? `\n${t("output_saveUnconfirmedDescription")}`
        : ""

    await chrome.notifications.create(notificationId, {
      type: "basic",
      iconUrl: getIconUrl(),
      title: getOutputResultLabel(destination, saveConfirmedAt),
      message: `${task.seriesTitle}: ${chapterCount}${saveGuidance}`,
      contextMessage: getDisplayName(task.siteIntegrationId),
      priority: 1,
      ...(!import.meta.env.FIREFOX && { requireInteraction: false }),
    })
  }

  async notifyTaskFailed({
    task,
    notificationsEnabled,
    errorMessage,
  }: TaskFailureNotificationInput): Promise<void> {
    if (!notificationsEnabled) {
      return
    }

    const notificationId = `${ERROR_NOTIFICATION_PREFIX}${task.id}`
    const failedCount = task.chapters.filter(
      (chapter) =>
        chapter.status === "failed" || chapter.status === "partial_success"
    ).length

    const failedSummary = t("notification_chaptersFailed", [
      String(failedCount),
      String(task.chapters.length),
    ])

    await chrome.notifications.create(notificationId, {
      type: "basic",
      iconUrl: getIconUrl(),
      title:
        task.status === "partial_success"
          ? t("notification_downloadPartialTitle")
          : t("notification_downloadFailedTitle"),
      message: `${task.seriesTitle}: ${failedSummary}`,
      contextMessage: getDisplayName(task.siteIntegrationId),
      priority: 2,
      ...(!import.meta.env.FIREFOX && { requireInteraction: false }),
    })

    if (errorMessage) {
      logger.warn("[NotificationService] Task failure details", {
        taskId: task.id,
        errorMessage,
      })
    }
  }
}

let notificationService: NotificationService | null = null

export function getNotificationService(): NotificationService {
  if (!notificationService) {
    notificationService = new NotificationService()
  }

  return notificationService
}
