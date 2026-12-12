// Drive the worker through its message protocol with an isolated worker global.

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest"
import { strFromU8, unzipSync } from "fflate"
import capturedEpisode from "@/tests/fixtures/site-integrations/shonenjumpplus/captured-episode.json"

type WorkerResponse =
  | { type: "input-consumed"; inputId: string }
  | { type: "progress"; bytes: number; chunks: number; final: boolean }
  | {
      success: true
      filename: string
      size: number
      buffer: ArrayBuffer
      imageCount: number
      format: "cbz" | "zip"
    }
  | { success: false; error: string }
type TerminalWorkerResponse = Extract<WorkerResponse, { success: boolean }>

describe("zip.worker streaming archive protocol", () => {
  let postedMessages: WorkerResponse[] = []
  // The worker assigns `self.onmessage = (ev) => {...}`. We capture that
  // handler via a getter/setter on the stubbed `self` global so we can invoke
  // it directly with synthetic MessageEvents.
  let onmessageHandler: ((ev: MessageEvent) => void) | null = null

  beforeEach(() => {
    postedMessages = []
    onmessageHandler = null

    // Build a minimal `self` stub that the worker module can attach to.
    const selfStub: Record<string, unknown> = {
      postMessage: vi.fn((msg: WorkerResponse) => {
        postedMessages.push(msg)
      }),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }
    // Use defineProperty so assigning `self.onmessage = fn` is captured.
    Object.defineProperty(selfStub, "onmessage", {
      get() {
        return onmessageHandler
      },
      set(fn: ((ev: MessageEvent) => void) | null) {
        onmessageHandler = fn
      },
      configurable: true,
    })

    vi.stubGlobal("self", selfStub)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    onmessageHandler = null
    vi.doUnmock("fflate")
    vi.resetModules()
  })

  function sendMessage(data: unknown): void {
    if (!onmessageHandler) {
      throw new Error("worker onmessage handler was not registered")
    }
    onmessageHandler({ data } as MessageEvent)
  }

  async function installWorkerRuntime(): Promise<void> {
    const { installZipWorkerRuntime } =
      await import("@/entrypoints/offscreen/zip.worker")
    installZipWorkerRuntime(
      self as unknown as Parameters<typeof installZipWorkerRuntime>[0]
    )
  }

  async function waitForTerminalMessage(): Promise<TerminalWorkerResponse> {
    let terminal: TerminalWorkerResponse | undefined
    await vi.waitFor(
      () => {
        terminal = postedMessages.find(
          (message): message is TerminalWorkerResponse => "success" in message
        )
        expect(terminal).toBeDefined()
      },
      { timeout: 5_000, interval: 10 }
    )
    return terminal!
  }

  it("rejects compressed output that exceeds the declared archive budget", async () => {
    const reportedByteLength = 2
    const reportedChunk = {
      0: 0,
      length: 1,
      byteLength: reportedByteLength,
    } as unknown as Uint8Array

    class AccountingOnlyZip {
      ondata?: (error: Error | null, chunk: Uint8Array, final: boolean) => void

      add(): void {}

      end(): void {
        this.ondata?.(null, reportedChunk, true)
      }
    }

    vi.doMock("fflate", async () => {
      const actual = await vi.importActual<typeof import("fflate")>("fflate")
      return {
        ...actual,
        Zip: AccountingOnlyZip as unknown as typeof actual.Zip,
      }
    })

    await installWorkerRuntime()
    sendMessage({
      type: "init",
      chapterTitle: "Large",
      extension: "cbz",
      maxArchiveBytes: 1,
    })
    sendMessage({ type: "finalize" })

    const terminal = await waitForTerminalMessage()
    expect(terminal).toMatchObject({
      success: false,
      error: expect.stringContaining("Archive size exceeds 1 byte limit"),
    })
  })

  it("rejects empty image input and prevents later archive output", async () => {
    await installWorkerRuntime()
    sendMessage({ type: "init", chapterTitle: "Empty", extension: "cbz" })
    sendMessage({
      type: "addImage",
      inputId: "empty-input",
      filename: "001.jpg",
      buffer: new ArrayBuffer(0),
    })
    sendMessage({ type: "finalize" })

    expect(await waitForTerminalMessage()).toMatchObject({
      success: false,
      error: expect.stringContaining("Image payload is empty"),
    })
    expect(
      postedMessages.some((message) => "success" in message && message.success)
    ).toBe(false)
  })

  it("creates an archive for valid small input", async () => {
    await installWorkerRuntime()

    // Initialize the worker so the Zip instance and its ondata callback exist.
    sendMessage({ type: "init", chapterTitle: "Small", extension: "cbz" })

    // Add a small image and finalize.
    const smallImage = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 0, 0, 0])
      .buffer
    sendMessage({
      type: "addImage",
      filename: "001.jpg",
      buffer: smallImage,
      index: 0,
      mimeType: "image/jpeg",
    })
    sendMessage({ type: "finalize" })

    // Wait for the asynchronous deflater to post its terminal response before
    // afterEach removes the worker-global stub.
    const terminal = await waitForTerminalMessage()
    expect(terminal.success).toBe(true)
  })

  it("acknowledges one exact input identity after consuming its buffer", async () => {
    await installWorkerRuntime()
    sendMessage({ type: "init", chapterTitle: "Ack", extension: "cbz" })

    sendMessage({
      type: "addImage",
      inputId: "input-1",
      filename: "001.jpg",
      buffer: new Uint8Array([0xff, 0xd8]).buffer,
      index: 0,
      mimeType: "image/jpeg",
    })

    expect(
      postedMessages.filter(
        (message) => "type" in message && message.type === "input-consumed"
      )
    ).toEqual([{ type: "input-consumed", inputId: "input-1" }])
  })

  it("creates a readable archive containing the streamed images and ComicInfo", async () => {
    await installWorkerRuntime()

    sendMessage({ type: "init", chapterTitle: "Readable", extension: "cbz" })
    sendMessage({
      type: "addComicInfo",
      xml: "<ComicInfo><Title>Readable</Title></ComicInfo>",
    })
    sendMessage({
      type: "addImage",
      filename: "001.jpg",
      buffer: new Uint8Array([0xff, 0xd8, 0xff, 0xe0]).buffer,
      index: 0,
      mimeType: "image/jpeg",
    })
    sendMessage({
      type: "addImage",
      filename: "002.png",
      buffer: new Uint8Array([0x89, 0x50, 0x4e, 0x47]).buffer,
      index: 1,
      mimeType: "image/png",
    })
    sendMessage({ type: "finalize" })

    const terminal = await waitForTerminalMessage()
    expect(terminal.success).toBe(true)
    if (!terminal.success) return

    const files = unzipSync(new Uint8Array(terminal.buffer))
    expect(strFromU8(files["ComicInfo.xml"]!)).toContain(
      "<Title>Readable</Title>"
    )
    expect(files["001.jpg"]).toEqual(new Uint8Array([0xff, 0xd8, 0xff, 0xe0]))
    expect(files["002.png"]).toEqual(new Uint8Array([0x89, 0x50, 0x4e, 0x47]))
  })

  it.each([
    ["cbz", false],
    ["zip", true],
  ] as const)(
    "keeps Shonen Jump+ pages in order with the final image extensions in %s (numbered=%s)",
    async (extension, normalizeImageFilenames) => {
      await installWorkerRuntime()
      const stems = capturedEpisode.readableProduct.pageStructure.pages
        .filter((page) => page.type === "main")
        .map((page) => new URL(page.src!).pathname.split("/").pop()!)
      const images = [
        ["000-cover.jpg", "image/jpeg"],
        ["scan.1.jpg", "image/webp"],
        ["title.JPEG", "image/jpeg"],
        ...stems.map((stem) => [stem, "image/png"]),
      ]
      sendMessage({
        type: "init",
        chapterTitle: "Pages",
        extension,
        normalizeImageFilenames,
        totalImages: images.length,
      })
      images.forEach(([filename, mimeType], index) =>
        sendMessage({
          type: "addImage",
          filename,
          mimeType,
          index,
          buffer: new Uint8Array([index]).buffer,
        })
      )
      sendMessage({ type: "finalize" })

      const terminal = await waitForTerminalMessage()
      expect(terminal.success).toBe(true)
      if (!terminal.success) return
      const entries = unzipSync(new Uint8Array(terminal.buffer))
      expect(Object.keys(entries)).toEqual(
        normalizeImageFilenames
          ? [
              "01.jpg",
              "02.webp",
              "03.jpg",
              ...stems.map((_, i) => `${String(i + 4).padStart(2, "0")}.png`),
            ]
          : [
              "000-cover.jpg",
              "scan.1.webp",
              "title.JPEG",
              ...stems.map((stem) => `${stem}.png`),
            ]
      )
      expect(Object.values(entries).map((bytes) => bytes[0])).toEqual(
        images.map((_, index) => index)
      )
    }
  )

  it("resets archive state between chapters", async () => {
    await installWorkerRuntime()

    sendMessage({ type: "init", chapterTitle: "First", extension: "cbz" })
    // Simulate a reset between chapters.
    sendMessage({ type: "reset" })
    sendMessage({ type: "init", chapterTitle: "Second", extension: "cbz" })

    const smallImage = new Uint8Array([0xff, 0xd8, 0xff, 0xe0]).buffer
    sendMessage({
      type: "addImage",
      filename: "001.jpg",
      buffer: smallImage,
      index: 0,
      mimeType: "image/jpeg",
    })
    sendMessage({ type: "finalize" })

    const terminal = await waitForTerminalMessage()
    expect(terminal.success).toBe(true)
  })
})
