import { t } from "@/src/runtime/i18n"
import { validateTemplate } from "@/src/shared/template-expander"
import { getDisplayName } from "@/src/site-integrations/catalog"

export function sitePathTemplateError(
  siteIntegrationId: string,
  template: string | undefined
): string | null {
  if (!template || validateTemplate(template).valid) return null
  return t("options_invalidSitePathTemplate", [
    getDisplayName(siteIntegrationId),
  ])
}
