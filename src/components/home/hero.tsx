"use client";

import { T } from "@/components/ui/t";

import Image from "@/components/ui/img";
import { motion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

// Positions are percentages of the 1440 × 1236 px hero frame in Figma, so the desktop layout
// scales exactly with the window. Phones get their own stacked layout below.
export function Hero() {
  // Same props on server and client; MotionConfig drops the movement for reduced-motion users.
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: EASE },
  });

  const headline = (
    <>
      <span className="text-gradient">
        <T k="hero.dress" />
      </span>{" "}
      <T k="hero.likeYou" />
      <br />
      <T k="hero.meanIt" />
    </>
  );

  const copy = <T k="hero.copy" />;

  return (
    <section aria-labelledby="home-title" className="overflow-hidden">
      {/* One heading for search engines and screen readers; the styled lines below are visual */}
      <h1 id="home-title" className="sr-only">
        Retrorift: Lagos streetwear. Dress like you mean it.
      </h1>
      {/* Desktop and tablet */}
      <div className="relative mx-auto hidden aspect-[1440/1236] max-w-[1600px] md:block">
        <motion.p
          aria-hidden
          {...rise(0)}
          className="font-display absolute top-[2.6%] left-[5.56%] z-20 text-[min(4.5vw,65px)] leading-[1.07] font-extrabold tracking-[-0.01em] uppercase"
        >
          {headline}
        </motion.p>

        <motion.div
          {...rise(0.15)}
          className="absolute top-[36.5%] left-[4.17%] h-[63.5%] w-[91.67%] rounded-xl bg-[#e5dcfd]"
        />

        <motion.div
          aria-hidden
          className="absolute top-[8.25%] left-[89.1%] z-0 w-[21.9%] opacity-40"
          animate={{ rotate: [0, 6, 0], y: [0, -10, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image src="/brand/pattern-mark.png" alt="" width={1737} height={1569} />
        </motion.div>

        <motion.div
          {...rise(0.3)}
          className="absolute top-[8.25%] left-[-3.33%] z-10 h-[91.75%] w-[103.33%]"
        >
          <Image
            src="/images/home/hero-trio.png"
            alt="Three models in matching cream hoodies and trousers"
            fill
            priority
            sizes="(min-width: 1440px) 1488px, 104vw"
            className="object-cover"
          />
        </motion.div>

        <motion.div
          {...rise(0.55)}
          className="absolute top-[75.7%] left-[11.46%] z-20 flex h-[16.3%] w-[39.5%] items-center bg-white px-[3.6%]"
        >
          <p className="max-w-[464px] text-[min(1.25vw,18px)] leading-[1.6]">{copy}</p>
        </motion.div>
      </div>

      {/* Phones */}
      <div className="px-4 pt-6 pb-4 md:hidden">
        <motion.p
          aria-hidden
          {...rise(0)}
          className="font-display text-[clamp(2rem,9vw,3.25rem)] leading-[1.05] font-extrabold uppercase"
        >
          {headline}
        </motion.p>
        <div className="relative mt-4 aspect-[4/5]">
          <motion.div
            {...rise(0.15)}
            className="absolute inset-x-0 bottom-0 h-[62%] rounded-xl bg-[#e5dcfd]"
          />
          <motion.div {...rise(0.3)} className="absolute inset-0">
            <Image
              src="/images/home/hero-trio.png"
              alt="Three models in matching cream hoodies and trousers"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[50%_0%]"
            />
          </motion.div>
        </div>
        <motion.p
          {...rise(0.45)}
          className="relative -mt-10 mr-6 bg-white p-5 text-base leading-relaxed shadow-sm"
        >
          {copy}
        </motion.p>
      </div>
    </section>
  );
}
