import type { Metadata } from "next";
import { PolicyPage } from "@/components/pages/policy-page";
import { ReturnStarter } from "@/components/pages/return-starter";
import { RETURNS } from "@/data/policies";

export const metadata: Metadata = { title: "Returns & Exchanges | Retrorift" };

export default function Page() {
  return (
    <PolicyPage {...RETURNS}>
      <ReturnStarter />
    </PolicyPage>
  );
}
