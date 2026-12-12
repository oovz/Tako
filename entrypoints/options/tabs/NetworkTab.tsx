import { useState } from "react"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { NumberStepper } from "../components/primitives/NumberStepper"
import { GlobalPacingControls } from "../components/GlobalPacingControls"
import { resolveRatePolicyField } from "../components/RateLimitingForm-policy"
import { SettingSourceLabel } from "../components/SettingSourceLabel"
import { NetworkPacingPreview } from "../components/NetworkPacingPreview"

import type { ExtensionSettings } from "@/src/domain/settings/types"
import type {
  SiteIntegrationEnablementMap,
  SiteOverridesMap,
} from "@/src/domain/site-integrations/storage-schemas"
import { getDefinitions, isEnabled } from "@/src/site-integrations/catalog"
import { t } from "@/src/runtime/i18n"
import { SettingsGroup } from "../components/primitives/SettingsGroup"
import { SettingsRow } from "../components/primitives/SettingsRow"
import { SettingsSectionHeader } from "../components/primitives/SettingsSectionHeader"
import { RetryLimitWarning } from "../components/RetryLimitWarning"

const GLOBAL_PACING = ":global"

interface NetworkTabProps {
  settings: ExtensionSettings
  overrides?: SiteOverridesMap
  siteIntegrationEnablement?: SiteIntegrationEnablementMap
  onChange: (updates: Partial<ExtensionSettings>) => void
}

export function NetworkTab({
  settings,
  overrides = {},
  siteIntegrationEnablement = {},
  onChange,
}: NetworkTabProps) {
  const sites = getDefinitions()
    .filter((site) => site.shipped)
    .sort((a, b) => a.name.localeCompare(b.name))
  const [selection, setSelection] = useState(
    () =>
      sites.find((site) => isEnabled(site.id, siteIntegrationEnablement))?.id ??
      sites[0]?.id ??
      GLOBAL_PACING
  )
  const site = sites.find((site) => site.id === selection)
  const override = site && overrides[site.id]
  const defaults = site?.policyDefaults
  const { image, chapter } = settings.globalPolicy
  const concurrency = resolveRatePolicyField(
    override?.imagePolicy?.concurrency,
    defaults?.image?.concurrency,
    image.concurrency
  )
  const imageDelay = resolveRatePolicyField(
    override?.imagePolicy?.delayMs,
    defaults?.image?.delayMs,
    image.delayMs
  )
  const chapterDelay = resolveRatePolicyField(
    override?.chapterPolicy?.delayMs,
    defaults?.chapter?.delayMs,
    chapter.delayMs
  )

  const pacingFields = [
    ["options_imageConcurrency", concurrency],
    ["options_imageRequestDelay", imageDelay],
    ["options_chapterDelay", chapterDelay],
  ] as const

  const updateGlobalRetries = (
    updates: Partial<ExtensionSettings["globalRetries"]>
  ) => {
    onChange({ globalRetries: { ...settings.globalRetries, ...updates } })
  }

  const retries = settings.globalRetries
  const retryWarnings = (scope: "image" | "chapter") =>
    sites.flatMap((provider) => {
      const limit = provider.retryWarningThresholds?.[scope]
      return limit !== undefined &&
        retries[scope] > limit &&
        overrides[provider.id]?.retries?.[scope] === undefined &&
        isEnabled(provider.id, siteIntegrationEnablement)
        ? [
            <RetryLimitWarning
              key={provider.id}
              provider={provider.name}
              limit={limit}
            />,
          ]
        : []
    })
  const imageRetryWarnings = retryWarnings("image")
  const chapterRetryWarnings = retryWarnings("chapter")

  return (
    <div className="flex flex-col gap-6">
      <SettingsSectionHeader
        id="options-network-heading"
        title={t("options_network")}
      />

      {/* Group 1: Performance & Pacing */}
      <SettingsGroup title={t("options_performance")}>
        <div className="@container">
          <div className="options-pacing-layout">
            <div className="min-w-0 divide-y divide-border/70">
              <SettingsRow
                title={t("options_pacingFor")}
                htmlFor="pacing-site"
                description={
                  <span id="pacing-site-description">
                    {t(
                      site
                        ? "options_sitePacingHelp"
                        : "options_globalPacingHelp"
                    )}
                  </span>
                }
                control={
                  <Select value={selection} onValueChange={setSelection}>
                    <SelectTrigger
                      id="pacing-site"
                      aria-describedby="pacing-site-description"
                      className="w-48"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {sites.map((site) => (
                          <SelectItem key={site.id} value={site.id}>
                            {site.name}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                      <SelectSeparator />
                      <SelectItem value={GLOBAL_PACING}>
                        {t("options_globalPacing")}
                      </SelectItem>
                    </SelectContent>
                  </Select>
                }
              />
              {site ? (
                pacingFields.map(([key, field]) => (
                  <SettingsRow
                    key={key}
                    title={
                      <SettingSourceLabel
                        id={key}
                        label={t(key)}
                        source={field.source}
                      />
                    }
                    control={
                      <output
                        id={key}
                        aria-describedby={key + "-source"}
                        className="text-sm font-semibold tabular-nums"
                      >
                        {field.value}
                      </output>
                    }
                  />
                ))
              ) : (
                <GlobalPacingControls settings={settings} onChange={onChange} />
              )}
            </div>
            <NetworkPacingPreview
              imageDelay={imageDelay.value}
              concurrency={concurrency.value}
              chapterDelay={chapterDelay.value}
            />
          </div>
        </div>
      </SettingsGroup>

      {/* Group 2: Retry Settings */}
      <SettingsGroup title={t("options_retrySettings")}>
        <SettingsRow
          title={t("options_imageRetries")}
          description={
            imageRetryWarnings.length > 0 && (
              <div id="image-retries-warning">{imageRetryWarnings}</div>
            )
          }
          htmlFor="image-retries"
          control={
            <NumberStepper
              id="image-retries"
              testId="image-retries-input"
              label={t("options_imageRetries")}
              describedBy={
                imageRetryWarnings.length > 0
                  ? "image-retries-warning"
                  : undefined
              }
              min={0}
              max={10}
              value={retries.image}
              onChange={(value) => updateGlobalRetries({ image: value })}
            />
          }
        />

        <SettingsRow
          title={t("options_chapterRetries")}
          description={
            chapterRetryWarnings.length > 0 && (
              <div id="chapter-retries-warning">{chapterRetryWarnings}</div>
            )
          }
          htmlFor="chapter-retries"
          control={
            <NumberStepper
              id="chapter-retries"
              testId="chapter-retries-input"
              label={t("options_chapterRetries")}
              describedBy={
                chapterRetryWarnings.length > 0
                  ? "chapter-retries-warning"
                  : undefined
              }
              min={0}
              max={10}
              value={retries.chapter}
              onChange={(value) => updateGlobalRetries({ chapter: value })}
            />
          }
        />
      </SettingsGroup>
    </div>
  )
}
