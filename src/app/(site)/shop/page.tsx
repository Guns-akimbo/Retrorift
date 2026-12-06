import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Suspense } from "react";
import { ShopBrowser } from "@/components/shop/shop-browser";
import { ShopFallback } from "@/components/shop/shop-fallback";
import { PRODUCTS } from "@/data/catalog";

export const metadata: Metadata = pageMetadata({
  title: "Shop All Streetwear",
  description:
    "Shop Retrorift streetwear: hoodies, sweatshirts, tees, joggers, jorts and sets for men and women, delivered across Nigeria.",
  path: "/shop",
});

export default function ShopPage() {
  return (
    <Suspense fallback={<ShopFallback products={PRODUCTS} title="All Products" />}>
      <ShopBrowser />
    </Suspense>
  );
}
