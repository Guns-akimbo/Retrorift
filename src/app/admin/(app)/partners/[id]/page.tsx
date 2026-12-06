import type { Metadata } from "next";
import { RequirePermission } from "@/components/admin/admin-shell";
import { PartnerDetail } from "@/components/admin/partners/partner-detail";

type Params = { params: Promise<{ id: string }> };

export const metadata: Metadata = { title: "Delivery partner" };

export default async function PartnerPage({ params }: Params) {
  const { id } = await params;
  return (
    <RequirePermission permission="partners:manage">
      <PartnerDetail id={id} />
    </RequirePermission>
  );
}
