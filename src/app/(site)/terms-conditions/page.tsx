import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { LegalDocument } from "@/components/pages/legal-document";
import { ByLocale } from "@/components/ui/by-locale";
import { LEGAL_LAST_UPDATED, TERMS_DOC } from "@/data/legal";
import { localDate } from "@/i18n/content/dates";
import { TERMS_DOC_FR } from "@/i18n/content/legal.fr";
import { TERMS_DOC_ES } from "@/i18n/content/legal.es";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Service",
  description:
    "The terms that apply when you browse and shop with Retrorift, including orders, payments, delivery and returns.",
  path: "/terms-conditions",
});

export default function TermsPage() {
  return (
    <ByLocale
      en={
        <LegalDocument
          title="Terms of Service"
          lastUpdated={LEGAL_LAST_UPDATED}
          blocks={TERMS_DOC}
        />
      }
      fr={
        <LegalDocument
          title="Conditions générales"
          lastUpdatedLabel="Dernière mise à jour "
          lastUpdated={localDate(LEGAL_LAST_UPDATED, "fr")}
          blocks={TERMS_DOC_FR}
        />
      }
      es={
        <LegalDocument
          title="Términos y condiciones"
          lastUpdatedLabel="Última actualización"
          lastUpdated={localDate(LEGAL_LAST_UPDATED, "es")}
          blocks={TERMS_DOC_ES}
        />
      }
    />
  );
}
