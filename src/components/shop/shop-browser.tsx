"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, ChevronLeft, ChevronRight, SlidersHorizontal, X } from "lucide-react";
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
import { cn } from "@/lib/utils";

const PAGE_SIZE = 9;
const list = (value: string | null) => (value ? value.split(",").filter(Boolean) : []);

function Checkbox({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-[15px]">
      <input type="checkbox" checked={checked} onChange={onChange} className="peer sr-only" />
      <span className="peer-focus-visible:ring-brand/40 grid size-[18px] place-items-center border border-[#9a9cab] peer-checked:border-[#121214] peer-checked:bg-[#121214] peer-focus-visible:ring-4">
        {checked && <Check className="size-3 text-white" strokeWidth={3} />}
      </span>
      {label}
    </label>
  );
}

export function ShopBrowser() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [filtersOpen, setFiltersOpen] = useState(false);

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
  const activeCount = categories.length + types.length + sizes.length + (collection ? 1 : 0);

  const title =
    getCollection(collection ?? "")?.label ??
    (categories.length === 1 ? CATEGORIES.find((c) => c.id === categories[0])?.label : null) ??
    "All Products";

  const filters = (
    <div className="space-y-7">
      <fieldset>
        <legend className="mb-3 text-lg">Category</legend>
        <div className="space-y-2.5">
          {CATEGORIES.map((category) => (
            <Checkbox
              key={category.id}
              label={category.label}
              checked={categories.includes(category.id)}
              onChange={() => toggle("category", categories, category.id)}
            />
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-3 text-lg">Product</legend>
        <div className="space-y-2.5">
          {PRODUCT_TYPES.map((type) => (
            <Checkbox
              key={type.id}
              label={type.label}
              checked={types.includes(type.id)}
              onChange={() => toggle("type", types, type.id)}
            />
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-3 text-lg">Collection</legend>
        <div className="space-y-2.5">
          {COLLECTIONS.map((item) => (
            <Checkbox
              key={item.id}
              label={item.label}
              checked={collection === item.id}
              onChange={() => update({ collection: collection === item.id ? null : item.id })}
            />
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-3 text-lg">Size</legend>
        <div className="flex flex-wrap gap-3">
          {SIZES.map((size) => {
            const on = sizes.includes(size);
            return (
              <button
                key={size}
                type="button"
                aria-pressed={on}
                onClick={() => toggle("size", sizes, size)}
                className={cn(
                  "grid h-9 min-w-9 place-items-center border px-1.5 text-sm transition-colors",
                  on
                    ? "border-[#121214] bg-[#121214] text-white"
                    : "border-[#121214] hover:bg-[#f2f0f6]",
                )}
              >
                {size}
              </button>
            );
          })}
        </div>
      </fieldset>
      {activeCount > 0 && (
        <button
          type="button"
          onClick={() => router.replace(pathname, { scroll: false })}
          className="text-brand text-sm font-medium underline underline-offset-4"
        >
          Clear all filters
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto grid max-w-[1440px] gap-8 px-4 pt-8 pb-20 md:px-[60px] md:pt-[37px] lg:grid-cols-[250px_1fr] lg:gap-[60px]">
      <aside className="hidden lg:block lg:pt-[96px]">{filters}</aside>

      <section aria-label={title}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-[clamp(1.75rem,2.6vw,2.25rem)] font-bold text-[#3f2b85]">
              {title}
            </h1>
            <p className="text-muted mt-1 text-sm" aria-live="polite">
              {results.length} {results.length === 1 ? "product" : "products"}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setFiltersOpen(true)}
              className="flex h-[34px] items-center gap-2 border border-[#121214] px-3 text-sm lg:hidden"
            >
              <SlidersHorizontal className="size-4" />
              Filters{activeCount > 0 && ` (${activeCount})`}
            </button>
            <label className="relative flex h-[34px] items-center border border-[#121214] text-sm">
              <span className="text-muted pl-2">Sort by:</span>
              <select
                value={sort}
                onChange={(event) =>
                  update({
                    sort: event.target.value === "best-selling" ? null : event.target.value,
                  })
                }
                className="h-full appearance-none bg-transparent pr-8 pl-1 focus:outline-none"
              >
                {SORTS.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-2 size-4" />
            </label>
          </div>
        </div>

        {visible.length === 0 ? (
          <div className="mt-16 flex flex-col items-center gap-3 py-16 text-center">
            <p className="text-lg">No products match those filters.</p>
            <button
              type="button"
              onClick={() => router.replace(pathname, { scroll: false })}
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
            className="mt-6 grid grid-cols-2 gap-x-2 gap-y-10 sm:grid-cols-3 md:gap-y-16"
          >
            {visible.map((product) => (
              <ProductCard
                key={product.slug}
                product={product}
                sizes="(min-width: 1024px) 22vw, (min-width: 640px) 33vw, 50vw"
              />
            ))}
          </motion.div>
        )}

        {pageCount > 1 && (
          <nav aria-label="Pagination" className="mt-16 flex items-center justify-center gap-3">
            <button
              type="button"
              aria-label="Previous page"
              disabled={currentPage === 1}
              onClick={() => update({ page: String(currentPage - 1) })}
              className="grid size-9 place-items-center border border-[#c9cbd4] disabled:opacity-40"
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
                  "grid size-9 place-items-center border text-sm",
                  n === currentPage
                    ? "border-[#121214] bg-[#121214] text-white"
                    : "border-[#121214]",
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
              className="grid size-9 place-items-center border border-[#c9cbd4] disabled:opacity-40"
            >
              <ChevronRight className="size-4" />
            </button>
          </nav>
        )}
      </section>

      {/* Phone filter sheet */}
      <AnimatePresence>
        {filtersOpen && (
          <motion.div
            className="fixed inset-0 z-[60] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="bg-ink/40 absolute inset-0" onClick={() => setFiltersOpen(false)} />
            <motion.div
              role="dialog"
              aria-label="Filters"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 32, stiffness: 320 }}
              className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-2xl bg-white px-5 pt-5 pb-8"
            >
              <div className="mb-6 flex items-center justify-between">
                <h2 className="font-display text-xl font-bold">Filters</h2>
                <button
                  type="button"
                  aria-label="Close filters"
                  onClick={() => setFiltersOpen(false)}
                  className="p-1"
                >
                  <X className="size-6" strokeWidth={1.5} />
                </button>
              </div>
              {filters}
              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                className="bg-brand mt-8 h-12 w-full rounded-lg font-medium text-white"
              >
                Show {results.length} {results.length === 1 ? "product" : "products"}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
