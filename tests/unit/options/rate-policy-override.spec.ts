import { describe, expect, it } from "vitest"

import {
  normalizeImagePolicyOverride,
  normalizeRetryOverride,
} from "@/entrypoints/options/hooks/rate-policy-override"

describe("image rate policy override normalization", () => {
  it.each([
    [{ concurrency: 4, delayMs: undefined }, { concurrency: 4 }],
    [{ concurrency: undefined, delayMs: 0 }, { delayMs: 0 }],
  ])("omits cleared image policy keys when saving %o", (input, expected) => {
    expect(normalizeImagePolicyOverride(input)).toStrictEqual(expected)
  })

  it("preserves an explicit zero delay", () => {
    expect(normalizeImagePolicyOverride({ delayMs: 0 })).toEqual({
      delayMs: 0,
    })
  })

  it("removes a policy only when both fields are absent", () => {
    expect(normalizeImagePolicyOverride({})).toBeUndefined()
    expect(normalizeImagePolicyOverride({ concurrency: 2 })).toEqual({
      concurrency: 2,
    })
  })
})

describe("retry override normalization", () => {
  it("removes the nested retry object when both fields are absent", () => {
    expect(
      normalizeRetryOverride({ image: undefined, chapter: undefined })
    ).toBeUndefined()
  })

  it("preserves explicit zero retry counts", () => {
    expect(normalizeRetryOverride({ image: 0 })).toEqual({ image: 0 })
  })
})
