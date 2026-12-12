import { z } from "zod"

import {
  ArchiveFormatSchema,
  ConflictPolicySchema,
  DownloadErrorCategorySchema,
  DownloadTaskChapterStatusSchema,
  DownloadTaskStatusSchema,
  ImagePaddingDigitsSchema,
} from "@/src/shared/download-contract"
import { RATE_POLICY_LIMITS } from "@/src/shared/rate-policy-limits"
import { SETTINGS_LIMITS } from "@/src/domain/settings/schema"
import {
  ChapterArchiveMetadataShape,
  PublicHttpsUrlSchema,
  SeriesMetadataSnapshotSchema,
} from "@/src/runtime/series-data-schemas"

const finiteNumber = z.number().finite()
const nonnegativeInteger = z.number().int().nonnegative()
const nonemptyString = z.string().min(1)
const imageConcurrencySchema = z
  .number()
  .int()
  .min(RATE_POLICY_LIMITS.MIN_CONCURRENCY)
  .max(RATE_POLICY_LIMITS.MAX_CONCURRENCY)
const ratePolicyDelaySchema = finiteNumber
  .min(RATE_POLICY_LIMITS.MIN_DELAY_MS)
  .max(RATE_POLICY_LIMITS.MAX_DELAY_MS)
const retryCountSchema = z
  .number()
  .int()
  .min(SETTINGS_LIMITS.MIN_RETRIES)
  .max(SETTINGS_LIMITS.MAX_RETRIES)

const imageRatePolicySchema = z
  .object({
    concurrency: imageConcurrencySchema,
    delayMs: ratePolicyDelaySchema,
  })
  .strict()

const chapterRatePolicySchema = z
  .object({
    concurrency: z.literal(1),
    delayMs: ratePolicyDelaySchema,
  })
  .strict()

const taskSettingsSnapshotSchema = z
  .object({
    allowChromeFallback: z.literal(true).optional(),
    archiveFormat: ArchiveFormatSchema,
    destination: z.discriminatedUnion("kind", [
      z.strictObject({ kind: z.literal("downloads-api") }),
      z.strictObject({
        kind: z.literal("file-system-access"),
        handleId: z.string().min(1).nullable(),
      }),
    ]),
    conflictPolicy: ConflictPolicySchema,
    suppressSaveAsDialog: z.boolean().optional(),
    pathTemplate: z.string(),
    fileNameTemplate: z.string().min(1),
    includeComicInfo: z.boolean(),
    includeCoverImage: z.boolean(),
    siteSettings: z.record(z.string(), z.unknown()),
    rateLimitSettings: z
      .object({
        image: imageRatePolicySchema,
        chapter: chapterRatePolicySchema,
      })
      .strict(),
    retrySettings: z
      .object({
        image: retryCountSchema,
        chapter: retryCountSchema,
      })
      .strict(),
    normalizeImageFilenames: z.boolean(),
    imagePaddingDigits: ImagePaddingDigitsSchema,
    comicInfo: SeriesMetadataSnapshotSchema.optional(),
    siteIntegrationId: nonemptyString,
  })
  .strict()

const outputAccountingSchema = z
  .object({
    requested: nonnegativeInteger,
    committed: nonnegativeInteger,
    failed: nonnegativeInteger,
  })
  .strict()

const nativeOutputSettlementSchema = z
  .strictObject({
    jobId: nonemptyString,
    attempt: nonnegativeInteger,
    taskId: nonemptyString,
    chapterId: nonemptyString,
    requested: nonnegativeInteger,
    completed: nonnegativeInteger,
    interrupted: nonnegativeInteger,
    outputUncertain: z.literal(true).optional(),
    errorMessage: z.string().optional(),
    errorCategory: DownloadErrorCategorySchema.optional(),
    lastSuccessfulDownloadId: nonnegativeInteger.optional(),
    appliedAt: finiteNumber.nonnegative(),
  })
  .refine(
    (settlement) =>
      settlement.completed + settlement.interrupted === settlement.requested,
    { message: "native output settlement totals must equal requested" }
  )

const taskChapterSchema = z
  .object({
    ...ChapterArchiveMetadataShape,
    requestedPath: nonemptyString.nullable(),
    id: nonemptyString,
    url: nonemptyString,
    title: z.string(),
    locked: z.boolean().optional(),
    index: finiteNumber,
    language: z.string().optional(),
    chapterLabel: z.string().optional(),
    chapterNumber: finiteNumber.optional(),
    volumeId: z.string().optional(),
    volumeNumber: finiteNumber.optional(),
    volumeLabel: z.string().optional(),
    status: DownloadTaskChapterStatusSchema,
    errorMessage: z.string().optional(),
    errorCategory: DownloadErrorCategorySchema.optional(),
    totalImages: nonnegativeInteger.optional(),
    imagesFailed: nonnegativeInteger.optional(),
    outputs: outputAccountingSchema.optional(),
    outputDestination: z.enum(["downloads-api", "fsa"]).optional(),
    saveConfirmedAt: finiteNumber.nonnegative().optional(),
    nativeOutputSettlement: nativeOutputSettlementSchema.optional(),
    dispatchAttempt: nonnegativeInteger.optional(),
    lastUpdated: finiteNumber,
  })
  .strict()

const downloadTaskStateShape = {
  fsaFallbackEligible: z.literal(true).optional(),
  useChromeFallback: z.literal(true).optional(),
  id: nonemptyString,
  siteIntegrationId: nonemptyString,
  mangaId: nonemptyString,
  seriesTitle: z.string(),
  seriesCoverUrl: PublicHttpsUrlSchema.optional(),
  chapters: z.array(taskChapterSchema),
  status: DownloadTaskStatusSchema,
  errorMessage: z.string().optional(),
  errorCategory: DownloadErrorCategorySchema.optional(),
  activeBlock: z
    .enum([
      "provider_network_policy_pending",
      "provider_network_policy_action_required",
    ])
    .optional(),
  created: finiteNumber,
  started: finiteNumber.optional(),
  completed: finiteNumber.optional(),
  isRetried: z.boolean().optional(),
  isRetryTask: z.boolean().optional(),
  lastSuccessfulDownloadId: nonnegativeInteger.optional(),
  nextChapterDispatchAt: finiteNumber.optional(),
  activeCancel: z
    .strictObject({
      commandId: nonemptyString,
    })
    .optional(),
  restoredUndo: z
    .strictObject({
      token: nonemptyString,
      type: z.enum(["cancel_queued", "remove_history"]),
    })
    .optional(),
  settingsSnapshot: taskSettingsSnapshotSchema,
} as const

export const DownloadTaskStateDocumentSchema = z
  .object(downloadTaskStateShape)
  .strict()

type TaskDocument = z.infer<typeof DownloadTaskStateDocumentSchema>

function validateFallbackConsent(
  task: TaskDocument,
  ctx: z.RefinementCtx
): void {
  if (
    (task.fsaFallbackEligible || task.useChromeFallback) &&
    (task.settingsSnapshot.allowChromeFallback !== true ||
      task.settingsSnapshot.destination.kind !== "file-system-access" ||
      (task.fsaFallbackEligible && task.useChromeFallback))
  )
    ctx.addIssue({
      code: "custom",
      message:
        "Fallback state requires captured folder consent and one effective target",
    })
}

function validateCapturedFolder(
  task: TaskDocument,
  ctx: z.RefinementCtx
): void {
  if (
    (task.status === "queued" || task.status === "downloading") &&
    task.settingsSnapshot.destination.kind === "file-system-access" &&
    task.settingsSnapshot.destination.handleId === null
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["settingsSnapshot", "destination"],
      message: "Active folder tasks require their captured folder identity",
    })
  }
}

function validateCapturedChapterPaths(
  task: TaskDocument,
  ctx: z.RefinementCtx
): void {
  if (
    (task.status === "queued" || task.status === "downloading") &&
    task.chapters.some(
      (chapter) =>
        (chapter.status === "queued" || chapter.status === "downloading") &&
        chapter.requestedPath === null
    )
  )
    ctx.addIssue({
      code: "custom",
      path: ["chapters"],
      message: "Active chapters require a captured requested path",
    })
}

function validateDownloadTaskState(
  task: TaskDocument,
  ctx: z.RefinementCtx
): void {
  validateFallbackConsent(task, ctx)
  validateCapturedFolder(task, ctx)
  validateCapturedChapterPaths(task, ctx)
}

export const DownloadTaskStateSchema =
  DownloadTaskStateDocumentSchema.superRefine(validateDownloadTaskState)

export const ActiveDispatchLeaseSchema = z
  .object({
    jobId: nonemptyString,
    taskId: nonemptyString,
    chapterId: nonemptyString,
    attempt: nonnegativeInteger,
    fingerprint: z.string().regex(/^[0-9a-f]{64}$/),
    documentInstanceId: nonemptyString.optional(),
    saveMode: z.enum(["fsa", "downloads-api"]),
    destinationHandleId: nonemptyString.optional(),
    lastEventSignature: nonemptyString.optional(),
    stage: z.enum([
      "dispatching",
      "accepted",
      "resolving",
      "downloading",
      "transforming",
      "archiving",
      "saving",
    ]),
    startedAt: finiteNumber.nonnegative(),
    lastActivityAt: finiteNumber.nonnegative(),
    leaseExpiresAt: finiteNumber.nonnegative(),
    sequence: nonnegativeInteger,
  })
  .strict()

export const PendingUndoActionSchema = z
  .object({
    token: nonemptyString,
    type: z.enum(["cancel_queued", "remove_history"]),
    taskSnapshot: DownloadTaskStateSchema,
    previousQueuePosition: nonnegativeInteger,
    createdAt: finiteNumber,
    expiresAt: finiteNumber,
  })
  .strict()
  .refine((action) => action.expiresAt >= action.createdAt)
