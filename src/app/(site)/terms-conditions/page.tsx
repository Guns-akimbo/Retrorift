import type { Metadata } from "next";
import { PolicyPage } from "@/components/pages/policy-page";
import { TERMS } from "@/data/policies";

export const metadata: Metadata = { title: "Terms & Conditions | Retrorift" };

export default function Page() {
  return <PolicyPage {...TERMS} />;
}
