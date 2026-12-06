import type { Metadata } from "next";
import { LegalDocument } from "@/components/pages/legal-document";
import { LEGAL_LAST_UPDATED, PRIVACY_DOC } from "@/data/legal";

export const metadata: Metadata = { title: "Privacy Policy | Retrorift" };

export default function PrivacyPage() {
  return (
    <LegalDocument title="Privacy Policy" lastUpdated={LEGAL_LAST_UPDATED} blocks={PRIVACY_DOC} />
  );
}
