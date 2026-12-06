import type { Metadata } from "next";
import { Suspense } from "react";
import { RequirePermission } from "@/components/admin/admin-shell";
import { OrdersList } from "@/components/admin/orders-list";

export const metadata: Metadata = { title: "Orders" };

export default function AdminOrdersPage() {
  return (
    <RequirePermission permission="orders:view">
      <Suspense>
        <OrdersList />
      </Suspense>
    </RequirePermission>
  );
}
