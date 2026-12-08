import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PolicyPage } from "@/components/pages/policy-page";
import { ByLocale } from "@/components/ui/by-locale";
import { COOKIES } from "@/data/policies";
import { COOKIES_FR } from "@/i18n/content/policies.fr";
import { COOKIES_ES } from "@/i18n/content/policies.es";

export const metadata: Metadata = pageMetadata({
  title: "Cookie Policy",
  description: "How Retrorift uses cookies on its website and how you can manage them.",
  path: "/cookie-policy",
});

export default function Page() {
  return (
    <ByLocale
      en={<PolicyPage {...COOKIES} />}
      fr={<PolicyPage {...COOKIES_FR} locale="fr" />}
      es={<PolicyPage {...COOKIES_ES} locale="es" />}
    />
  );
}
