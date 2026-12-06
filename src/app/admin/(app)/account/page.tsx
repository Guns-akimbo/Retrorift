import type { Metadata } from "next";
import { RequirePermission } from "@/components/admin/admin-shell";
import { PartnerAccount } from "@/components/admin/partners/partner-account";

export const metadata: Metadata = { title: "Settings" };

export default function AccountPage() {
  return (
    <RequirePermission permission="settings:partner">
      <PartnerAccount />
    </RequirePermission>
  );
}
