import type { Metadata } from "next";
import { PolicyPage } from "@/components/pages/policy-page";
import { SHIPPING } from "@/data/policies";

export const metadata: Metadata = { title: "Shipping Details | Retrorift" };

export default function Page() {
  return <PolicyPage {...SHIPPING} />;
}
