import type { Metadata } from "next";
import { PolicyPage } from "@/components/pages/policy-page";
import { PRIVACY } from "@/data/policies";

export const metadata: Metadata = { title: "Privacy Policy | Retrorift" };

export default function Page() {
  return <PolicyPage {...PRIVACY} />;
}
