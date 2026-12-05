import { afterEach, beforeEach, describe, expect, it } from "vitest"
import fs from "node:fs"
import path from "node:path"
import process from "node:process"
import os from "node:os"
import { execFileSync, spawnSync } from "node:child_process"
import { ESLint } from "eslint"
import { fromJSONSchema } from "zod"

const root = process.cwd()
const integrationsDir = path.join(root, "src/site-integrations")
const schemaPath = path.join(integrationsDir, "definition.schema.json")
const testIntegrationId = "scaffold-test-site"
const scaffold = path.join(root, "scripts/new-site-integration.mjs")
let workspace: string
let testIntegrationDir: string
let testFixturesDir: string

beforeEach(() => {
  workspace = fs.realpathSync(
    fs.mkdtempSync(path.join(os.tmpdir(), "tako-scaffold-"))
  )
  testIntegrationDir = path.join(
    workspace,
    "src/site-integrations/scaffold-test-output"
  )
  testFixturesDir = path.join(workspace, "fixtures")
})

afterEach(() => fs.rmSync(workspace, { recursive: true, force: true }))

function runScaffold(args: string[]) {
  return execFileSync(process.execPath, [scaffold, ...args], {
    encoding: "utf8",
    cwd: workspace,
    stdio: "pipe",
  })
}

function scaffoldTestIntegration(...args: string[]) {
  return runScaffold([
    testIntegrationId,
    "--out-dir",
    testIntegrationDir,
    "--fixtures-dir",
    testFixturesDir,
    ...args,
  ])
}

describe("new-site-integration script", () => {
  it(
    "scaffolds a valid site integration that passes schema and lint checks in isolation",
    { timeout: 60_000 },
    async () => {
      const output = scaffoldTestIntegration(
        "--name",
        "Scaffold Test Site",
        "--contributor",
        "Tester"
      )

      expect(output).toContain("Successfully created site integration scaffold")

      // Check all expected files exist
      expect(
        fs.existsSync(path.join(testIntegrationDir, "definition.json"))
      ).toBe(true)
      expect(
        fs.existsSync(path.join(testIntegrationDir, "background-runtime.ts"))
      ).toBe(true)
      expect(
        fs.existsSync(path.join(testIntegrationDir, "offscreen-runtime.ts"))
      ).toBe(true)
      expect(
        fs.existsSync(path.join(testIntegrationDir, "contracts/index.ts"))
      ).toBe(true)
      expect(fs.existsSync(path.join(testFixturesDir, "contract.json"))).toBe(
        true
      )

      // Validate definition.json against schema
      const schemaDoc = JSON.parse(fs.readFileSync(schemaPath, "utf8"))
      const definitionSchema = fromJSONSchema(schemaDoc)
      const definition = JSON.parse(
        fs.readFileSync(
          path.join(testIntegrationDir, "definition.json"),
          "utf8"
        )
      )

      expect(() => definitionSchema.parse(definition)).not.toThrow()
      expect(definition.id).toBe(testIntegrationId)
      expect(definition.name).toBe("Scaffold Test Site")
      expect(definition.englishName).toBe("Scaffold Test Site")
      expect(definition.contributors).toEqual(["Tester"])
      expect(definition.shipped).toBe(false)
      expect(definition.enabledByDefault).toBe(false)
      expect(definition.imageTransform).toEqual({
        kind: "none",
        estimatedCostMs: 0,
      })
      expect(definition.resolution).toBeUndefined()
      const fixture = JSON.parse(
        fs.readFileSync(path.join(testFixturesDir, "contract.json"), "utf8")
      )
      expect(fixture).toMatchObject({
        schemaVersion: 1,
        providerId: testIntegrationId,
        data: {},
      })

      const lintProject = path.join(workspace, "tsconfig.json")
      fs.writeFileSync(
        lintProject,
        JSON.stringify({
          extends: path.join(root, "tsconfig.json"),
          include: ["src/**/*.ts"],
        })
      )
      const eslint = new ESLint({
        cwd: workspace,
        overrideConfigFile: path.join(root, "eslint.config.mjs"),
        overrideConfig: {
          languageOptions: {
            parserOptions: {
              project: [lintProject],
              tsconfigRootDir: workspace,
            },
          },
        },
      })
      const results = await eslint.lintFiles("src/**/*.ts")
      expect(results).toHaveLength(3)
      expect(results.flatMap(({ messages }) => messages)).toEqual([])
    }
  )

  it("places default source and fixture outputs in their separate workspace roots", () => {
    const workspace = fs.mkdtempSync(
      path.join(os.tmpdir(), "tako-scaffold-defaults-")
    )
    try {
      execFileSync(
        process.execPath,
        [
          path.join(root, "scripts/new-site-integration.mjs"),
          testIntegrationId,
        ],
        {
          encoding: "utf8",
          cwd: workspace,
          stdio: "pipe",
        }
      )
      const source = path.join(
        workspace,
        "src/site-integrations",
        testIntegrationId
      )
      const fixture = JSON.parse(
        fs.readFileSync(
          path.join(
            workspace,
            "tests/fixtures/site-integrations",
            testIntegrationId,
            "contract.json"
          ),
          "utf8"
        )
      )
      expect(fs.existsSync(path.join(source, "background-runtime.ts"))).toBe(
        true
      )
      expect(fs.existsSync(path.join(source, "offscreen-runtime.ts"))).toBe(
        true
      )
      expect(fixture).toMatchObject({
        schemaVersion: 1,
        providerId: testIntegrationId,
        data: {},
      })
    } finally {
      fs.rmSync(workspace, { recursive: true, force: true })
    }
  })

  it("rejects invalid site integration IDs", () => {
    expect(() => runScaffold(["Invalid_ID"])).toThrow()
  })

  it("keeps native and English site names in the generated definition", () => {
    scaffoldTestIntegration(
      "--name",
      "漫画サイト",
      "--english-name",
      "Example Manga"
    )

    const definition = JSON.parse(
      fs.readFileSync(path.join(testIntegrationDir, "definition.json"), "utf8")
    )
    const definitionSchema = fromJSONSchema(
      JSON.parse(fs.readFileSync(schemaPath, "utf8"))
    )

    expect(definitionSchema.parse(definition)).toMatchObject({
      name: "漫画サイト",
      englishName: "Example Manga",
    })
    delete definition.englishName
    expect(() => definitionSchema.parse(definition)).toThrow()
  })

  it("rejects duplicate site integration creation", () => {
    scaffoldTestIntegration()
    expect(() => scaffoldTestIntegration()).toThrow()
  })

  it("keeps the source directory absent when the fixture destination already exists", () => {
    fs.mkdirSync(testFixturesDir, { recursive: true })
    fs.writeFileSync(path.join(testFixturesDir, "existing.json"), "retained")

    expect(() => scaffoldTestIntegration()).toThrow()

    expect(fs.existsSync(testIntegrationDir)).toBe(false)
    expect(
      fs.readFileSync(path.join(testFixturesDir, "existing.json"), "utf8")
    ).toBe("retained")
  })

  it("rejects an invalid fixture ancestor before writing and allows retry after correction", () => {
    const workspace = fs.mkdtempSync(
      path.join(os.tmpdir(), "tako-scaffold-parent-")
    )
    const source = path.join(workspace, "source")
    const blocker = path.join(workspace, "blocked")
    const fixture = path.join(blocker, "fixtures")
    const run = () =>
      spawnSync(
        process.execPath,
        [
          path.join(root, "scripts/new-site-integration.mjs"),
          testIntegrationId,
          "--contributor",
          "Tester",
          "--out-dir",
          source,
          "--fixtures-dir",
          fixture,
        ],
        { encoding: "utf8", cwd: workspace }
      )
    try {
      fs.writeFileSync(blocker, "existing file")
      const rejected = run()
      expect(rejected.status).toBe(1)
      expect(fs.existsSync(source)).toBe(false)
      expect(fs.readFileSync(blocker, "utf8")).toBe("existing file")

      fs.rmSync(blocker)
      fs.mkdirSync(blocker)
      const retried = run()
      expect(retried.status, retried.stderr).toBe(0)
      expect(fs.existsSync(path.join(source, "background-runtime.ts"))).toBe(
        true
      )
      expect(
        JSON.parse(fs.readFileSync(path.join(fixture, "contract.json"), "utf8"))
      ).toMatchObject({ providerId: testIntegrationId, data: {} })
    } finally {
      fs.rmSync(workspace, { recursive: true, force: true })
    }
  })

  it.each(["same", "fixtures-in-source", "source-in-fixtures"])(
    "rejects symlink aliases with %s output ownership before creating files",
    (relation) => {
      const workspace = fs.mkdtempSync(
        path.join(os.tmpdir(), "tako-scaffold-alias-")
      )
      const actual = path.join(workspace, "actual")
      const alias = path.join(workspace, "alias")
      fs.mkdirSync(actual)
      try {
        fs.symlinkSync(
          actual,
          alias,
          process.platform === "win32" ? "junction" : "dir"
        )
        const source = path.join(
          actual,
          "new",
          ...(relation === "source-in-fixtures" ? ["source"] : [])
        )
        const fixture = path.join(
          alias,
          "new",
          ...(relation === "fixtures-in-source" ? ["fixtures"] : [])
        )
        const result = spawnSync(
          process.execPath,
          [
            path.join(root, "scripts/new-site-integration.mjs"),
            testIntegrationId,
            "--contributor",
            "Tester",
            "--out-dir",
            source,
            "--fixtures-dir",
            fixture,
          ],
          { encoding: "utf8", cwd: workspace }
        )
        expect(result.status).toBe(1)
        expect(fs.readdirSync(actual)).toEqual([])
      } finally {
        fs.rmSync(workspace, { recursive: true, force: true })
      }
    }
  )

  for (const relation of ["same", "fixtures-in-source", "source-in-fixtures"]) {
    it(`rejects ${relation} case aliases before writing and preserves existing parent contents`, ({
      skip,
    }) => {
      const workspace = fs.mkdtempSync(
        path.join(os.tmpdir(), "tako-scaffold-case-")
      )
      const parent = path.join(workspace, "existing")
      fs.mkdirSync(parent)
      fs.writeFileSync(path.join(parent, "retained.txt"), "user file")
      try {
        const probe = path.join(parent, "case-probe")
        fs.mkdirSync(probe)
        const aliases = fs.existsSync(path.join(parent, "CASE-PROBE"))
        fs.rmdirSync(probe)
        if (!aliases)
          skip(
            "The temporary filesystem treats differently cased directory names as distinct."
          )

        const source = path.join(
          parent,
          "Source",
          ...(relation === "source-in-fixtures" ? ["source"] : [])
        )
        const fixture = path.join(
          parent,
          "source",
          ...(relation === "fixtures-in-source" ? ["fixtures"] : [])
        )
        const result = spawnSync(
          process.execPath,
          [
            path.join(root, "scripts/new-site-integration.mjs"),
            testIntegrationId,
            "--contributor",
            "Tester",
            "--out-dir",
            source,
            "--fixtures-dir",
            fixture,
          ],
          { encoding: "utf8", cwd: workspace }
        )
        expect(result.status).toBe(1)
        expect(fs.readdirSync(parent)).toEqual(["retained.txt"])
        expect(fs.readFileSync(path.join(parent, "retained.txt"), "utf8")).toBe(
          "user file"
        )
      } finally {
        fs.rmSync(workspace, { recursive: true, force: true })
      }
    })
  }

  it("rejects unknown options", () => {
    expect(() => runScaffold([testIntegrationId, "--unknown-option"])).toThrow()
  })

  it("rejects missing option values", () => {
    expect(() => runScaffold([testIntegrationId, "--name"])).toThrow()
  })
})
