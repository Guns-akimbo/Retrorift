import type { Metadata } from "next";
import { PolicyPage } from "@/components/pages/policy-page";
import { COOKIES } from "@/data/policies";

export const metadata: Metadata = { title: "Cookie Policy | Retrorift" };

export default function Page() {
  return <PolicyPage {...COOKIES} />;
}
