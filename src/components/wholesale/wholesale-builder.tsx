"use client";

import { useT } from "@/i18n/use-t";
import { colourName, productCopy, productName } from "@/i18n/catalog";

import Image from "@/components/ui/img";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Check, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { SIZES, type Size } from "@/data/catalog";
import { Price } from "@/components/ui/price";
import { useMoney } from "@/hooks/use-money";
import { POLICY } from "@/data/site";
import { TIERS, nextTier, tierFor, unitPrice, type WholesaleProduct } from "@/data/wholesale";
import { piecesIn, useWholesale, type Breakdown } from "@/store/wholesale";
import { useHydrated } from "@/hooks/use-hydrated";
import { cn } from "@/lib/utils";

const TABS = ["Product Details", "Size Guide", "Shipping & Returns"] as const;
const TAB_KEYS = {
  "Product Details": "product.tabDetails",
  "Size Guide": "product.tabSizeGuide",
  "Shipping & Returns": "product.tabShipping",
} as const;

/**
 * Figma "Wholesale Product detail page" (146:2262), with the quantity logic made explicit:
 * pick one design or several, then enter pieces per size in a grid. The total must reach the
 * product's minimum order quantity (MOQ); the per-piece price drops at the volume tiers.
 */
export function WholesaleBuilder({ product }: { product: WholesaleProduct }) {
  const router = useRouter();
  const { format: money } = useMoney();
  const { t, locale } = useT();
  const hydrated = useHydrated();
  const saved = useWholesale((state) => state.items[product.slug]);
  const setItem = useWholesale((state) => state.setItem);
  const removeItem = useWholesale((state) => state.remove);

  const [mode, setMode] = useState<"single" | "mixed">("single");
  const [designs, setDesigns] = useState<string[]>([product.designs[0].name]);
  const [grid, setGrid] = useState<Breakdown>({});

  // Once the saved order has loaded from the browser, open the builder on it (edit mode)
  const [loaded, setLoaded] = useState(false);
  if (hydrated && !loaded) {
    setLoaded(true);
    const savedDesigns = saved
      ? Object.keys(saved).filter((d) => piecesIn({ [d]: saved[d] }) > 0)
      : [];
    if (saved && savedDesigns.length) {
      setMode(savedDesigns.length > 1 ? "mixed" : "single");
      setDesigns(savedDesigns);
      setGrid(saved);
    }
  }
  const [tab, setTab] = useState<(typeof TABS)[number]>("Product Details");
  const [activeImage, setActiveImage] = useState(0);

  const inOrder = hydrated && !!saved && piecesIn(saved) > 0;
  const designInfo = (name: string) =>
    product.designs.find((d) => d.name === name) ?? product.designs[0];

  // Only count rows for designs still selected
  const activeGrid: Breakdown = useMemo(
    () => Object.fromEntries(designs.map((d) => [d, grid[d] ?? {}])),
    [designs, grid],
  );
  const pieces = piecesIn(activeGrid);
  const unit = unitPrice(product, pieces);
  const total = unit * pieces;
  const saving = (product.pricePerPiece - unit) * pieces;
  const meetsMoq = pieces >= product.moq;
  const upcoming = nextTier(pieces);

  const gallery = [
    ...designs.map((d) => designInfo(d).image),
    ...product.designs
      .map((d) => d.image)
      .filter((src) => !designs.some((d) => designInfo(d).image === src)),
    ...(product.extraImages ?? []),
  ];
  const mainImage = gallery[Math.min(activeImage, gallery.length - 1)];

  const setCell = (design: string, size: Size, value: number) =>
    setGrid((g) => ({
      ...g,
      [design]: { ...g[design], [size]: Math.max(0, Math.min(9999, value || 0)) },
    }));

  const toggleDesign = (name: string) => {
    setActiveImage(0);
    if (mode === "single") return setDesigns([name]);
    setDesigns((d) =>
      d.includes(name) ? (d.length > 1 ? d.filter((x) => x !== name) : d) : [...d, name],
    );
  };

  const switchMode = (next: "single" | "mixed") => {
    setMode(next);
    if (next === "single") setDesigns((d) => [d[0]]);
  };

  // Spreads the minimum order evenly across the chosen designs and sizes
  const splitEvenly = () => {
    const cells = designs.flatMap((d) => product.sizes.map((s) => [d, s] as const));
    const each = Math.floor(product.moq / cells.length);
    let remainder = product.moq - each * cells.length;
    const next: Breakdown = {};
    cells.forEach(([d, s]) => {
      next[d] = { ...next[d], [s]: each + (remainder-- > 0 ? 1 : 0) };
    });
    setGrid(next);
  };

  const save = () => {
    if (!meetsMoq) return false;
    const clean: Breakdown = Object.fromEntries(
      Object.entries(activeGrid).map(([d, sizes]) => [
        d,
        Object.fromEntries(Object.entries(sizes).filter(([, n]) => (n ?? 0) > 0)),
      ]),
    );
    setItem(product.slug, clean);
    return true;
  };

  return (
    <div className="mx-auto grid max-w-[2400px] gap-8 px-4 pt-4 pb-10 md:px-[60px] md:pt-5 lg:grid-cols-[minmax(0,1fr)_460px] lg:gap-12 xl:grid-cols-[minmax(0,1fr)_520px] xl:gap-20">
      {/* Gallery */}
      <div className="flex min-w-0 flex-col gap-3 lg:flex-row-reverse lg:self-start">
        <div className="relative aspect-[4/5] flex-1 overflow-hidden bg-[#f4efe9] lg:max-h-[calc(100vh-140px)]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={mainImage}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <Image
                src={mainImage}
                alt={productName(locale, product)}
                fill
                priority
                sizes="(min-width: 1024px) 520px, 100vw"
                className="object-cover object-top"
              />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="grid grid-cols-5 gap-2 lg:flex lg:w-[72px] lg:shrink-0 lg:flex-col">
          {gallery.slice(0, 6).map((src, i) => (
            <button
              key={src}
              type="button"
              aria-label={t("ws.viewImage", { n: i + 1 })}
              onClick={() => setActiveImage(i)}
              className={cn(
                "relative aspect-[4/5] overflow-hidden bg-[#ececee] ring-offset-2",
                src === mainImage ? "ring-2 ring-[#16121f]" : "opacity-80 hover:opacity-100",
              )}
            >
              <Image src={src} alt="" fill sizes="80px" className="object-cover object-top" />
            </button>
          ))}
        </div>
      </div>

      {/* Order builder */}
      {/* min-w-0 lets the size grid scroll inside its box instead of widening the page */}
      <div className="min-w-0 lg:sticky lg:top-[100px] lg:self-start">
        <p className="text-sm text-[#5c5668]">
          {t(`category.${product.category}`)} · {t("nav.wholesale")}
        </p>
        <h1 className="font-display mt-2 text-[clamp(1.4rem,2vw,1.625rem)] leading-tight font-bold text-[#3b3546] uppercase">
          {productName(locale, product)}
        </h1>
        <div className="mt-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <p className="text-xl text-[#3b3546]">
            <Price ngn={unit} />
            <span className="text-sm text-[#9b95ab]">{t("ws.perPiece")}</span>
          </p>
          {unit < product.pricePerPiece && (
            <p className="text-sm text-[#9b95ab] line-through">
              <Price ngn={product.pricePerPiece} />
            </p>
          )}
          <span className="bg-lilac rounded-full px-2.5 py-0.5 text-xs text-[#3f2b85]">
            {t("ws.minimum", { count: product.moq })}
          </span>
        </div>

        {/* Volume tiers */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          {TIERS.map((tier) => {
            const on = tierFor(pieces).min === tier.min && pieces > 0;
            return (
              <div
                key={tier.min}
                className={cn(
                  "rounded-lg border px-2.5 py-2 text-center transition-colors",
                  on ? "border-brand bg-[#f6f2ff]" : "border-[#e7e2ef]",
                )}
              >
                <p className="text-[11px] text-[#5c5668]">
                  {t("ws.piecesPlus", { count: tier.min === 0 ? product.moq : tier.min })}
                </p>
                <p className="text-sm font-medium">
                  <Price ngn={Math.round(product.pricePerPiece * (1 - tier.discount))} />
                </p>
              </div>
            );
          })}
        </div>

        {/* Designs */}
        <fieldset className="mt-6">
          <legend className="text-sm text-[#5c5668]">{t("product.colour")}</legend>
          {product.designs.length > 1 && (
            <div
              role="radiogroup"
              aria-label={t("ws.orderType")}
              className="mt-2 grid grid-cols-2 rounded-lg bg-[#f4f0fb] p-1 text-sm"
            >
              {(["single", "mixed"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={mode === option}
                  onClick={() => switchMode(option)}
                  className={cn(
                    "h-9 rounded-md transition-colors",
                    mode === option ? "bg-white font-medium shadow-sm" : "text-[#5c5668]",
                  )}
                >
                  {option === "single" ? t("ws.single") : t("ws.mixed")}
                </button>
              ))}
            </div>
          )}
          <p className="mt-3 text-xs text-[#9b95ab]">
            {mode === "single" ? t("ws.selectOne") : t("ws.selectMany")}
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {product.designs.map((design) => {
              const on = designs.includes(design.name);
              return (
                <button
                  key={design.name}
                  type="button"
                  title={colourName(locale, design.name)}
                  aria-label={colourName(locale, design.name)}
                  aria-pressed={on}
                  onClick={() => toggleDesign(design.name)}
                  className={cn(
                    "relative size-12 overflow-hidden rounded-lg ring-offset-2 transition",
                    on ? "ring-2 ring-[#16121f]" : "opacity-80 hover:opacity-100",
                  )}
                >
                  <Image
                    src={design.image}
                    alt=""
                    fill
                    sizes="48px"
                    className="object-cover object-top"
                  />
                  {on && (
                    <span className="absolute inset-0 grid place-items-center bg-black/35 text-white">
                      <Check className="size-5" strokeWidth={3} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Size × design grid */}
        <fieldset className="mt-6 min-w-0">
          <div className="flex items-baseline justify-between">
            <legend className="text-sm text-[#5c5668]">{t("ws.piecesPerSize")}</legend>
            <button
              type="button"
              onClick={splitEvenly}
              className="text-brand flex items-center gap-1 text-xs font-medium"
            >
              <Sparkles className="size-3.5" /> {t("ws.split", { count: product.moq })}
            </button>
          </div>
          <div className="mt-2 overflow-x-auto rounded-xl border border-[#e7e2ef]">
            <table className="w-full text-sm">
              <thead className="bg-[#f4f0fb] text-xs text-[#3f2b85]">
                <tr>
                  <th className="px-2 py-2 text-left font-medium sm:px-3">{t("ws.design")}</th>
                  {SIZES.map((size) => (
                    <th
                      key={size}
                      className={cn(
                        "px-1 py-2 font-medium",
                        !product.sizes.includes(size) && "text-[#cdc7d9] line-through",
                      )}
                    >
                      {size}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f0eef5]">
                {designs.map((name) => (
                  <tr key={name}>
                    <td className="px-2 py-2 sm:px-3" title={colourName(locale, name)}>
                      <div className="flex items-center gap-2">
                        <span className="relative size-8 shrink-0 overflow-hidden rounded-md bg-[#f4efe9]">
                          <Image
                            src={designInfo(name).image}
                            alt=""
                            fill
                            sizes="32px"
                            className="object-cover object-top"
                          />
                        </span>
                        <span
                          className="hidden max-w-[80px] truncate text-xs sm:inline"
                          title={colourName(locale, name)}
                        >
                          {colourName(locale, name)}
                        </span>
                      </div>
                    </td>
                    {SIZES.map((size) => {
                      const available = product.sizes.includes(size);
                      return (
                        <td key={size} className="px-1 py-2 text-center">
                          <input
                            type="number"
                            inputMode="numeric"
                            min={0}
                            disabled={!available}
                            aria-label={t("ws.cellAria", { name, size })}
                            value={available ? (grid[name]?.[size] ?? "") : ""}
                            placeholder={available ? "0" : "–"}
                            onChange={(event) =>
                              setCell(name, size, parseInt(event.target.value, 10))
                            }
                            className="focus:border-brand focus:ring-brand/15 h-9 w-12 [appearance:textfield] rounded-md border border-[#ddd7e6] text-center text-sm focus:ring-4 focus:outline-none disabled:bg-[#f7f5fa] [&::-webkit-inner-spin-button]:appearance-none"
                          />
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </fieldset>

        {/* MOQ progress + totals */}
        <div className="mt-5 rounded-xl bg-[#f6f4fa] p-4">
          <div className="flex items-baseline justify-between text-sm">
            <span className="font-medium">{t("ws.pieces", { count: pieces })}</span>
            <span className={cn("text-xs", meetsMoq ? "text-green-700" : "text-[#5c5668]")}>
              {meetsMoq ? (
                <span className="flex items-center gap-1">
                  <Check className="size-3.5" /> {t("ws.minReached")}
                </span>
              ) : (
                t("ws.moreToMin", { more: product.moq - pieces, min: product.moq })
              )}
            </span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#e4e0ee]">
            <motion.div
              className={cn("h-full rounded-full", meetsMoq ? "bg-green-600" : "bg-brand")}
              animate={{ width: `${Math.min(100, (pieces / product.moq) * 100)}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          {meetsMoq && upcoming && (
            <p className="mt-2 text-xs text-[#3f2b85]">
              {t("ws.addMore", {
                more: upcoming.min - pieces,
                percent: Math.round(upcoming.discount * 100),
              })}
            </p>
          )}
          <div className="mt-3 flex items-baseline justify-between border-t border-[#e4e0ee] pt-3">
            <span className="text-sm text-[#5c5668]">{t("summary.total")}</span>
            <span className="text-right">
              <span className="font-display text-xl font-bold text-[#3f2b85]">
                <Price ngn={total} />
              </span>
              {saving > 0 && (
                <span className="block text-xs text-green-700">
                  {t("ws.youSave")} <Price ngn={saving} />
                </span>
              )}
            </span>
          </div>
        </div>

        <button
          type="button"
          disabled={!meetsMoq}
          onClick={() => save() && router.push("/wholesale/checkout")}
          className="bg-brand mt-4 h-12 w-full rounded-lg text-sm font-medium text-white transition-colors hover:bg-[#6a3ee6] disabled:opacity-40"
        >
          {t("ws.placeOrder")}
        </button>
        <div className="mt-2 flex gap-2">
          <button
            type="button"
            disabled={!meetsMoq}
            onClick={() => {
              if (!save()) return;
              toast.success(
                inOrder ? t("ws.updated") : t("ws.added", { name: productName(locale, product) }),
                {
                  description: `${t("ws.pieces", { count: pieces })} · ${money(total)}`,
                  action: {
                    label: t("ws.review"),
                    onClick: () => router.push("/wholesale/checkout"),
                  },
                },
              );
            }}
            className="h-11 flex-1 rounded-lg border border-[#16121f] text-sm font-medium transition-colors hover:bg-[#16121f] hover:text-white disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-inherit"
          >
            {inOrder ? t("ws.update") : t("ws.addKeep")}
          </button>
          {inOrder && (
            <button
              type="button"
              onClick={() => {
                removeItem(product.slug);
                setGrid({});
                toast(t("ws.removed", { name: productName(locale, product) }));
              }}
              className="h-11 rounded-lg px-4 text-sm text-[#5c5668] hover:text-red-600"
            >
              {t("common.remove")}
            </button>
          )}
        </div>
        {!meetsMoq && pieces === 0 && (
          <p className="mt-2 text-center text-xs text-[#9b95ab]">{t("ws.enterPieces")}</p>
        )}

        {/* Info tabs */}
        <div className="mt-8">
          <div
            role="tablist"
            aria-label={t("product.info")}
            className="flex gap-6 border-b border-[#e7e2ef] text-sm"
          >
            {TABS.map((name) => (
              <button
                key={name}
                role="tab"
                type="button"
                aria-selected={tab === name}
                onClick={() => setTab(name)}
                className={cn(
                  "-mb-px border-b-2 pb-2 text-[#5c5668] transition-colors",
                  tab === name
                    ? "border-[#16121f] text-[#16121f]"
                    : "border-transparent hover:text-[#16121f]",
                )}
              >
                {t(TAB_KEYS[name])}
              </button>
            ))}
          </div>
          <div role="tabpanel" className="pt-4 text-sm leading-relaxed text-[#3b3546]">
            {tab === "Product Details" && (
              <>
                <p>{productCopy(locale, product).description}</p>
                <ul className="mt-3 space-y-1.5">
                  {productCopy(locale, product).details.map((d) => (
                    <li key={d} className="flex gap-2">
                      <Check className="text-brand mt-0.5 size-4 shrink-0" /> {d}
                    </li>
                  ))}
                </ul>
              </>
            )}
            {tab === "Size Guide" && (
              <p>
                {t("ws.sizeGuide1")}{" "}
                <Link href="/contact-us" className="text-brand underline underline-offset-4">
                  {t("ws.sizeGuideLink")}
                </Link>{" "}
                {t("ws.sizeGuide2")}
              </p>
            )}
            {tab === "Shipping & Returns" && (
              <ul className="space-y-2">
                <li>{t("ws.shipping1")}</li>
                <li>{t("product.shipping1")}</li>
                <li>{t("ws.shipping3", { days: POLICY.returnWindowDays })}</li>
                <li className="flex gap-4 pt-1">
                  <Link
                    href="/shipping-details"
                    className="text-brand underline underline-offset-4"
                  >
                    {t("product.shippingDetails")}
                  </Link>
                  <Link
                    href="/returns-exchanges"
                    className="text-brand underline underline-offset-4"
                  >
                    {t("ws.returnsPolicy")}
                  </Link>
                </li>
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
