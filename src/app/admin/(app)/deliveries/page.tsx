import type { Metadata } from "next";
import { RequirePermission } from "@/components/admin/admin-shell";
import { Deliveries } from "@/components/admin/deliveries";

export const metadata: Metadata = { title: "My deliveries" };

export default function DeliveriesPage() {
  return (
    <RequirePermission permission="deliveries:view-own">
      <Deliveries />
    </RequirePermission>
  );
}
