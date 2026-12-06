import type { Metadata } from "next";
import { PolicyPage } from "@/components/pages/policy-page";
import { SUSTAINABILITY } from "@/data/policies";

export const metadata: Metadata = { title: "Sustainability | Retrorift" };

export default function Page() {
  return <PolicyPage {...SUSTAINABILITY} />;
}
