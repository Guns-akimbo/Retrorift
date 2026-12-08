"use client";

import { T } from "@/components/ui/t";
import type { MessageKey } from "@/i18n/messages/en";

import Link from "next/link";
import type { Product } from "@/data/catalog";
import { ProductCard } from "@/components/shop/product-card";
import { Reveal } from "@/components/ui/reveal";

// Row titles passed by pages, translated when known
const ROW_TITLES: Record<string, MessageKey> = {
  "New drops": "home.newDrops",
  "December Collection": "home.december",
  "You may also like": "home.alsoLike",
  "You May Also Like": "home.alsoLike",
  "End of the year Collection": "collection.end-of-year",
  "Cozy Collection": "collection.cozy",
};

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
        <h2 className="font-display text-[clamp(1.75rem,2.8vw,2.5rem)] font-bold">
          {ROW_TITLES[title] ? <T k={ROW_TITLES[title]} /> : title}
        </h2>
        {viewAllHref && (
          <Link
            href={viewAllHref}
            className="hover:text-brand shrink-0 text-sm font-medium underline underline-offset-4"
          >
            <T k="home.viewAll" />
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
