"use client";

import { useT } from "@/i18n/use-t";
import { productName } from "@/i18n/catalog";

import Image from "@/components/ui/img";
import Link from "next/link";
import { useCallback, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  RotateCw,
  Shuffle,
} from "lucide-react";
import { toast } from "sonner";
import { type Product, type Size } from "@/data/catalog";
import { Price } from "@/components/ui/price";
import {
  BOTTOM_TYPE_OPTIONS,
  GENDERS,
  TOP_TYPE_OPTIONS,
  lookBottoms,
  lookTops,
  type Gender,
} from "@/data/lookbook";
import { PiecePicker } from "@/components/lookbook/piece-picker";
import { useBag } from "@/store/bag";
import { cn } from "@/lib/utils";

type Piece = { product: Product; colour: number; size: Size };
type Slot = "top" | "bottom";
const SLOTS: Slot[] = ["top", "bottom"];
const EASE = [0.65, 0, 0.35, 1] as const;

const pieceFor = (product: Product): Piece => ({
  product,
  colour: 0,
  size: product.inStock.includes("M") ? "M" : product.inStock[0],
});
const randomFrom = <T,>(list: T[], not?: T) => {
  const pool = list.length > 1 ? list.filter((item) => item !== not) : list;
  return pool[Math.floor(Math.random() * pool.length)];
};

/** "Select Your Look!": generate a top + bottom that go together, or build one piece by piece. */
export function LookBuilder() {
  const add = useBag((state) => state.add);
  const openBag = useBag((state) => state.open);
  const [mode, setMode] = useState<"generate" | "build">("generate");
  const [gender, setGender] = useState<Gender>("female");
  const { t, locale } = useT();
  const [picker, setPicker] = useState<Slot | null>(null);
  const options = useMemo<Record<Slot, Product[]>>(
    () =>
      mode === "generate"
        ? { top: lookTops(gender), bottom: lookBottoms(gender) }
        : { top: lookTops("any"), bottom: lookBottoms("any") },
    [mode, gender],
  );
  // Starts on a look made from the Figma pieces, the same on the server and in the browser
  const [look, setLook] = useState<Record<Slot, Piece>>(() => {
    const tops = lookTops("female");
    const bottoms = lookBottoms("female");
    return {
      top: pieceFor(tops.find((p) => p.slug === "cropped-tee") ?? tops[0]),
      bottom: pieceFor(bottoms.find((p) => p.slug === "cuffed-joggers") ?? bottoms[0]),
    };
  });
  const total = look.top.product.price + look.bottom.product.price;

  const generate = () =>
    setLook((current) => ({
      top: pieceFor(randomFrom(options.top, current.top.product)),
      bottom: pieceFor(randomFrom(options.bottom, current.bottom.product)),
    }));
  const choose = useCallback(
    (slot: Slot, product: Product) =>
      setLook((current) => ({ ...current, [slot]: pieceFor(product) })),
    [],
  );
  const reroll = (slot: Slot) => choose(slot, randomFrom(options[slot], look[slot].product));
  const step = (slot: Slot, by: 1 | -1) => {
    const list = options[slot];
    const index = list.findIndex((p) => p.slug === look[slot].product.slug);
    choose(slot, list[(index + by + list.length) % list.length]);
  };
  const update = (slot: Slot, change: Partial<Piece>) =>
    setLook((current) => ({ ...current, [slot]: { ...current[slot], ...change } }));
  const closePicker = useCallback(() => setPicker(null), []);

  const order = () => {
    SLOTS.forEach((slot) => {
      const { product, colour, size } = look[slot];
      add({ slug: product.slug, colour: product.colours[colour].name, size });
    });
    toast.success(t("look.added"), {
      description: `${productName(locale, look.top.product)} + ${productName(locale, look.bottom.product)}`,
      action: { label: t("toast.viewBag"), onClick: openBag },
    });
  };

  return (
    <section aria-labelledby="look-title">
      {/* Desktop: title on the left, the two modes on the same line to the right */}
      <div className="lg:flex lg:items-end lg:justify-between lg:gap-10">
        <div>
          <h2 id="look-title" className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-bold">
            {t("look.title")}
          </h2>
          <p className="mt-1 text-lg md:text-xl">{t("look.moods")}</p>
          <p className="mt-2 max-w-[640px] text-sm text-[#3b3546]">{t("look.moodsBody")}</p>
        </div>

        <div
          role="tablist"
          aria-label={t("look.howTo")}
          className="mt-6 grid max-w-[640px] grid-cols-2 gap-3 md:gap-5 lg:mt-0 lg:w-[420px] lg:shrink-0 lg:gap-3"
        >
          {(
            [
              ["generate", t("look.generateTab")],
              ["build", t("look.buildTab")],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              role="tab"
              type="button"
              aria-selected={mode === id}
              onClick={() => setMode(id)}
              className={cn(
                "h-12 rounded-lg border text-base transition-colors md:h-14 lg:h-11 lg:text-sm",
                mode === id
                  ? "bg-brand border-brand text-white"
                  : "border-[#16121f] hover:bg-[#f6f2ff]",
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-8 md:mt-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-12 lg:mt-8 lg:grid-cols-[minmax(0,480px)_minmax(0,1fr)] lg:gap-14 xl:grid-cols-[minmax(0,520px)_minmax(0,720px)]">
        <OutfitView top={look.top} bottom={look.bottom} />

        <div className="min-w-0">
          <h3 className="font-display text-[clamp(1.5rem,2.2vw,2rem)] font-bold">
            {mode === "generate" ? t("look.generateTitle") : t("look.buildTitle")}
          </h3>

          {mode === "generate" ? (
            <div className="mt-3">
              <p id="gender-label" className="text-sm text-[#5c5668]">
                {t("look.gender")}
              </p>
              <div className="mt-1 flex flex-col gap-3 sm:flex-row">
                <div
                  role="radiogroup"
                  aria-labelledby="gender-label"
                  className="grid h-12 shrink-0 grid-cols-3 rounded-lg bg-[#f4f0fb] p-1 sm:flex-1"
                >
                  {GENDERS.map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      role="radio"
                      aria-checked={gender === g.id}
                      onClick={() => setGender(g.id)}
                      className={cn(
                        "rounded-md text-sm transition-colors",
                        gender === g.id
                          ? "bg-white font-medium shadow-sm"
                          : "text-[#5c5668] hover:text-[#16121f]",
                      )}
                    >
                      {t(`gender.${g.id}`)}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={generate}
                  className="bg-brand flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg text-base text-white transition-colors hover:bg-[#6a3ee6] sm:flex-1"
                >
                  {t("look.generateTab")} <Shuffle className="size-4" />
                </button>
              </div>
            </div>
          ) : (
            <p className="mt-3 text-sm text-[#5c5668]">{t("look.buildHelp")}</p>
          )}

          <ul className="mt-4">
            {SLOTS.map((slot) => {
              const { product, colour, size } = look[slot];
              const swatch = product.colours[colour];
              return (
                <li key={slot} className="flex gap-4 border-b border-[#e7e2ef] py-4">
                  <Link
                    href={`/product/${product.slug}`}
                    className="relative size-[72px] shrink-0 overflow-hidden rounded-md bg-[#f6f2ff] md:size-[88px]"
                  >
                    <Image
                      src={swatch.image}
                      alt=""
                      fill
                      sizes="88px"
                      className={swatch.cutout ? "object-contain p-1.5" : "object-cover"}
                    />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-xs tracking-wide text-[#9b95ab] uppercase">
                          {t(`look.${slot}`)}
                        </p>
                        <Link
                          href={`/product/${product.slug}`}
                          className="block truncate text-base hover:underline"
                        >
                          {productName(locale, product)}
                        </Link>
                      </div>
                      {mode === "generate" ? (
                        <button
                          type="button"
                          onClick={() => reroll(slot)}
                          aria-label={t(`look.swap.${slot}`)}
                          title={t(`look.swap.${slot}`)}
                          className="grid size-8 shrink-0 place-items-center rounded-md border border-[#16121f] transition-colors hover:bg-[#16121f] hover:text-white"
                        >
                          <RotateCw className="size-3.5" />
                        </button>
                      ) : (
                        <div className="flex shrink-0 items-center gap-1">
                          <button
                            type="button"
                            onClick={() => step(slot, -1)}
                            aria-label={t(`look.prev.${slot}`)}
                            className="grid size-8 place-items-center rounded-md border border-[#ddd7e6] hover:border-[#16121f]"
                          >
                            <ChevronLeft className="size-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => step(slot, 1)}
                            aria-label={t(`look.next.${slot}`)}
                            className="grid size-8 place-items-center rounded-md border border-[#ddd7e6] hover:border-[#16121f]"
                          >
                            <ChevronRight className="size-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setPicker(slot)}
                            className="flex h-8 items-center gap-1.5 rounded-md border border-[#16121f] px-2.5 text-sm transition-colors hover:bg-[#16121f] hover:text-white"
                          >
                            <LayoutGrid className="size-3.5" /> {t(`look.all.${slot}`)}
                          </button>
                        </div>
                      )}
                    </div>
                    {product.colours.length > 1 && (
                      <div className="mt-1.5 flex gap-1.5" role="group" aria-label="Colour">
                        {product.colours.map((option, i) => (
                          <button
                            key={option.name}
                            type="button"
                            aria-label={option.name}
                            aria-pressed={i === colour}
                            onClick={() => update(slot, { colour: i })}
                            className={cn(
                              "grid size-5 place-items-center rounded-full border transition",
                              i === colour ? "border-[#16121f]" : "border-transparent",
                            )}
                          >
                            <span
                              className="size-3.5 rounded-full ring-1 ring-black/10"
                              style={{ backgroundColor: option.hex }}
                            />
                          </button>
                        ))}
                      </div>
                    )}
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <label className="relative">
                        <span className="sr-only">
                          {t("look.sizeFor", { name: productName(locale, product) })}
                        </span>
                        <select
                          value={size}
                          onChange={(e) => update(slot, { size: e.target.value as Size })}
                          className="focus:border-brand h-8 appearance-none rounded-md border border-[#16121f] bg-white pr-7 pl-2.5 text-sm focus:outline-none"
                        >
                          {product.inStock.map((s) => (
                            <option key={s}>{s}</option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute top-1/2 right-1.5 size-3.5 -translate-y-1/2" />
                      </label>
                      <p className="text-base">
                        <Price ngn={product.price} />
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="mt-4 flex items-center justify-between">
            <p className="text-lg">{t("summary.total")}</p>
            <p className="text-xl font-medium">
              <Price ngn={total} />
            </p>
          </div>
          <button
            type="button"
            onClick={order}
            className="mt-4 h-12 w-full rounded-lg border border-[#16121f] text-base transition-colors hover:bg-[#16121f] hover:text-white"
          >
            {t("look.order")}
          </button>
        </div>
      </div>

      <PiecePicker
        open={picker !== null}
        title={picker === "bottom" ? t("look.chooseBottom") : t("look.chooseTop")}
        products={picker === "bottom" ? options.bottom : options.top}
        types={picker === "bottom" ? BOTTOM_TYPE_OPTIONS : TOP_TYPE_OPTIONS}
        selected={picker ? look[picker].product.slug : ""}
        onPick={(product) => picker && choose(picker, product)}
        onClose={closePicker}
      />
    </section>
  );
}

/**
 * The outfit as one picture: the top worn over the bottom. Cut-outs are stacked like a flat lay
 * on the lilac circle; pieces without a cut-out show as the top and bottom halves of one frame.
 */
function OutfitView({ top, bottom }: { top: Piece; bottom: Piece }) {
  const topColour = top.product.colours[top.colour];
  const bottomColour = bottom.product.colours[bottom.colour];
  const { t, locale } = useT();
  const stacked = Boolean(topColour.cutout && bottomColour.cutout);
  const key = (piece: Piece) => `${piece.product.slug}-${piece.colour}`;

  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#e5dcfd] md:rounded-none">
      <div className="absolute top-[8%] left-[10%] aspect-square w-[140%] rounded-full bg-[#cdbcf9]" />
      {stacked ? (
        <div className="absolute inset-0">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={`b-${key(bottom)}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="absolute top-[38%] left-1/2 h-[60%] w-[46%] -translate-x-1/2"
            >
              <Image
                src={bottomColour.cutout!}
                alt={productName(locale, bottom.product)}
                fill
                sizes="(min-width: 768px) 22vw, 45vw"
                className="object-contain object-top drop-shadow-[0_18px_24px_rgba(63,43,133,0.25)]"
              />
            </motion.div>
            <motion.div
              key={`t-${key(top)}`}
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="absolute top-[6%] left-1/2 h-[40%] w-[62%] -translate-x-1/2"
            >
              <Image
                src={topColour.cutout!}
                alt={productName(locale, top.product)}
                fill
                sizes="(min-width: 768px) 28vw, 60vw"
                className="object-contain object-bottom drop-shadow-[0_18px_24px_rgba(63,43,133,0.25)]"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      ) : (
        <div className="absolute inset-[7%] flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_24px_48px_-20px_rgba(63,43,133,0.5)]">
          {(
            [
              [top, topColour, "object-[center_30%]"],
              [bottom, bottomColour, "object-[center_85%]"],
            ] as const
          ).map(([piece, colour, position], i) => (
            <div key={i} className="relative flex-1 overflow-hidden">
              <AnimatePresence initial={false}>
                <motion.div
                  key={key(piece)}
                  initial={{ opacity: 0, x: i === 0 ? -40 : 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="absolute inset-0"
                >
                  <Image
                    src={colour.image}
                    alt={productName(locale, piece.product)}
                    fill
                    sizes="(min-width: 768px) 40vw, 86vw"
                    className={
                      colour.cutout
                        ? "bg-[#f6f2ff] object-contain p-3"
                        : cn("object-cover", position)
                    }
                  />
                </motion.div>
              </AnimatePresence>
              <span className="absolute top-2 left-2 rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-medium uppercase">
                {i === 0 ? t("look.top") : t("look.bottom")}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
