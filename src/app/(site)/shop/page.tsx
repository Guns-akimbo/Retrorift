import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopBrowser } from "@/components/shop/shop-browser";

export const metadata: Metadata = { title: "Shop | Retrorift" };

export default function ShopPage() {
  return (
    <Suspense>
      <ShopBrowser />
    </Suspense>
  );
}
