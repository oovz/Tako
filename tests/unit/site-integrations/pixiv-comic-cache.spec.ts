import { afterEach, beforeEach, describe, expect, it } from "vitest"

import {
  cachePixivBuildId,
  pixivBuildIdCacheByTask,
} from "@/src/site-integrations/pixiv-comic/shared"

function insertEntries(count: number) {
  for (let i = 0; i < count; i++) {
    cachePixivBuildId(`task-${i}`, `build-${i}`)
  }
}

describe("Pixiv build ID cache", () => {
  beforeEach(() => {
    pixivBuildIdCacheByTask.clear()
  })

  afterEach(() => {
    pixivBuildIdCacheByTask.clear()
  })

  it("retains all 50 entries at capacity", () => {
    insertEntries(50)

    expect(pixivBuildIdCacheByTask.size).toBe(50)
    expect(pixivBuildIdCacheByTask.get("task-0")).toBe("build-0")
    expect(pixivBuildIdCacheByTask.get("task-49")).toBe("build-49")
  })

  it("evicts the oldest entry when inserting a 51st entry", () => {
    insertEntries(50)
    cachePixivBuildId("task-50", "build-50")

    expect(pixivBuildIdCacheByTask.size).toBe(50)
    expect(pixivBuildIdCacheByTask.has("task-0")).toBe(false)
    expect(pixivBuildIdCacheByTask.get("task-50")).toBe("build-50")
    expect(pixivBuildIdCacheByTask.get("task-1")).toBe("build-1")
  })

  it("evicts entries in FIFO order across repeated overflow inserts", () => {
    insertEntries(55)

    expect(pixivBuildIdCacheByTask.size).toBe(50)
    for (let i = 0; i < 5; i++) {
      expect(pixivBuildIdCacheByTask.has(`task-${i}`)).toBe(false)
    }
    expect(pixivBuildIdCacheByTask.get("task-5")).toBe("build-5")
    expect(pixivBuildIdCacheByTask.get("task-54")).toBe("build-54")
  })

  it("updates an existing key without growing the cache below capacity", () => {
    insertEntries(49)
    cachePixivBuildId("task-25", "build-refreshed")

    expect(pixivBuildIdCacheByTask.size).toBe(49)
    expect(pixivBuildIdCacheByTask.get("task-25")).toBe("build-refreshed")
    expect(pixivBuildIdCacheByTask.get("task-0")).toBe("build-0")
  })

  it("updates the oldest key at capacity without shrinking the cache", () => {
    insertEntries(50)
    cachePixivBuildId("task-0", "build-0-refreshed")

    expect(pixivBuildIdCacheByTask.size).toBe(50)
    expect(pixivBuildIdCacheByTask.get("task-0")).toBe("build-0-refreshed")
    expect(pixivBuildIdCacheByTask.get("task-49")).toBe("build-49")
  })

  it("preserves the oldest entry when updating another key at capacity", () => {
    insertEntries(50)
    cachePixivBuildId("task-25", "build-25-refreshed")

    expect(pixivBuildIdCacheByTask.get("task-25")).toBe("build-25-refreshed")
    expect(pixivBuildIdCacheByTask.has("task-0")).toBe(true)
    expect(pixivBuildIdCacheByTask.size).toBe(50)
  })
})
