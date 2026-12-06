import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PolicyPage } from "@/components/pages/policy-page";
import { COOKIES } from "@/data/policies";

export const metadata: Metadata = pageMetadata({
  title: "Cookie Policy",
  description: "How Retrorift uses cookies on its website and how you can manage them.",
  path: "/cookie-policy",
});

export default function Page() {
  return <PolicyPage {...COOKIES} />;
}
