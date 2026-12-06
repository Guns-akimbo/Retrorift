import type { Metadata } from "next";
import { OrderTracking } from "@/components/shop/order-tracking";

export const metadata: Metadata = {
  title: "Order tracking",
  robots: { index: false, follow: false },
};

export default async function OrderTrackingPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  return <OrderTracking code={decodeURIComponent(code)} />;
}
