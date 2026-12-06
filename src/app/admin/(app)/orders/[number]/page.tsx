import type { Metadata } from "next";
import { RequirePermission } from "@/components/admin/admin-shell";
import { OrderDetail } from "@/components/admin/order-detail";

type Params = { params: Promise<{ number: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  return { title: `Order #${(await params).number}` };
}

export default async function AdminOrderPage({ params }: Params) {
  const { number } = await params;
  return (
    <RequirePermission permission="orders:view">
      <OrderDetail orderNumber={number} mode="admin" />
    </RequirePermission>
  );
}
