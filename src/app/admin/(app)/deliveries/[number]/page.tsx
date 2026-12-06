import type { Metadata } from "next";
import { RequirePermission } from "@/components/admin/admin-shell";
import { OrderDetail } from "@/components/admin/order-detail";

type Params = { params: Promise<{ number: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  return { title: `Delivery #${(await params).number}` };
}

export default async function DeliveryPage({ params }: Params) {
  const { number } = await params;
  return (
    <RequirePermission permission="deliveries:view-own">
      <OrderDetail orderNumber={number} mode="partner" />
    </RequirePermission>
  );
}
