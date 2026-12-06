import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { LegalDocument } from "@/components/pages/legal-document";
import { ReturnStarter } from "@/components/pages/return-starter";
import { LEGAL_LAST_UPDATED, RETURNS_DOC } from "@/data/legal";

export const metadata: Metadata = pageMetadata({
  title: "Returns & Exchanges",
  description:
    "How to return or exchange a Retrorift order within 7 days of delivery, and how refunds work.",
  path: "/returns-exchanges",
});

export default function ReturnsPage() {
  return (
    <LegalDocument
      title="Returns & Exchanges"
      lastUpdated={LEGAL_LAST_UPDATED}
      blocks={RETURNS_DOC}
      slots={{
        faq: (
          <p className="pt-8 font-semibold">
            For more information, please visit our{" "}
            <Link href="/faq" className="text-brand underline underline-offset-4">
              FAQ page
            </Link>
            .
          </p>
        ),
        "make-return": (
          <div className="bg-lilac my-12 flex flex-col items-center rounded-sm px-6 py-14 text-center md:py-[72px]">
            <h2 className="font-display text-lg font-bold uppercase md:text-xl">
              Make your return
            </h2>
            <p className="mt-2 text-sm md:text-base">
              Have your order number and email address ready to initiate your return.
            </p>
            <ReturnStarter
              label="Make a Return"
              className="mt-6 h-[42px] w-full max-w-[380px] rounded-lg"
            />
          </div>
        ),
      }}
    />
  );
}
