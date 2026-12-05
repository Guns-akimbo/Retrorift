"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { COLLECTION_SLIDES } from "@/data/home";
import { ButtonLink } from "@/components/ui/button-link";
import { cn } from "@/lib/utils";

const AUTOPLAY_MS = 6000;

export function CollectionSlider() {
  const [[index, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const total = COLLECTION_SLIDES.length;

  const go = useCallback(
    (step: number) => setSlide(([current]) => [(current + step + total) % total, step]),
    [total],
  );

  useEffect(() => {
    if (paused || reduce) return;
    const timer = setTimeout(() => go(1), AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [index, paused, reduce, go]);

  const slide = COLLECTION_SLIDES[index];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Collections"
      className="group relative aspect-[4/5] overflow-hidden bg-[#7b3c95] sm:aspect-[4/3] md:aspect-[1320/899]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={index}
          custom={direction}
          className="absolute inset-0"
          initial={reduce ? { opacity: 0 } : { x: `${direction * 100}%` }}
          animate={reduce ? { opacity: 1 } : { x: 0 }}
          exit={reduce ? { opacity: 0 } : { x: `${direction * -100}%` }}
          transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={(_, info) => {
            if (info.offset.x < -60) go(1);
            else if (info.offset.x > 60) go(-1);
          }}
        >
          <Image
            src={slide.image}
            alt={slide.alt}
            fill
            draggable={false}
            sizes="(min-width: 1440px) 1320px, 100vw"
            className="object-cover"
            priority={index === 0}
          />
        </motion.div>
      </AnimatePresence>

      <div aria-live="polite" className="sr-only">
        Slide {index + 1} of {total}
      </div>

      <ButtonLink
        href={slide.href}
        className="absolute bottom-6 left-6 z-10 min-w-[240px] md:bottom-10 md:left-16 md:min-w-[283px]"
      >
        {slide.cta}
      </ButtonLink>

      {/* Arrows show on hover (desktop); phones swipe */}
      {[
        { step: -1, label: "Previous slide", Icon: ChevronLeft, side: "left-4" },
        { step: 1, label: "Next slide", Icon: ChevronRight, side: "right-4" },
      ].map(({ step, label, Icon, side }) => (
        <button
          key={label}
          type="button"
          aria-label={label}
          onClick={() => go(step)}
          className={cn(
            "absolute top-1/2 z-10 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100 md:grid",
            side,
          )}
        >
          <Icon className="size-5" />
        </button>
      ))}

      <div className="absolute right-6 bottom-8 z-10 flex gap-2 md:right-16 md:bottom-[58px]">
        {COLLECTION_SLIDES.map((item, i) => (
          <button
            key={item.image}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
            onClick={() => setSlide([i, i > index ? 1 : -1])}
            className={cn(
              "h-1.5 rounded-full bg-white/50 transition-all duration-300",
              i === index ? "w-8 bg-white" : "w-1.5 hover:bg-white/80",
            )}
          />
        ))}
      </div>
    </div>
  );
}
