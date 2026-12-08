"use client";

import Image from "@/components/ui/img";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "motion/react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { TRY_ON } from "@/data/lookbook";
import { cn } from "@/lib/utils";

const COUNT = TRY_ON.colours.length;
const EASE = [0.65, 0, 0.35, 1] as const;
const STEP_MS = 2600;

/**
 * "Shop the style" hero, a try-on slider: sweatshirts queue up beside the model and slide onto
 * her one after another, like she is trying each one on. Swipe, use the arrows or pick a colour.
 */
export function TryOnHero() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const resumeAt = useRef(0);

  const go = useCallback((next: number, dir: 1 | -1) => {
    setDirection(dir);
    setActive(((next % COUNT) + COUNT) % COUNT);
  }, []);
  // A tap or swipe pauses the slider for a while so the shopper can look
  const userGo = (next: number, dir: 1 | -1) => {
    resumeAt.current = Date.now() + 7000;
    go(next, dir);
  };

  useEffect(() => {
    if (!playing || hovered) return;
    const timer = setInterval(() => {
      if (Date.now() < resumeAt.current) return;
      setDirection(1);
      setActive((i) => (i + 1) % COUNT);
    }, STEP_MS);
    return () => clearInterval(timer);
  }, [playing, hovered]);

  const colour = TRY_ON.colours[active];
  // The queue: the colours still waiting, in the order they will be tried on
  const queue = Array.from(
    { length: COUNT - 1 },
    (_, i) => TRY_ON.colours[(active + 1 + i) % COUNT],
  );

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -40) userGo(active + 1, 1);
    else if (info.offset.x > 40) userGo(active - 1, -1);
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Try on sweatshirt colours"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative overflow-clip bg-[#eaebee]"
    >
      <div className="relative mx-auto h-[500px] max-w-[1440px] sm:h-[640px] md:h-[630px]">
        <div className="relative z-20 px-4 pt-8 md:absolute md:top-[71px] md:left-[81px] md:max-w-[434px] md:p-0">
          <h1 className="font-display text-[clamp(1.75rem,3.2vw,2.5rem)] leading-tight font-bold">
            <span className="text-gradient">Shop</span> the style
          </h1>
          {/* CONFIRM: the Figma sentence stops at "and find"; the ending is a placeholder */}
          <p className="mt-1 hidden text-xl leading-snug md:block">
            Explore different ways to style our pieces, discover new outfit combinations, and find
            your next look.
          </p>
        </div>

        {/* Model: swipe left or right on phones */}
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.15}
          onDragEnd={onDragEnd}
          className="absolute bottom-0 left-0 z-10 aspect-[1073/1466] w-[72%] max-w-[360px] cursor-grab touch-pan-y active:cursor-grabbing md:top-[64px] md:bottom-auto md:left-[31.1%] md:w-[413px] md:max-w-none"
        >
          <Image
            src={TRY_ON.model}
            alt="Model in a black tank top and black trousers"
            fill
            priority
            draggable={false}
            sizes="(min-width: 768px) 413px, 62vw"
            className="pointer-events-none object-contain"
          />
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={colour.name}
              custom={direction}
              variants={{
                enter: (dir: number) => ({
                  x: dir > 0 ? "115%" : "-115%",
                  opacity: 0.6,
                  rotate: dir * 6,
                  scale: 0.9,
                }),
                center: { x: 0, opacity: 1, rotate: 0, scale: 1 },
                exit: { opacity: 0, scale: 1.02, transition: { duration: 0.35, delay: 0.25 } },
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.6, ease: EASE }}
              className="pointer-events-none absolute aspect-[1189/1323]"
              style={TRY_ON.fit}
            >
              <Image
                src={colour.image}
                alt={`${colour.name} sweatshirt`}
                fill
                draggable={false}
                sizes="(min-width: 768px) 300px, 45vw"
                className="object-contain"
              />
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* The queue of colours waiting to be tried on */}
        <ul
          aria-hidden="true"
          className="pointer-events-none absolute top-[48%] left-[68%] flex gap-5 md:pointer-events-auto md:top-[186px] md:left-[66.5%] md:gap-10"
        >
          {queue.map((option, i) => (
            <motion.li
              key={option.name}
              layout
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: i > 2 ? 0 : 1, x: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="w-[38vw] max-w-[200px] shrink-0 md:w-[275px] md:max-w-none"
            >
              <button
                type="button"
                tabIndex={-1}
                onClick={() => userGo(TRY_ON.colours.indexOf(option), 1)}
                className="relative block aspect-[1189/1323] w-full transition-transform duration-300 hover:-translate-y-2"
              >
                <Image
                  src={option.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 275px, 38vw"
                  className="object-contain drop-shadow-[0_12px_20px_rgba(18,18,20,0.08)]"
                />
              </button>
            </motion.li>
          ))}
        </ul>

        {/* Controls */}
        <div className="absolute inset-x-0 bottom-4 z-20 flex items-center justify-center gap-2 px-4 md:bottom-6 md:left-[81px] md:justify-start md:px-0">
          <div className="flex items-center gap-1 rounded-full bg-white/85 p-1 shadow-sm backdrop-blur">
            <button
              type="button"
              onClick={() => userGo(active - 1, -1)}
              aria-label="Previous colour"
              className="grid size-8 place-items-center rounded-full hover:bg-[#f4f0fb]"
            >
              <ChevronLeft className="size-4" />
            </button>
            {TRY_ON.colours.map((option, i) => (
              <button
                key={option.name}
                type="button"
                aria-label={`Try on ${option.name}`}
                aria-pressed={i === active}
                onClick={() => userGo(i, i >= active ? 1 : -1)}
                className={cn(
                  "grid size-7 place-items-center rounded-full border-2 transition",
                  i === active ? "border-[#16121f]" : "border-transparent hover:border-[#cdc7d9]",
                )}
              >
                <span
                  className="size-5 rounded-full ring-1 ring-black/10"
                  style={{ backgroundColor: option.hex }}
                />
              </button>
            ))}
            <button
              type="button"
              onClick={() => userGo(active + 1, 1)}
              aria-label="Next colour"
              className="grid size-8 place-items-center rounded-full hover:bg-[#f4f0fb]"
            >
              <ChevronRight className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause the slider" : "Play the slider"}
              className="grid size-8 place-items-center rounded-full hover:bg-[#f4f0fb]"
            >
              {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
            </button>
          </div>
          <span aria-live="polite" className="sr-only">
            {colour.name}
          </span>
        </div>
      </div>
    </section>
  );
}
