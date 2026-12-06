import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { LegalDocument } from "@/components/pages/legal-document";
import { LEGAL_LAST_UPDATED, TERMS_DOC } from "@/data/legal";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Service",
  description:
    "The terms that apply when you browse and shop with Retrorift, including orders, payments, delivery and returns.",
  path: "/terms-conditions",
});

export default function TermsPage() {
  return (
    <LegalDocument title="Terms of Service" lastUpdated={LEGAL_LAST_UPDATED} blocks={TERMS_DOC} />
  );
}
