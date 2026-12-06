"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, RotateCw, Shuffle } from "lucide-react";
import { toast } from "sonner";
import { formatNaira, type Product, type Size } from "@/data/catalog";
import { GENDERS, lookBottoms, lookTops, type Gender } from "@/data/lookbook";
import { useBag } from "@/store/bag";
import { cn } from "@/lib/utils";

type Piece = { product: Product; colour: number; size: Size };
type Slot = "top" | "bottom";

const pieceFor = (product: Product): Piece => ({
  product,
  colour: 0,
  size: product.inStock.includes("M") ? "M" : product.inStock[0],
});
const randomFrom = <T,>(list: T[], not?: T) => {
  const pool = list.length > 1 ? list.filter((item) => item !== not) : list;
  return pool[Math.floor(Math.random() * pool.length)];
};

/** "Select Your Look!": generate a random top + bottom, or build one piece by piece. */
export function LookBuilder() {
  const add = useBag((state) => state.add);
  const openBag = useBag((state) => state.open);
  const [mode, setMode] = useState<"generate" | "build">("generate");
  const [gender, setGender] = useState<Gender>("female");
  const tops = useMemo(() => lookTops(gender), [gender]);
  const bottoms = useMemo(() => lookBottoms(gender), [gender]);
  // Start from a fixed look so the server and browser render the same thing
  const [look, setLook] = useState<Record<Slot, Piece>>(() => ({
    top: pieceFor(lookTops("female")[0]),
    bottom: pieceFor(lookBottoms("female")[0]),
  }));
  const [spin, setSpin] = useState(0);

  const options: Record<Slot, Product[]> = { top: tops, bottom: bottoms };
  const total = look.top.product.price + look.bottom.product.price;

  const generate = () => {
    setLook({ top: pieceFor(randomFrom(tops)), bottom: pieceFor(randomFrom(bottoms)) });
    setSpin((n) => n + 1);
  };
  const reroll = (slot: Slot) =>
    setLook((current) => ({
      ...current,
      [slot]: pieceFor(randomFrom(options[slot], current[slot].product)),
    }));
  const choose = (slot: Slot, product: Product) =>
    setLook((current) => ({ ...current, [slot]: pieceFor(product) }));
  const update = (slot: Slot, change: Partial<Piece>) =>
    setLook((current) => ({ ...current, [slot]: { ...current[slot], ...change } }));

  const order = () => {
    (["top", "bottom"] as const).forEach((slot) => {
      const { product, colour, size } = look[slot];
      add({ slug: product.slug, colour: product.colours[colour].name, size });
    });
    toast.success("Look added to your bag", {
      description: `${look.top.product.name} + ${look.bottom.product.name}`,
      action: { label: "View bag", onClick: openBag },
    });
  };

  return (
    <section aria-labelledby="look-title">
      <h2 id="look-title" className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-bold">
        Select Your Look!
      </h2>
      <p className="mt-1 text-lg md:text-xl">One sweatshirt, three different moods.</p>
      <p className="mt-2 max-w-[640px] text-sm text-[#3a3a40]">
        From laid-back everyday comfort to sporty streetwear and effortless smart casual,
        there&apos;s more than one way to make your favourite sweatshirt work.
      </p>

      <div
        role="tablist"
        aria-label="How to choose a look"
        className="mt-6 grid max-w-[640px] grid-cols-2 gap-3 md:gap-5"
      >
        {(
          [
            ["generate", "Generate look"],
            ["build", "Build look"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            role="tab"
            type="button"
            aria-selected={mode === id}
            onClick={() => setMode(id)}
            className={cn(
              "h-12 rounded-lg border text-base transition-colors md:h-14",
              mode === id
                ? "bg-brand border-brand text-white"
                : "border-[#121214] hover:bg-[#f6f2ff]",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-8 md:mt-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-12">
        {/* The look, laid out on the lilac circle */}
        <div className="relative aspect-[624/600] overflow-hidden bg-[#e5dcfd]">
          <div className="absolute top-[3%] left-[7%] aspect-square w-[150%] rounded-full bg-[#cdbcf9]" />
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={`top-${look.top.product.slug}-${look.top.colour}-${spin}`}
              initial={{ opacity: 0, x: -24, rotate: -6 }}
              animate={{ opacity: 1, x: 0, rotate: -4 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.4, ease: [0.65, 0, 0.35, 1] }}
              className="absolute top-[7%] left-[8%] aspect-[4/5] w-[46%] overflow-hidden rounded-2xl bg-white shadow-[0_20px_40px_-16px_rgba(63,43,133,0.45)]"
            >
              <Image
                src={look.top.product.colours[look.top.colour].image}
                alt={look.top.product.name}
                fill
                sizes="(min-width: 768px) 22vw, 45vw"
                className="object-cover"
              />
            </motion.div>
            <motion.div
              key={`bottom-${look.bottom.product.slug}-${look.bottom.colour}-${spin}`}
              initial={{ opacity: 0, x: 24, rotate: 6 }}
              animate={{ opacity: 1, x: 0, rotate: 3 }}
              exit={{ opacity: 0, x: 24 }}
              transition={{ duration: 0.4, delay: 0.06, ease: [0.65, 0, 0.35, 1] }}
              className="absolute right-[8%] bottom-[7%] aspect-[4/5] w-[46%] overflow-hidden rounded-2xl bg-white shadow-[0_20px_40px_-16px_rgba(63,43,133,0.45)]"
            >
              <Image
                src={look.bottom.product.colours[look.bottom.colour].image}
                alt={look.bottom.product.name}
                fill
                sizes="(min-width: 768px) 22vw, 45vw"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="min-w-0">
          <h3 className="font-display text-[clamp(1.75rem,2.8vw,2.5rem)] font-bold">
            {mode === "generate" ? "Generate a look" : "Build a look"}
          </h3>

          {mode === "generate" ? (
            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end">
              <label className="block flex-1">
                <span className="text-sm text-[#56565f]">Gender</span>
                <span className="relative mt-1 block">
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value as Gender)}
                    className="focus:border-brand focus:ring-brand/15 h-12 w-full appearance-none rounded-lg border border-[#c9cbd4] bg-white px-4 text-base focus:ring-4 focus:outline-none"
                  >
                    {GENDERS.map((g) => (
                      <option key={g.id} value={g.id}>
                        {g.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2" />
                </span>
              </label>
              <button
                type="button"
                onClick={generate}
                className="bg-brand flex h-12 flex-1 items-center justify-center gap-2 rounded-lg text-base text-white transition-colors hover:bg-[#6a3ee6]"
              >
                Generate look <Shuffle className="size-4" />
              </button>
            </div>
          ) : (
            <div className="mt-3 space-y-4">
              {(["top", "bottom"] as const).map((slot) => (
                <div key={slot}>
                  <p className="text-sm text-[#56565f]">Choose a {slot}</p>
                  <div className="-mx-1 mt-2 flex [scrollbar-width:none] gap-2 overflow-x-auto px-1 py-1">
                    {lookTopsOrBottoms(slot).map((product) => {
                      const on = look[slot].product.slug === product.slug;
                      return (
                        <button
                          key={product.slug}
                          type="button"
                          aria-label={product.name}
                          aria-pressed={on}
                          title={product.name}
                          onClick={() => choose(slot, product)}
                          className={cn(
                            "relative size-16 shrink-0 overflow-hidden rounded-lg ring-offset-2 transition",
                            on ? "ring-2 ring-[#121214]" : "opacity-75 hover:opacity-100",
                          )}
                        >
                          <Image
                            src={product.colours[0].image}
                            alt=""
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          <ul className="mt-5">
            {(["top", "bottom"] as const).map((slot) => {
              const { product, colour, size } = look[slot];
              return (
                <li key={slot} className="flex gap-4 border-b border-[#e4e5ea] py-4">
                  <Link
                    href={`/product/${product.slug}`}
                    className="relative size-[72px] shrink-0 overflow-hidden rounded-md bg-[#f6f2ff] md:size-[88px]"
                  >
                    <Image
                      src={product.colours[colour].image}
                      alt=""
                      fill
                      sizes="88px"
                      className="object-cover"
                    />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/product/${product.slug}`}
                        className="truncate text-base hover:underline"
                      >
                        {product.name}
                      </Link>
                      {mode === "generate" && (
                        <button
                          type="button"
                          onClick={() => reroll(slot)}
                          aria-label={`Swap the ${slot}`}
                          title={`Swap the ${slot}`}
                          className="grid size-8 shrink-0 place-items-center border border-[#121214] transition-colors hover:bg-[#121214] hover:text-white"
                        >
                          <RotateCw className="size-3.5" />
                        </button>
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
                              i === colour ? "border-[#121214]" : "border-transparent",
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
                        <span className="sr-only">Size for {product.name}</span>
                        <select
                          value={size}
                          onChange={(e) => update(slot, { size: e.target.value as Size })}
                          className="focus:border-brand h-8 appearance-none rounded border border-[#121214] bg-white pr-7 pl-2 text-sm focus:outline-none"
                        >
                          {product.inStock.map((s) => (
                            <option key={s}>{s}</option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute top-1/2 right-1.5 size-3.5 -translate-y-1/2" />
                      </label>
                      <p className="text-base">{formatNaira(product.price)}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="mt-4 flex items-center justify-between">
            <p className="text-lg">Total</p>
            <p className="text-xl font-medium">{formatNaira(total)}</p>
          </div>
          <button
            type="button"
            onClick={order}
            className="mt-4 h-12 w-full rounded-lg border border-[#121214] text-base transition-colors hover:bg-[#121214] hover:text-white"
          >
            Order this look
          </button>
        </div>
      </div>
    </section>
  );

  function lookTopsOrBottoms(slot: Slot) {
    return slot === "top" ? lookTops("any") : lookBottoms("any");
  }
}
