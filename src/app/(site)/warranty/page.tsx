import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PolicyPage } from "@/components/pages/policy-page";
import { ByLocale } from "@/components/ui/by-locale";
import { WARRANTY } from "@/data/policies";
import { WARRANTY_FR } from "@/i18n/content/policies.fr";
import { WARRANTY_ES } from "@/i18n/content/policies.es";

export const metadata: Metadata = pageMetadata({
  title: "Warranty",
  description:
    "What the Retrorift 90-day warranty covers, what it doesn't, and how to make a claim.",
  path: "/warranty",
});

export default function Page() {
  return (
    <ByLocale
      en={<PolicyPage {...WARRANTY} />}
      fr={<PolicyPage {...WARRANTY_FR} locale="fr" />}
      es={<PolicyPage {...WARRANTY_ES} locale="es" />}
    />
  );
}
