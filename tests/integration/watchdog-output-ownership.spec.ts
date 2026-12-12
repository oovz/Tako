import { afterEach, describe, expect, it, vi } from "vitest"
import {
  ensureLivenessAlarm,
  LIVENESS_ALARM_NAME,
  refreshLivenessAlarmForDurableWork,
  runOffscreenDocumentAdmissionExclusive,
  scheduleOffscreenCloseIfIdle,
  terminateOffscreenDocumentForUnboundLease,
} from "@/entrypoints/background/offscreen-lifecycle"
import {
  backgroundOutputRuntime,
  disposeBackgroundOutputRuntime,
  type BackgroundOutputRuntime,
} from "./background-output-runtime"

let runtime: BackgroundOutputRuntime | undefined

function reservePreview() {
  return runOffscreenDocumentAdmissionExclusive(async (context) =>
    context.reserveTransientWork()
  )
}

afterEach(async () => {
  try {
    await disposeBackgroundOutputRuntime()
  } finally {
    runtime = undefined
    vi.clearAllTimers()
    vi.useRealTimers()
    vi.unstubAllGlobals()
  }
})

describe("watchdog output ownership", () => {
  it("replaces a periodic alarm with a one-shot wakeup and stops rearming an idle profile", async () => {
    runtime = await backgroundOutputRuntime()
    runtime.alarms.set(LIVENESS_ALARM_NAME, {
      name: LIVENESS_ALARM_NAME,
      scheduledTime: Date.now(),
      periodInMinutes: 1,
      persistAcrossSessions: true,
    })
    await ensureLivenessAlarm()
    expect(runtime.alarms.get(LIVENESS_ALARM_NAME)).toMatchObject({
      persistAcrossSessions: true,
      periodInMinutes: undefined,
    })
    await runtime.alarm()
    expect(runtime.alarms.has(LIVENESS_ALARM_NAME)).toBe(false)
    expect(await runtime.queue.getActiveDispatchLease()).toBeNull()
    expect(await runtime.native.hasLiveDependencies()).toBe(false)
  })

  it.each(["before", "after"])(
    "closes the document when the final preview finishes %s queue drain",
    async (timing) => {
      runtime = await backgroundOutputRuntime()
      const preview = await reservePreview()
      if (timing === "before") preview.release()
      await runtime.scheduler.activate()
      if (timing === "after") {
        expect(runtime.documentPresent()).toBe(true)
        preview.release()
        await runtime.alarm()
      }
      expect(runtime.closeCount()).toBe(1)
      expect(runtime.alarms.has(LIVENESS_ALARM_NAME)).toBe(false)
    }
  )

  it("retains a cleanup wake for a preview admitted between idle closure and alarm refresh", async () => {
    runtime = await backgroundOutputRuntime()
    await scheduleOffscreenCloseIfIdle(runtime.queue, runtime.native)
    const preview = await reservePreview()
    preview.release()
    await refreshLivenessAlarmForDurableWork(runtime.queue, runtime.native)
    await runtime.alarm()
    expect(runtime.documentPresent()).toBe(false)
    expect(runtime.alarms.has(LIVENESS_ALARM_NAME)).toBe(false)
  })

  it("keeps the Firefox frame across overlapping previews and stops its keepalive after the last one", async () => {
    runtime = await backgroundOutputRuntime()
    vi.stubEnv("FIREFOX", "true")
    const remove = vi.fn()
    vi.stubGlobal("document", {
      createElement: () => Object.assign(new EventTarget(), { remove }),
      documentElement: {
        append: (frame: EventTarget) => frame.dispatchEvent(new Event("load")),
      },
    })
    Object.assign(chrome.runtime, { getDocumentId: () => "frame-id" })
    const readAlarm = vi.spyOn(chrome.alarms, "get")
    try {
      const first = await reservePreview()
      await runtime.alarm()
      expect(runtime.alarms.has(LIVENESS_ALARM_NAME)).toBe(true)
      const second = await reservePreview()
      first.release()
      await runtime.alarm()
      expect(remove).not.toHaveBeenCalled()

      second.release()
      await runtime.alarm()
      expect(remove).toHaveBeenCalledOnce()
      expect(runtime.alarms.has(LIVENESS_ALARM_NAME)).toBe(false)
      readAlarm.mockClear()
      await vi.advanceTimersByTimeAsync(15_000)
      expect(readAlarm).not.toHaveBeenCalled()
    } finally {
      await terminateOffscreenDocumentForUnboundLease()
      vi.unstubAllEnvs()
    }
  })

  it("waits for offscreen preview cleanup that outlasts the cancellation response", async () => {
    runtime = await backgroundOutputRuntime()
    const preview = await reservePreview()
    preview.release()
    vi.spyOn(runtime.worker, "getActiveTransientWorkCount").mockReturnValueOnce(
      1
    )
    await runtime.alarm()
    expect(runtime.documentPresent()).toBe(true)
    await runtime.alarm()
    expect(runtime.documentPresent()).toBe(false)
    expect(runtime.alarms.has(LIVENESS_ALARM_NAME)).toBe(false)
  })

  it("retains a wakeup for an admitted task between admission and its first chapter dispatch", async () => {
    runtime = await backgroundOutputRuntime()
    await runtime.enqueue("admitted-task")
    expect(
      (
        await runtime.queue.startDownloadTask({
          taskId: "admitted-task",
          now: Date.now(),
        })
      ).outcome
    ).toBe("applied")
    expect(await runtime.queue.getActiveDispatchLease()).toBeNull()
    await refreshLivenessAlarmForDurableWork(runtime.queue, runtime.native)
    expect(runtime.alarms.has(LIVENESS_ALARM_NAME)).toBe(true)

    runtime.holdProgress()
    await runtime.alarm()
    await vi.waitFor(
      async () =>
        expect(await runtime!.queue.getActiveDispatchLease()).toMatchObject({
          documentInstanceId: runtime!.worker.documentInstanceId,
        }),
      { interval: 1, timeout: 2_000 }
    )
    const lease = (await runtime.queue.getActiveDispatchLease())!
    expect(lease).toMatchObject({ taskId: "admitted-task" })
    expect(
      runtime.worker.getJobState({
        ...lease,
        documentInstanceId: lease.documentInstanceId!,
      })
    ).toMatchObject({ status: "active" })
    expect(runtime.alarms.has(LIVENESS_ALARM_NAME)).toBe(true)
  })

  it("keeps native transfers and their document alive after the producer has released its lease", async () => {
    runtime = await backgroundOutputRuntime()
    await runtime.enqueue("native-transfer")
    expect(await runtime.executor.execute("native-transfer")).toBe("active")
    await vi.waitFor(
      async () => {
        expect(await runtime!.queue.getActiveDispatchLease()).toBeNull()
        expect(await runtime!.native.hasLiveDependencies()).toBe(true)
      },
      { interval: 1, timeout: 2_000 }
    )
    const before = await runtime.nativeRepository.snapshot()
    expect(Object.values(before.outputsByOutputId)).toHaveLength(2)
    expect(
      Object.values(before.outputsByOutputId).map((item) => item.phase)
    ).toEqual(["waiting", "waiting"])
    await runtime.alarm()
    expect(runtime.alarms.has(LIVENESS_ALARM_NAME)).toBe(true)
    expect(runtime.documentPresent()).toBe(true)
    expect(await runtime.nativeRepository.snapshot()).toEqual(before)
    expect(await runtime.history.getDownloadedChapters()).toEqual([])
  })
})
