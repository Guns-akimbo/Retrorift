import type { Metadata } from "next";
import { RequirePermission } from "@/components/admin/admin-shell";
import { ComingNext } from "@/components/admin/coming-next";

export const metadata: Metadata = { title: "Delivery partners" };

export default function Page() {
  return (
    <RequirePermission permission="partners:manage">
      <ComingNext
        title="Delivery partners"
        items={[
          "Partner list with coverage and live deliveries",
          "Invite a partner",
          "Approve or decline account closure requests",
        ]}
      />
    </RequirePermission>
  );
}
