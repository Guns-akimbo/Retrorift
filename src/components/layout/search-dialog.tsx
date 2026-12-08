"use client";

import Image from "@/components/ui/img";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Search, X } from "lucide-react";
import { PRODUCTS, productImage, type Product } from "@/data/catalog";
import { colourName, productCopy, productName } from "@/i18n/catalog";
import { translate, useT } from "@/i18n/use-t";
import type { Locale } from "@/i18n/locales";
import type { MessageKey } from "@/i18n/messages/en";
import { Price } from "@/components/ui/price";
import { useFocusTrap } from "@/hooks/use-focus-trap";

const POPULAR: MessageKey[] = [
  "type.hoodie",
  "type.sweatshirts",
  "type.baggie-pants",
  "type.t-shirts",
];

// Lower case, accents removed, so "édition" finds "edition" and the other way round
const fold = (text: string) => text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** Everything a shopper might type to find a product, in English and in their language. */
function haystack(product: Product, locale: Locale) {
  const copy = productCopy(locale, product);
  return fold(
    [
      product.name,
      productName(locale, product),
      product.description,
      copy.description,
      ...copy.details,
      translate("en", `category.${product.category}` as MessageKey),
      translate(locale, `category.${product.category}` as MessageKey),
      translate("en", `type.${product.type}` as MessageKey),
      translate(locale, `type.${product.type}` as MessageKey),
      translate("en", `collection.${product.collection}` as MessageKey),
      translate(locale, `collection.${product.collection}` as MessageKey),
      ...product.colours.flatMap((c) => [c.name, colourName(locale, c.name)]),
      product.limited ? "limited edition" : "",
    ].join(" "),
  );
}

export function searchProducts(query: string, locale: Locale) {
  // "hoodies" should find "hoodie": drop a plural "s" from longer words
  const words = fold(query)
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => (w.length > 3 && w.endsWith("s") ? w.slice(0, -1) : w));
  if (!words.length) return [];
  return PRODUCTS.filter((p) => {
    const text = haystack(p, locale);
    return words.every((w) => text.includes(w));
  }).sort((a, b) => a.bestSelling - b.bestSelling);
}

function ResultCard({ product, onPick }: { product: Product; onPick: () => void }) {
  const { t, locale } = useT();
  return (
    <Link
      href={`/product/${product.slug}`}
      onClick={onPick}
      className="group flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-[#f4f0fb] focus-visible:bg-[#f4f0fb]"
    >
      <span className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-[#f4efe9]">
        <Image
          src={productImage(product)}
          alt=""
          fill
          sizes="64px"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium">{productName(locale, product)}</span>
        <span className="block text-xs text-[#9b95ab]">
          {t(`type.${product.type}` as MessageKey)}
        </span>
      </span>
      <Price ngn={product.price} className="text-sm font-medium" />
    </Link>
  );
}

/** Product search, opened from the magnifier in the header. Results update as you type. */
export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t, locale } = useT();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const panel = useRef<HTMLDivElement>(null);
  useFocusTrap(panel, open);

  // Start fresh each time it opens
  const [wasOpen, setWasOpen] = useState(open);
  if (wasOpen !== open) {
    setWasOpen(open);
    if (open) setQuery("");
  }

  const results = useMemo(() => searchProducts(query, locale), [query, locale]);
  const bestsellers = useMemo(
    () => [...PRODUCTS].sort((a, b) => a.bestSelling - b.bestSelling).slice(0, 4),
    [],
  );
  const searching = query.trim().length > 0;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-[#16121f]/40 backdrop-blur-[2px]"
          />
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-label={t("nav.search")}
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
            onKeyDown={(e) => e.key === "Escape" && onClose()}
            className="fixed inset-x-0 top-0 z-[61] max-h-[100dvh] overflow-y-auto bg-white shadow-[0_24px_60px_-24px_rgba(22,18,31,0.35)]"
          >
            <div className="mx-auto max-w-[960px] px-4 pt-4 pb-6 md:px-8 md:pt-6 md:pb-8">
              <form
                role="search"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (results[0]) {
                    router.push(`/product/${results[0].slug}`);
                    onClose();
                  }
                }}
                className="flex items-center gap-3"
              >
                <label className="flex h-12 flex-1 items-center gap-3 rounded-full border border-[#ded6ee] bg-[#fbf9fe] px-4 transition focus-within:border-[#7f53f3] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#7f53f3]/12">
                  <Search className="size-5 shrink-0 text-[#7f53f3]" strokeWidth={1.75} />
                  <span className="sr-only">{t("nav.search")}</span>
                  <input
                    autoFocus
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t("search.placeholder")}
                    enterKeyHint="search"
                    className="h-full w-full bg-transparent text-base outline-none placeholder:text-[#9b95ab] [&::-webkit-search-cancel-button]:hidden"
                  />
                  {searching && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      aria-label={t("shop.clearAll")}
                      className="grid size-6 shrink-0 place-items-center rounded-full bg-[#ede9f3] text-[#5c5668] hover:bg-[#e5dcfd]"
                    >
                      <X className="size-3.5" />
                    </button>
                  )}
                </label>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t("search.close")}
                  className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-[#f4f0fb]"
                >
                  <X className="size-5" />
                </button>
              </form>

              {searching ? (
                <div className="mt-5" aria-live="polite">
                  {results.length ? (
                    <>
                      <p className="px-2 text-xs font-medium tracking-wide text-[#9b95ab] uppercase">
                        {t(results.length === 1 ? "search.resultOne" : "search.results", {
                          count: results.length,
                        })}
                      </p>
                      <div className="mt-2 grid gap-1 sm:grid-cols-2">
                        {results.map((p) => (
                          <ResultCard key={p.slug} product={p} onPick={onClose} />
                        ))}
                      </div>
                    </>
                  ) : (
                    <div className="px-2 py-6 text-center">
                      <p className="text-sm text-[#5c5668]">{t("search.none", { query })}</p>
                      <Link
                        href="/shop"
                        onClick={onClose}
                        className="text-brand mt-3 inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
                      >
                        {t("search.browseAll")} <ArrowRight className="size-4" />
                      </Link>
                    </div>
                  )}
                </div>
              ) : (
                <div className="mt-5 grid gap-6 md:grid-cols-[200px_1fr]">
                  <div>
                    <p className="px-2 text-xs font-medium tracking-wide text-[#9b95ab] uppercase">
                      {t("search.popular")}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2 px-2 md:flex-col md:items-start">
                      {POPULAR.map((key) => (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setQuery(t(key))}
                          className="rounded-full border border-[#ede9f3] px-3.5 py-1.5 text-sm transition-colors hover:border-[#c9b8f7] hover:bg-[#f4f0fb]"
                        >
                          {t(key)}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="px-2 text-xs font-medium tracking-wide text-[#9b95ab] uppercase">
                      {t("search.bestsellers")}
                    </p>
                    <div className="mt-2 grid gap-1 sm:grid-cols-2">
                      {bestsellers.map((p) => (
                        <ResultCard key={p.slug} product={p} onPick={onClose} />
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
