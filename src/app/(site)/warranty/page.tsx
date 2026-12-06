import type { Metadata } from "next";
import { PolicyPage } from "@/components/pages/policy-page";
import { WARRANTY } from "@/data/policies";

export const metadata: Metadata = { title: "Warranty | Retrorift" };

export default function Page() {
  return <PolicyPage {...WARRANTY} />;
}
