import type { Metadata } from "next";
import { RequirePermission } from "@/components/admin/admin-shell";
import { PartnersList } from "@/components/admin/partners/partners-list";

export const metadata: Metadata = { title: "Delivery partners" };

export default function PartnersPage() {
  return (
    <RequirePermission permission="partners:manage">
      <PartnersList />
    </RequirePermission>
  );
}
