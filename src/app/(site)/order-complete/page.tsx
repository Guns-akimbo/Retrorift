import type { Metadata } from "next";
import { Suspense } from "react";
import { OrderComplete } from "@/components/shop/order-complete";

export const metadata: Metadata = { title: "Order complete | Retrorift", robots: { index: false } };

export default function OrderCompletePage() {
  return (
    <Suspense>
      <OrderComplete />
    </Suspense>
  );
}
