import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PolicyPage } from "@/components/pages/policy-page";
import { WARRANTY } from "@/data/policies";

export const metadata: Metadata = pageMetadata({
  title: "Warranty",
  description:
    "What the Retrorift 90-day warranty covers, what it doesn't, and how to make a claim.",
  path: "/warranty",
});

export default function Page() {
  return <PolicyPage {...WARRANTY} />;
}
