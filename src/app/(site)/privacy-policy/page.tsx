import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { LegalDocument } from "@/components/pages/legal-document";
import { LEGAL_LAST_UPDATED, PRIVACY_DOC } from "@/data/legal";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Retrorift collects, uses and protects your personal information when you shop with us.",
  path: "/privacy-policy",
});

export default function PrivacyPage() {
  return (
    <LegalDocument title="Privacy Policy" lastUpdated={LEGAL_LAST_UPDATED} blocks={PRIVACY_DOC} />
  );
}
