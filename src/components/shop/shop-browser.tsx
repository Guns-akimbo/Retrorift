"use client";

import { useT } from "@/i18n/use-t";
import type { MessageKey } from "@/i18n/messages/en";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, SlidersHorizontal, X } from "lucide-react";
import {
  CATEGORIES,
  COLLECTIONS,
  PRODUCTS,
  PRODUCT_TYPES,
  SIZES,
  SORTS,
  getCollection,
  sortProducts,
  type Product,
  type SortId,
  type Category,
  type CollectionId,
  type ProductType,
} from "@/data/catalog";
import { ProductCard } from "@/components/shop/product-card";
import { FilterPopover } from "@/components/shop/filter-popover";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 12;
const list = (value: string | null) => (value ? value.split(",").filter(Boolean) : []);
// Page titles passed in by pages, translated when known
const TITLE_KEYS: Record<string, MessageKey> = {
  "All Products": "nav.allProducts",
  "Our Exclusive offers": "limited.exclusiveOffers",
};
const SIZE_OPTIONS = SIZES.map((size) => ({ id: size, label: size }));

export function ShopBrowser({
  products = PRODUCTS,
  title: defaultTitle = "All Products",
  heading: Heading = "h1",
}: {
  /** Limit the browser to part of the catalogue, e.g. the Limited Edition drop */
  products?: Product[];
  title?: string;
  /** h2 when the page already has its own h1 (e.g. a hero) */
  heading?: "h1" | "h2";
} = {}) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [sheetOpen, setSheetOpen] = useState(false);
  const { t } = useT();
  const typeOptions = PRODUCT_TYPES.map((o) => ({ id: o.id, label: t(`type.${o.id}`) }));
  const collectionOptions = COLLECTIONS.map((c) => ({ id: c.id, label: t(`collection.${c.id}`) }));
  const sortOptions = SORTS.map((o) => ({ id: o.id, label: t(`sort.${o.id}`) }));
  const productCount = (n: number) =>
    t(n === 1 ? "shop.productOne" : "shop.products", { count: n });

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
    const filtered = products.filter(
      (product) =>
        (!categories.length || categories.includes(product.category)) &&
        (!types.length || types.includes(product.type)) &&
        (!sizes.length || sizes.some((size) => product.inStock.includes(size as never))) &&
        (!collection || product.collection === collection),
    );
    return sortProducts(filtered, sort);
  }, [products, categories, types, sizes, collection, sort]);

  const pageCount = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const visible = results.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const title =
    (getCollection(collection ?? "") ? t(`collection.${collection as CollectionId}`) : null) ??
    (categories.length === 1 && CATEGORIES.some((c) => c.id === categories[0])
      ? t(`category.${categories[0] as Category}`)
      : null) ??
    (TITLE_KEYS[defaultTitle] ? t(TITLE_KEYS[defaultTitle]) : defaultTitle);

  // Removable chips for everything except category (already visible as pills)
  const chips = [
    ...types.map((id) => ({
      key: `type-${id}`,
      label: PRODUCT_TYPES.some((o) => o.id === id) ? t(`type.${id as ProductType}`) : id,
      remove: () => toggle("type", types, id),
    })),
    ...sizes.map((id) => ({
      key: `size-${id}`,
      label: t("product.sizeAria", { size: id }),
      remove: () => toggle("size", sizes, id),
    })),
    ...(collection
      ? [
          {
            key: "collection",
            label: getCollection(collection)
              ? t(`collection.${collection as CollectionId}`)
              : collection,
            remove: () => update({ collection: null }),
          },
        ]
      : []),
  ];
  const anyFilter = chips.length > 0 || categories.length > 0;

  const pill = (on: boolean) =>
    cn(
      "h-9 shrink-0 rounded-full px-4 text-sm whitespace-nowrap transition-colors sm:h-10 sm:px-5",
      on ? "bg-[#16121f] text-white" : "bg-[#f4f0fb] text-[#16121f] hover:bg-[#e5dcfd]",
    );
  // Product, size, collection and a non-default sort, counted on the phone "Filters" button
  const sheetCount = chips.length + (sort !== "best-selling" ? 1 : 0);

  const categoryPills = (
    <>
      <button
        type="button"
        aria-pressed={categories.length === 0}
        onClick={() => update({ category: null })}
        className={pill(categories.length === 0)}
      >
        {t("shop.all")}
      </button>
      {CATEGORIES.map((category) => (
        <button
          key={category.id}
          type="button"
          aria-pressed={categories.includes(category.id)}
          onClick={() => toggle("category", categories, category.id)}
          className={pill(categories.includes(category.id))}
        >
          {t(`category.${category.id}`)}
        </button>
      ))}
    </>
  );

  const sheetGroup = (
    title: string,
    options: readonly { id: string; label: string }[],
    isOn: (id: string) => boolean,
    onPick: (id: string) => void,
  ) => (
    <fieldset>
      <legend className="mb-2.5 text-sm font-medium">{title}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={isOn(option.id)}
            onClick={() => onPick(option.id)}
            className={pill(isOn(option.id))}
          >
            {option.label}
          </button>
        ))}
      </div>
    </fieldset>
  );

  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-4 pb-20 md:px-[60px] md:pt-8 md:pb-24">
      <div className="flex items-baseline gap-3">
        <Heading className="font-display text-[clamp(1.5rem,2.6vw,2.25rem)] font-bold text-[#3f2b85]">
          {title}
        </Heading>
        <p className="text-muted text-sm" aria-live="polite">
          {productCount(results.length)}
        </p>
      </div>

      {/* Filter bar: sticks under the header while browsing */}
      <div className="sticky top-16 z-20 -mx-4 mt-3 border-b border-[#ede9f3] bg-white/95 px-4 py-2.5 backdrop-blur sm:mt-4 sm:py-3 md:top-[77px] md:-mx-[60px] md:px-[60px]">
        {/* Phones: one scrolling row; everything else lives in the Filters sheet */}
        <div className="-my-1 flex [scrollbar-width:none] items-center gap-2 overflow-x-auto py-1 sm:hidden">
          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            className="flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-[#16121f] px-3.5 text-sm"
          >
            <SlidersHorizontal className="size-4" />
            {t("shop.filters")}
            {sheetCount > 0 && (
              <span className="grid size-5 place-items-center rounded-full bg-[#16121f] text-[11px] text-white">
                {sheetCount}
              </span>
            )}
          </button>
          {categoryPills}
        </div>

        <div className="hidden flex-wrap items-center gap-2 sm:flex">
          <div className="flex items-center gap-2">{categoryPills}</div>
          <span aria-hidden className="mx-1 hidden h-6 w-px shrink-0 bg-[#ddd7e6] sm:block" />
          <div className="flex flex-1 items-center gap-2">
            <FilterPopover
              label={t("shop.product")}
              options={typeOptions}
              selected={types}
              onToggle={(id) => toggle("type", types, id)}
            />
            <FilterPopover
              label={t("product.size")}
              options={SIZE_OPTIONS}
              selected={sizes}
              onToggle={(id) => toggle("size", sizes, id)}
            />
            <FilterPopover
              label={t("shop.collection")}
              options={collectionOptions}
              selected={collection ? [collection] : []}
              onToggle={(id) => update({ collection: collection === id ? null : id })}
              multiple={false}
            />
          </div>
          <FilterPopover
            label={t("shop.sort")}
            options={sortOptions}
            selected={[sort]}
            valueLabel={t(`sort.${sort}`)}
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
              className="hidden overflow-hidden sm:block"
            >
              <div className="flex flex-wrap items-center gap-2 pt-3">
                {chips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={chip.remove}
                    aria-label={t("shop.removeFilter", { label: chip.label })}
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
                  {t("shop.clearAll")}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {visible.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-24 text-center">
          <p className="text-lg">{t("shop.noMatch")}</p>
          <button
            type="button"
            onClick={clearAll}
            className="text-brand font-medium underline underline-offset-4"
          >
            {t("shop.clearFilters")}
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
        <nav
          aria-label={t("shop.pagination")}
          className="mt-16 flex items-center justify-center gap-2"
        >
          <button
            type="button"
            aria-label={t("shop.prevPage")}
            disabled={currentPage === 1}
            onClick={() => update({ page: String(currentPage - 1) })}
            className="grid size-10 place-items-center rounded-full border border-[#ddd7e6] disabled:opacity-40"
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
                n === currentPage ? "bg-[#16121f] text-white" : "hover:bg-[#f4f0fb]",
              )}
            >
              {n}
            </button>
          ))}
          <button
            type="button"
            aria-label={t("shop.nextPage")}
            disabled={currentPage === pageCount}
            onClick={() => update({ page: String(currentPage + 1) })}
            className="grid size-10 place-items-center rounded-full border border-[#ddd7e6] disabled:opacity-40"
          >
            <ChevronRight className="size-4" />
          </button>
        </nav>
      )}

      {/* Phone filter sheet */}
      <AnimatePresence>
        {sheetOpen && (
          <motion.div
            className="fixed inset-0 z-[60] sm:hidden"
            initial="closed"
            animate="open"
            exit="closed"
            variants={{ open: {}, closed: { transition: { when: "afterChildren" } } }}
          >
            <motion.div
              variants={{ open: { opacity: 1 }, closed: { opacity: 0 } }}
              transition={{ duration: 0.3 }}
              className="bg-ink/40 absolute inset-0"
              onClick={() => setSheetOpen(false)}
            />
            <motion.div
              role="dialog"
              aria-label={t("shop.filters")}
              variants={{ open: { y: 0 }, closed: { y: "100%" } }}
              transition={{ duration: 0.4, ease: [0.65, 0, 0.35, 1] }}
              className="absolute inset-x-0 bottom-0 flex max-h-[85vh] flex-col rounded-t-2xl bg-white"
            >
              <div className="flex items-center justify-between border-b border-[#ede9f3] px-5 py-4">
                <h2 className="font-display text-lg font-bold">{t("shop.filterSort")}</h2>
                <button
                  type="button"
                  aria-label={t("shop.closeFilters")}
                  onClick={() => setSheetOpen(false)}
                  className="p-1"
                >
                  <X className="size-6" strokeWidth={1.5} />
                </button>
              </div>
              <div className="space-y-6 overflow-y-auto px-5 py-5">
                {sheetGroup(
                  t("shop.sortBy"),
                  sortOptions,
                  (id) => id === sort,
                  (id) => update({ sort: id === "best-selling" ? null : id }),
                )}
                {sheetGroup(
                  t("shop.product"),
                  typeOptions,
                  (id) => types.includes(id),
                  (id) => toggle("type", types, id),
                )}
                {sheetGroup(
                  t("product.size"),
                  SIZE_OPTIONS,
                  (id) => sizes.includes(id),
                  (id) => toggle("size", sizes, id),
                )}
                {sheetGroup(
                  t("shop.collection"),
                  collectionOptions,
                  (id) => id === collection,
                  (id) => update({ collection: collection === id ? null : id }),
                )}
              </div>
              <div className="flex gap-3 border-t border-[#ede9f3] px-5 py-4">
                <button
                  type="button"
                  onClick={clearAll}
                  className="h-12 flex-1 rounded-lg border border-[#16121f] text-sm font-medium"
                >
                  {t("shop.clearAll")}
                </button>
                <button
                  type="button"
                  onClick={() => setSheetOpen(false)}
                  className="bg-brand h-12 flex-[2] rounded-lg text-sm font-medium text-white"
                >
                  {t("shop.show", { products: productCount(results.length) })}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
