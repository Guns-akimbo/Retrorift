import type { Metadata } from "next";
import { OrderTracking } from "@/components/shop/order-tracking";

export const metadata: Metadata = { title: "Order tracking | Retrorift", robots: { index: false } };

export default async function OrderTrackingPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  return <OrderTracking code={decodeURIComponent(code)} />;
}
