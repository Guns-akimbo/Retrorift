"use client";

import { useT } from "@/i18n/use-t";
import { productName } from "@/i18n/catalog";

import Image from "@/components/ui/img";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Search, X } from "lucide-react";
import { PRODUCT_TYPES, type Product, type ProductType } from "@/data/catalog";
import { Price } from "@/components/ui/price";
import { cn } from "@/lib/utils";

/**
 * Full list of tops or bottoms to pick from, with search and type chips, so the builder still
 * works when the catalogue has dozens of pieces.
 */
export function PiecePicker({
  open,
  title,
  products,
  types,
  selected,
  onPick,
  onClose,
}: {
  open: boolean;
  title: string;
  products: Product[];
  types: string[];
  selected: string;
  onPick: (product: Product) => void;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const { t, locale } = useT();
  const [type, setType] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Fresh search each time the picker opens
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setQuery("");
      setType(null);
    }
  }
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const focus = setTimeout(() => inputRef.current?.focus(), 50);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      clearTimeout(focus);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) =>
        (!type || p.type === type) &&
        (!q ||
          p.name.toLowerCase().includes(q) ||
          productName(locale, p).toLowerCase().includes(q) ||
          p.colours.some((c) => c.name.toLowerCase().includes(q))),
    );
  }, [products, query, type]);

  const chip = (on: boolean) =>
    cn(
      "h-9 shrink-0 rounded-full px-4 text-sm whitespace-nowrap transition-colors",
      on ? "bg-[#16121f] text-white" : "bg-[#f4f0fb] hover:bg-[#e5dcfd]",
    );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            aria-label={t("common.close")}
            onClick={onClose}
            className="absolute inset-0 bg-[#16121f]/40"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.65, 0, 0.35, 1] }}
            className="relative flex max-h-[88vh] w-full flex-col rounded-t-3xl bg-white sm:max-w-[760px] sm:rounded-3xl"
          >
            <div className="flex items-center justify-between px-5 pt-5">
              <h3 className="font-display text-xl font-bold">{title}</h3>
              <button
                type="button"
                onClick={onClose}
                aria-label={t("common.close")}
                className="grid size-9 place-items-center rounded-full hover:bg-[#f4f0fb]"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="px-5 pt-4">
              <label className="relative block">
                <span className="sr-only">Search</span>
                <Search className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#9b95ab]" />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t("picker.search")}
                  className="focus:border-brand focus:ring-brand/15 h-11 w-full rounded-lg border border-[#cdc7d9] pr-3 pl-10 text-base focus:ring-4 focus:outline-none"
                />
              </label>
              <div className="-mx-1 mt-3 flex [scrollbar-width:none] gap-2 overflow-x-auto px-1 pb-1">
                <button type="button" onClick={() => setType(null)} className={chip(type === null)}>
                  {t("shop.all")}
                </button>
                {types.map((id) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={type === id}
                    onClick={() => setType(type === id ? null : id)}
                    className={chip(type === id)}
                  >
                    {PRODUCT_TYPES.some((o) => o.id === id) ? t(`type.${id as ProductType}`) : id}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs text-[#9b95ab]" aria-live="polite">
                {t(results.length === 1 ? "picker.pieceOne" : "picker.pieces", {
                  count: results.length,
                })}
              </p>
            </div>
            <div className="mt-2 overflow-y-auto px-5 pb-6">
              {results.length === 0 ? (
                <p className="py-12 text-center text-sm text-[#5c5668]">{t("picker.none")}</p>
              ) : (
                <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                  {results.map((product) => {
                    const on = product.slug === selected;
                    const colour = product.colours[0];
                    return (
                      <li key={product.slug}>
                        <button
                          type="button"
                          aria-pressed={on}
                          onClick={() => {
                            onPick(product);
                            onClose();
                          }}
                          className="group block w-full text-left"
                        >
                          <span
                            className={cn(
                              "relative block aspect-[4/5] overflow-hidden rounded-lg bg-[#f4f0fb] ring-offset-2 transition",
                              on
                                ? "ring-2 ring-[#16121f]"
                                : "group-hover:ring-2 group-hover:ring-[#cdc7d9]",
                            )}
                          >
                            <Image
                              src={colour.image}
                              alt=""
                              fill
                              sizes="180px"
                              className={colour.cutout ? "object-contain p-2" : "object-cover"}
                            />
                            {on && (
                              <span className="absolute top-1.5 right-1.5 grid size-6 place-items-center rounded-full bg-[#16121f] text-white">
                                <Check className="size-3.5" />
                              </span>
                            )}
                          </span>
                          <span className="mt-1.5 block truncate text-sm">
                            {productName(locale, product)}
                          </span>
                          <span className="block text-xs text-[#5c5668]">
                            <Price ngn={product.price} />
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
