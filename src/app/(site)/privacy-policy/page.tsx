import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { LegalDocument } from "@/components/pages/legal-document";
import { ByLocale } from "@/components/ui/by-locale";
import { LEGAL_LAST_UPDATED, PRIVACY_DOC } from "@/data/legal";
import { localDate } from "@/i18n/content/dates";
import { PRIVACY_DOC_FR } from "@/i18n/content/legal.fr";
import { PRIVACY_DOC_ES } from "@/i18n/content/legal.es";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Retrorift collects, uses and protects your personal information when you shop with us.",
  path: "/privacy-policy",
});

export default function PrivacyPage() {
  return (
    <ByLocale
      en={
        <LegalDocument
          title="Privacy Policy"
          lastUpdated={LEGAL_LAST_UPDATED}
          blocks={PRIVACY_DOC}
        />
      }
      fr={
        <LegalDocument
          title="Politique de confidentialité"
          lastUpdatedLabel="Dernière mise à jour "
          lastUpdated={localDate(LEGAL_LAST_UPDATED, "fr")}
          blocks={PRIVACY_DOC_FR}
        />
      }
      es={
        <LegalDocument
          title="Política de privacidad"
          lastUpdatedLabel="Última actualización"
          lastUpdated={localDate(LEGAL_LAST_UPDATED, "es")}
          blocks={PRIVACY_DOC_ES}
        />
      }
    />
  );
}
