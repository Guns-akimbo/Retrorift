"use client";

import Link from "next/link";
import type { Product } from "@/data/catalog";
import { ProductCard } from "@/components/shop/product-card";
import { Reveal } from "@/components/ui/reveal";

export function ProductRow({
  title,
  products,
  viewAllHref,
}: {
  title: string;
  products: Product[];
  viewAllHref?: string;
}) {
  return (
    <section aria-label={title}>
      <Reveal className="flex items-end justify-between gap-4">
        <h2 className="font-display text-[clamp(1.75rem,2.8vw,2.5rem)] font-bold">{title}</h2>
        {viewAllHref && (
          <Link
            href={viewAllHref}
            className="hover:text-brand shrink-0 text-sm font-medium underline underline-offset-4"
          >
            View all
          </Link>
        )}
      </Reveal>
      <Reveal delay={0.1}>
        {/* Swipeable row on phones, four columns on desktop */}
        <div className="-mx-4 mt-6 flex snap-x snap-mandatory scroll-px-4 [scrollbar-width:none] gap-2 overflow-x-auto px-4 pb-2 md:mx-0 md:mt-9 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
          {products.map((product) => (
            <ProductCard
              key={product.slug}
              product={product}
              className="w-[68vw] shrink-0 snap-start sm:w-[42vw] md:w-auto"
              sizes="(min-width: 768px) 25vw, 68vw"
            />
          ))}
        </div>
      </Reveal>
    </section>
  );
}
