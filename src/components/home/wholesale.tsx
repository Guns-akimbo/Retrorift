"use client";

import { T } from "@/components/ui/t";

import Image from "@/components/ui/img";
import Link from "next/link";
import { motion } from "motion/react";
import { Reveal } from "@/components/ui/reveal";

const TILES = [
  { src: "/images/home/ws-hoodies.png", alt: "Hoodies in black, tan, olive and cream" },
  { src: "/images/home/ws-sweatpants.jpg", alt: "Sweatpants in black, brown, grey and cream" },
  { src: "/images/home/ws-tees.jpg", alt: "Folded t-shirts in burgundy, green, black and white" },
  { src: "/images/home/ws-shorts.jpg", alt: "Shorts in black, grey, brown and white" },
];

export function Wholesale() {
  return (
    <section aria-label="Wholesale">
      <Reveal className="mx-auto max-w-[2400px] px-4 md:px-14">
        <h2 className="font-display text-[clamp(1.5rem,8vw,2.9rem)] leading-none font-extrabold uppercase">
          <T k="nav.wholesale" />
        </h2>
        <p className="mt-3 max-w-[503px] text-sm leading-[1.4]">
          <strong>
            <T k="home.wsStrong" />
          </strong>{" "}
          <T k="home.wsBody" />
        </p>
      </Reveal>

      <Link
        href="/wholesale"
        aria-label="See wholesale deals"
        className="group relative mt-8 grid grid-cols-2 md:mt-12"
      >
        {TILES.map((tile) => (
          <div
            key={tile.src}
            className="relative aspect-square overflow-hidden md:aspect-[720/500]"
          >
            <Image
              src={tile.src}
              alt={tile.alt}
              fill
              sizes="50vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-black/15" />
          </div>
        ))}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-1/2 w-[30%] max-w-[315px] -translate-x-1/2 -translate-y-1/2 opacity-80 md:w-[21.9%]"
          whileInView={{ rotate: [0, -8, 0] }}
          transition={{ duration: 1.6, ease: "easeInOut" }}
        >
          <Image src="/brand/pattern-mark.png" alt="" width={1737} height={1569} />
        </motion.div>
      </Link>
    </section>
  );
}
