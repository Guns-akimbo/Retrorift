import type { Metadata } from "next";
import { LegalDocument } from "@/components/pages/legal-document";
import { LEGAL_LAST_UPDATED, TERMS_DOC } from "@/data/legal";

export const metadata: Metadata = { title: "Terms of Service | Retrorift" };

export default function TermsPage() {
  return (
    <LegalDocument title="Terms of Service" lastUpdated={LEGAL_LAST_UPDATED} blocks={TERMS_DOC} />
  );
}
