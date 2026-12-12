import { describe, expect, it } from "vitest"

import { runtimeMessageRegistry } from "@/src/runtime/runtime-message-contracts"

describe("Runtime contracts", () => {
  it("accepts the identity-bound OFFSCREEN_OUTPUT_READY handoff shape", () => {
    const parsed = runtimeMessageRegistry.OFFSCREEN_OUTPUT_READY.request.parse({
      target: "background",
      type: "OFFSCREEN_OUTPUT_READY",
      payload: {
        jobId: "job-1",
        attempt: 1,
        outputId: "job-1:archive:0",
        taskId: "task-1",
        chapterId: "chapter-1",
        fingerprint: "a".repeat(64),
        documentInstanceId: "document-1",
        fileUrl: "blob:test-file-url",
        filename: "Series/Chapter 1.cbz",
        outputIndex: 0,
        outputCount: 1,
        outputKind: "archive",
      },
    })

    expect(parsed.type).toBe("OFFSCREEN_OUTPUT_READY")
  })

  it("accepts GET_SITE_INTEGRATION_ENABLEMENT runtime message payload shape", () => {
    const parsed =
      runtimeMessageRegistry.GET_SITE_INTEGRATION_ENABLEMENT.request.parse({
        target: "background",
        type: "GET_SITE_INTEGRATION_ENABLEMENT",
      })

    expect(parsed.type).toBe("GET_SITE_INTEGRATION_ENABLEMENT")
  })
})
