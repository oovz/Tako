import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import process from "node:process"
import { spawnSync } from "node:child_process"
import { afterEach, beforeEach, describe, expect, it } from "vitest"
import type { UserManifest } from "wxt"
import { siteIntegrationWxtPermissions } from "@/src/runtime/generated/site-integration-wxt-permissions"

const repository = process.cwd()
const publicDirectory = path.join(repository, "public")
let workspace: string

beforeEach(() => {
  workspace = fs.realpathSync(
    fs.mkdtempSync(path.join(os.tmpdir(), "tako-wxt-policy-"))
  )
  fs.mkdirSync(path.join(workspace, "entrypoints"))
  fs.writeFileSync(
    path.join(workspace, "package.json"),
    JSON.stringify({
      name: "tako-policy-probe",
      version: "1.0.0",
      type: "module",
    })
  )
  fs.symlinkSync(
    path.join(repository, "node_modules"),
    path.join(workspace, "node_modules"),
    process.platform === "win32" ? "junction" : "dir"
  )
  fs.writeFileSync(
    path.join(workspace, "entrypoints/background.ts"),
    `import { defineBackground } from "wxt/utils/define-background"
export default defineBackground(() => {
  globalThis.takoPolicyProbe = [__TAKO_E2E_STATE_SEED__, __TAKO_E2E_REDIRECTS__]
})
`
  )
  fs.writeFileSync(
    path.join(workspace, "entrypoints/sidepanel.html"),
    '<!doctype html><html lang="en"><title>Panel probe</title></html>'
  )
})
afterEach(() => fs.rmSync(workspace, { recursive: true, force: true }))

type ProbeResult = {
  manifest: UserManifest
  outputDirectory: string
  probe: boolean[]
}

function buildProbe(browser: "chrome" | "firefox", mode: string): ProbeResult {
  const runner = `import fs from "node:fs"
import path from "node:path"
import { createRequire } from "node:module"
import { pathToFileURL } from "node:url"
const require = createRequire(${JSON.stringify(path.join(repository, "package.json"))})
const { build } = await import(pathToFileURL(require.resolve("wxt")).href)
let outputDirectory
await build({
  root: process.cwd(),
  configFile: ${JSON.stringify(path.join(repository, "wxt.config.ts"))},
  publicDir: ${JSON.stringify(publicDirectory)},
  browser: ${JSON.stringify(browser)},
  manifestVersion: 3,
  mode: ${JSON.stringify(mode)},
  outDir: "dist",
  hooks: { "config:resolved": (wxt) => { outputDirectory = wxt.config.outDir } },
})
const manifest = JSON.parse(fs.readFileSync(path.join(outputDirectory, "manifest.json"), "utf8"))
const background = manifest.background.service_worker ?? manifest.background.scripts[0]
await import(pathToFileURL(path.join(outputDirectory, background)).href)
fs.writeFileSync("result.json", JSON.stringify({
  manifest,
  outputDirectory,
  probe: globalThis.takoPolicyProbe,
}))
`
  const environment: typeof process.env = {
    ...process.env,
    TAKO_E2E_STATE_SEED: "true",
  }
  delete environment.NODE_ENV
  const execution = spawnSync(
    process.execPath,
    ["--input-type=module", "--eval", runner],
    { cwd: workspace, env: environment, encoding: "utf8", timeout: 30_000 }
  )
  if (execution.error) throw execution.error
  expect(execution.status, execution.stderr).toBe(0)
  return JSON.parse(
    fs.readFileSync(path.join(workspace, "result.json"), "utf8")
  )
}

function resolveManifestMessage(
  value: string | undefined,
  catalog: Record<string, { message: string }>
) {
  const key = value?.match(/^__MSG_(.+)__$/)?.[1]
  return key ? catalog[key]?.message : value
}

function expectProductionPolicy({ manifest, probe }: ProbeResult) {
  expect(probe).toEqual([false, false])
  expect(manifest.host_permissions).toEqual(
    siteIntegrationWxtPermissions.requiredOrigins
  )
  expect(manifest.optional_host_permissions).toEqual(
    siteIntegrationWxtPermissions.optionalOrigins
  )
}

describe("WXT build artifacts", () => {
  it("compiles state seeding and fixture redirects into the E2E build", () => {
    const { manifest, probe } = buildProbe("chrome", "e2e-test")
    expect(probe).toEqual([true, true])
    expect(manifest.host_permissions).toEqual([
      ...siteIntegrationWxtPermissions.requiredOrigins,
      ...siteIntegrationWxtPermissions.optionalOrigins,
      "http://127.0.0.1/*",
    ])
    expect(manifest.optional_host_permissions).toEqual([])
  }, 30_000)

  it("ships the shared Chrome and Edge manifest with browser-neutral store metadata", () => {
    const result = buildProbe("chrome", "production")
    expectProductionPolicy(result)
    const { manifest, outputDirectory } = result
    expect(manifest).toMatchObject({
      manifest_version: 3,
      minimum_chrome_version: "150",
      background: { service_worker: expect.any(String) },
      side_panel: { default_path: expect.any(String) },
    })
    expect(manifest).not.toHaveProperty("update_url")
    expect(manifest.host_permissions).not.toContain("https://*/*")
    expect(manifest.host_permissions).not.toContain("<all_urls>")
    expect(manifest.optional_host_permissions).toContain("https://*/*")
    expect(manifest.host_permissions).toContain("https://comic.pixiv.net/*")

    for (const locale of fs.readdirSync(
      path.join(publicDirectory, "_locales")
    )) {
      const catalog = JSON.parse(
        fs.readFileSync(
          path.join(outputDirectory, "_locales", locale, "messages.json"),
          "utf8"
        )
      )
      for (const field of ["name", "description"] as const) {
        const message = resolveManifestMessage(manifest[field], catalog)
        expect(message, `${field} for ${locale}`).toMatch(/\S/)
        expect(message, `${field} for ${locale}`).not.toMatch(/chrome/i)
      }
    }
  }, 30_000)

  it("ships a Firefox sidebar and event page under the supported Gecko baseline", () => {
    const result = buildProbe("firefox", "production")
    expectProductionPolicy(result)
    const { manifest } = result
    expect(manifest).toMatchObject({
      manifest_version: 3,
      browser_specific_settings: { gecko: { strict_min_version: "153.0" } },
      background: { scripts: [expect.any(String)] },
      sidebar_action: { default_panel: expect.any(String) },
    })
    expect(manifest.background).not.toHaveProperty("service_worker")
    expect(manifest).not.toHaveProperty("side_panel")
    expect(manifest.permissions).not.toContain("sidePanel")
    expect(manifest.permissions).not.toContain("offscreen")
  }, 30_000)
})
