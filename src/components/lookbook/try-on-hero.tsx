"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { TRY_ON } from "@/data/lookbook";
import { cn } from "@/lib/utils";

/**
 * "Shop the style" hero: the model wears the chosen sweatshirt; the other colours wait beside
 * her. Tap one to try it on.
 */
export function TryOnHero() {
  const [active, setActive] = useState(0);
  const colour = TRY_ON.colours[active];
  const others = TRY_ON.colours.filter((_, i) => i !== active);

  return (
    <section className="relative overflow-clip bg-[#eaebee]">
      <div className="relative mx-auto grid max-w-[1440px] md:block md:h-[630px]">
        <div className="relative z-10 px-4 pt-8 md:absolute md:top-[71px] md:left-[81px] md:max-w-[434px] md:p-0">
          <h1 className="font-display text-[clamp(1.75rem,3.2vw,2.5rem)] leading-tight font-bold">
            <span className="text-brand">Shop</span> the style
          </h1>
          {/* CONFIRM: the Figma sentence stops at "and find"; the ending is a placeholder */}
          <p className="mt-1 text-base leading-snug md:text-xl">
            Explore different ways to style our pieces, discover new outfit combinations, and find
            your next look.
          </p>
        </div>

        {/* Model */}
        <div className="relative mx-auto mt-4 aspect-[1073/1466] w-[62%] max-w-[300px] md:absolute md:top-[64px] md:left-[31.1%] md:mt-0 md:w-[413px] md:max-w-none">
          <Image
            src={TRY_ON.model}
            alt="Model in a black tank top and black trousers"
            fill
            priority
            sizes="(min-width: 768px) 413px, 62vw"
            className="object-contain"
          />
          <AnimatePresence initial={false}>
            <motion.div
              key={colour.name}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.65, 0, 0.35, 1] }}
              className="absolute aspect-[1189/1323]"
              style={TRY_ON.fit}
            >
              <Image
                src={colour.image}
                alt={`${colour.name} sweatshirt`}
                fill
                sizes="(min-width: 768px) 300px, 45vw"
                className="object-contain"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Other colours: big cut-outs on desktop, a row of swatches on phones */}
        <ul
          aria-label="Try another colour"
          className="hidden md:absolute md:top-[186px] md:left-[66.5%] md:flex md:gap-10"
        >
          {others.map((option) => (
            <li key={option.name}>
              <button
                type="button"
                onClick={() => setActive(TRY_ON.colours.indexOf(option))}
                aria-label={`Try on ${option.name}`}
                className="group relative block w-[275px] transition-transform duration-300 hover:-translate-y-2"
              >
                <span className="relative block aspect-[1189/1323]">
                  <Image
                    src={option.image}
                    alt=""
                    fill
                    sizes="275px"
                    className="object-contain drop-shadow-[0_12px_20px_rgba(18,18,20,0.08)]"
                  />
                </span>
                <span className="mt-2 block text-center text-sm text-[#56565f] opacity-0 transition-opacity group-hover:opacity-100">
                  {option.name}
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className="relative z-10 -mt-2 flex items-center justify-center gap-2 px-4 pb-5 md:absolute md:bottom-6 md:left-[81px] md:mt-0 md:justify-start md:p-0">
          <span className="mr-1 text-sm text-[#56565f]">{colour.name}</span>
          {TRY_ON.colours.map((option, i) => (
            <button
              key={option.name}
              type="button"
              aria-label={`Try on ${option.name}`}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={cn(
                "grid size-8 place-items-center rounded-full border-2 transition",
                i === active ? "border-[#121214]" : "border-transparent hover:border-[#c9cbd4]",
              )}
            >
              <span
                className="size-6 rounded-full ring-1 ring-black/10"
                style={{ backgroundColor: option.hex }}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
