"use client";

import { useT } from "@/i18n/use-t";

import { useMemo, useState } from "react";
import { CATEGORIES, PRODUCT_TYPES } from "@/data/catalog";
import { WHOLESALE_PRODUCTS } from "@/data/wholesale";
import { FilterPopover } from "@/components/shop/filter-popover";
import { WholesaleCard } from "@/components/wholesale/wholesale-card";
import { cn } from "@/lib/utils";

const SORTS = [
  { id: "featured", label: "Featured" },
  { id: "moq-asc", label: "Lowest MOQ" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
] as const;

export function WholesaleBrowser() {
  const [category, setCategory] = useState<string | null>(null);
  const [types, setTypes] = useState<string[]>([]);
  const [sort, setSort] = useState<(typeof SORTS)[number]["id"]>("featured");
  const { t } = useT();
  const typeOptions = PRODUCT_TYPES.map((o) => ({ id: o.id, label: t(`type.${o.id}`) }));
  const sortOptions = SORTS.map((o) => ({ id: o.id, label: t(`wsort.${o.id}`) }));

  const results = useMemo(() => {
    const list = WHOLESALE_PRODUCTS.filter(
      (p) =>
        // Unisex pieces count for Men and Women too
        (!category ||
          p.category === category ||
          (p.category === "unisex" && category !== "unisex")) &&
        (!types.length || types.includes(p.type)),
    );
    if (sort === "moq-asc") return [...list].sort((a, b) => a.moq - b.moq);
    if (sort === "price-asc") return [...list].sort((a, b) => a.pricePerPiece - b.pricePerPiece);
    if (sort === "price-desc") return [...list].sort((a, b) => b.pricePerPiece - a.pricePerPiece);
    return list;
  }, [category, types, sort]);

  const pill = (on: boolean) =>
    cn(
      "h-10 shrink-0 rounded-full px-3 text-sm whitespace-nowrap transition-colors sm:px-5",
      on ? "bg-[#16121f] text-white" : "bg-[#f4f0fb] hover:bg-[#e5dcfd]",
    );

  const productFilter = (
    <FilterPopover
      label={t("shop.product")}
      align="end-phone"
      options={typeOptions}
      selected={types}
      onToggle={(id) =>
        setTypes((ts) => (ts.includes(id) ? ts.filter((x) => x !== id) : [...ts, id]))
      }
    />
  );
  const sortProps = {
    label: t("shop.sort"),
    options: sortOptions,
    selected: [sort],
    valueLabel: t(`wsort.${sort}`),
    onToggle: (id: string) => setSort(id as typeof sort),
    multiple: false,
  };

  return (
    <section id="products" aria-label={t("ws.products")} className="scroll-mt-24">
      <div className="flex items-baseline gap-3">
        <h2 className="font-display text-[clamp(1.5rem,2.6vw,2.25rem)] font-bold text-[#3f2b85]">
          {t("nav.allProducts")}
        </h2>
        <p className="text-muted text-sm">
          {t(results.length === 1 ? "shop.productOne" : "shop.products", { count: results.length })}
        </p>
      </div>

      <div className="sticky top-16 z-20 -mx-4 mt-3 flex items-center gap-1.5 border-b border-[#ede9f3] bg-white/95 px-4 py-3 backdrop-blur sm:gap-2 md:top-[77px] md:-mx-[60px] md:px-[60px]">
        <div className="-my-1 flex min-w-0 [scrollbar-width:none] items-center gap-1.5 overflow-x-auto py-1 sm:gap-2">
          <button
            type="button"
            onClick={() => setCategory(null)}
            className={pill(category === null)}
          >
            {t("shop.all")}
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={category === c.id}
              onClick={() => setCategory(category === c.id ? null : c.id)}
              // Phones: Unisex gives its place to Product (unisex pieces show under Men and Women)
              className={cn(pill(category === c.id), c.id === "unisex" && "hidden sm:block")}
            >
              {t(`category.${c.id}`)}
            </button>
          ))}
        </div>
        {/* Outside the scrolling row, which would clip its menu */}
        {productFilter}
        <div className="ml-auto sm:hidden">
          <FilterPopover {...sortProps} compact />
        </div>
        <div className="ml-auto hidden sm:block">
          <FilterPopover {...sortProps} align="right" />
        </div>
      </div>

      {results.length === 0 ? (
        <p className="py-20 text-center text-lg">{t("ws.noMatch")}</p>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
          {results.map((product) => (
            <WholesaleCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
