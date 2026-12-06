"use client";

import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  CATEGORIES,
  COLLECTIONS,
  PRODUCTS,
  PRODUCT_TYPES,
  SIZES,
  SORTS,
  getCollection,
  sortProducts,
  type SortId,
} from "@/data/catalog";
import { ProductCard } from "@/components/shop/product-card";
import { FilterPopover } from "@/components/shop/filter-popover";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 12;
const list = (value: string | null) => (value ? value.split(",").filter(Boolean) : []);
const SIZE_OPTIONS = SIZES.map((size) => ({ id: size, label: size }));

export function ShopBrowser() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const categories = list(params.get("category"));
  const types = list(params.get("type"));
  const sizes = list(params.get("size"));
  const collection = params.get("collection");
  const sort = (
    SORTS.some((s) => s.id === params.get("sort")) ? params.get("sort") : "best-selling"
  ) as SortId;
  const page = Math.max(1, Number(params.get("page")) || 1);

  const update = (changes: Record<string, string | null>) => {
    const next = new URLSearchParams(params.toString());
    Object.entries(changes).forEach(([key, value]) =>
      value ? next.set(key, value) : next.delete(key),
    );
    if (!("page" in changes)) next.delete("page");
    const query = next.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };
  const toggle = (key: string, current: string[], value: string) =>
    update({
      [key]:
        (current.includes(value) ? current.filter((v) => v !== value) : [...current, value]).join(
          ",",
        ) || null,
    });
  const clearAll = () => router.replace(pathname, { scroll: false });

  const results = useMemo(() => {
    const filtered = PRODUCTS.filter(
      (product) =>
        (!categories.length || categories.includes(product.category)) &&
        (!types.length || types.includes(product.type)) &&
        (!sizes.length || sizes.some((size) => product.inStock.includes(size as never))) &&
        (!collection || product.collection === collection),
    );
    return sortProducts(filtered, sort);
  }, [categories, types, sizes, collection, sort]);

  const pageCount = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const visible = results.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const title =
    getCollection(collection ?? "")?.label ??
    (categories.length === 1 ? CATEGORIES.find((c) => c.id === categories[0])?.label : null) ??
    "All Products";

  // Removable chips for everything except category (already visible as pills)
  const chips = [
    ...types.map((id) => ({
      key: `type-${id}`,
      label: PRODUCT_TYPES.find((t) => t.id === id)?.label ?? id,
      remove: () => toggle("type", types, id),
    })),
    ...sizes.map((id) => ({
      key: `size-${id}`,
      label: `Size ${id}`,
      remove: () => toggle("size", sizes, id),
    })),
    ...(collection
      ? [
          {
            key: "collection",
            label: getCollection(collection)?.label ?? collection,
            remove: () => update({ collection: null }),
          },
        ]
      : []),
  ];
  const anyFilter = chips.length > 0 || categories.length > 0;

  const pill = (on: boolean) =>
    cn(
      "h-10 shrink-0 rounded-full px-5 text-sm whitespace-nowrap transition-colors",
      on ? "bg-[#121214] text-white" : "bg-[#f2f0f6] text-[#121214] hover:bg-[#e5dcfd]",
    );

  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-6 pb-20 md:px-[60px] md:pt-8 md:pb-24">
      <div className="flex items-baseline gap-3">
        <h1 className="font-display text-[clamp(1.75rem,2.6vw,2.25rem)] font-bold text-[#3f2b85]">
          {title}
        </h1>
        <p className="text-muted text-sm" aria-live="polite">
          {results.length} {results.length === 1 ? "product" : "products"}
        </p>
      </div>

      {/* Filter bar: sticks under the header while browsing */}
      <div className="sticky top-16 z-20 -mx-4 mt-4 border-b border-[#ececef] bg-white/95 px-4 py-3 backdrop-blur md:top-[77px] md:-mx-[60px] md:px-[60px]">
        <div className="flex flex-wrap items-center gap-2">
          {/* Only the category pills scroll sideways on phones; menus stay outside so they aren't clipped */}
          <div className="-my-1 flex max-w-full [scrollbar-width:none] items-center gap-2 overflow-x-auto py-1">
            <button
              type="button"
              aria-pressed={categories.length === 0}
              onClick={() => update({ category: null })}
              className={pill(categories.length === 0)}
            >
              All
            </button>
            {CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                aria-pressed={categories.includes(category.id)}
                onClick={() => toggle("category", categories, category.id)}
                className={pill(categories.includes(category.id))}
              >
                {category.label}
              </button>
            ))}
          </div>
          <span aria-hidden className="mx-1 hidden h-6 w-px shrink-0 bg-[#d9dae0] sm:block" />
          <div className="flex flex-1 items-center gap-2">
            <FilterPopover
              label="Product"
              options={PRODUCT_TYPES}
              selected={types}
              onToggle={(id) => toggle("type", types, id)}
            />
            <FilterPopover
              label="Size"
              options={SIZE_OPTIONS}
              selected={sizes}
              onToggle={(id) => toggle("size", sizes, id)}
            />
            <FilterPopover
              label="Collection"
              options={COLLECTIONS}
              selected={collection ? [collection] : []}
              onToggle={(id) => update({ collection: collection === id ? null : id })}
              multiple={false}
            />
          </div>
          <FilterPopover
            label="Sort"
            options={SORTS}
            selected={[sort]}
            valueLabel={SORTS.find((s) => s.id === sort)?.label}
            onToggle={(id) => update({ sort: id === "best-selling" ? null : id })}
            multiple={false}
            align="right"
          />
        </div>

        <AnimatePresence initial={false}>
          {anyFilter && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="flex flex-wrap items-center gap-2 pt-3">
                {chips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={chip.remove}
                    aria-label={`Remove filter: ${chip.label}`}
                    className="bg-lilac flex h-8 items-center gap-1.5 rounded-full pr-2.5 pl-3.5 text-xs text-[#2c1a6b] transition-colors hover:bg-[#d9cbfb]"
                  >
                    {chip.label}
                    <X className="size-3.5" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={clearAll}
                  className="text-brand ml-1 text-xs font-medium underline underline-offset-4"
                >
                  Clear all
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {visible.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-24 text-center">
          <p className="text-lg">No products match those filters.</p>
          <button
            type="button"
            onClick={clearAll}
            className="text-brand font-medium underline underline-offset-4"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <motion.div
          key={`${currentPage}-${params.toString()}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="mt-6 grid grid-cols-2 gap-x-2 gap-y-10 sm:grid-cols-3 md:gap-x-3 lg:grid-cols-4"
        >
          {visible.map((product) => (
            <ProductCard
              key={product.slug}
              product={product}
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            />
          ))}
        </motion.div>
      )}

      {pageCount > 1 && (
        <nav aria-label="Pagination" className="mt-16 flex items-center justify-center gap-2">
          <button
            type="button"
            aria-label="Previous page"
            disabled={currentPage === 1}
            onClick={() => update({ page: String(currentPage - 1) })}
            className="grid size-10 place-items-center rounded-full border border-[#d9dae0] disabled:opacity-40"
          >
            <ChevronLeft className="size-4" />
          </button>
          {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              aria-current={n === currentPage ? "page" : undefined}
              onClick={() => update({ page: n === 1 ? null : String(n) })}
              className={cn(
                "grid size-10 place-items-center rounded-full text-sm",
                n === currentPage ? "bg-[#121214] text-white" : "hover:bg-[#f2f0f6]",
              )}
            >
              {n}
            </button>
          ))}
          <button
            type="button"
            aria-label="Next page"
            disabled={currentPage === pageCount}
            onClick={() => update({ page: String(currentPage + 1) })}
            className="grid size-10 place-items-center rounded-full border border-[#d9dae0] disabled:opacity-40"
          >
            <ChevronRight className="size-4" />
          </button>
        </nav>
      )}
    </div>
  );
}
