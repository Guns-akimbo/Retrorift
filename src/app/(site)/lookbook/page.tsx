import type { Metadata } from "next";
import { T } from "@/components/ui/t";
import type { MessageKey } from "@/i18n/messages/en";
import { pageMetadata } from "@/lib/seo";
import Image from "@/components/ui/img";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GALLERY, THREE_STYLES_IMAGE } from "@/data/lookbook";
import { TryOnHero } from "@/components/lookbook/try-on-hero";
import { LookBuilder } from "@/components/lookbook/look-builder";
import { PatternBand } from "@/components/home/newsletter";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = pageMetadata({
  title: "Lookbook",
  description:
    "Shop the style: see how Retrorift pieces work together, try sweatshirt colours on, and generate or build a full outfit.",
  path: "/lookbook",
  image: "/images/lookbook/three-styles.webp",
  imageAlt: "One grey sweatshirt styled three ways",
});

// Figma "Look Book" (776:11714): try-on hero, style gallery, look builder, one piece three styles.
export default function LookbookPage() {
  return (
    <>
      <TryOnHero />

      <div className="mx-auto max-w-[2400px] space-y-16 px-4 pt-10 pb-16 md:space-y-20 md:px-[60px] md:pt-12 md:pb-20">
        <section aria-labelledby="gallery-title">
          <Reveal>
            <h2
              id="gallery-title"
              className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-bold"
            >
              <T k="lb.gallery" />
            </h2>
          </Reveal>
          <ul className="mt-5 grid grid-cols-2 gap-2 sm:gap-5 lg:grid-cols-4">
            {GALLERY.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="group relative block aspect-[650/780] overflow-hidden bg-[#8a8a92]"
                >
                  <Image
                    src={item.image}
                    alt={`${item.label} look`}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/45 to-transparent" />
                  <span className="absolute bottom-3 left-3 flex items-center gap-1 text-sm text-white sm:bottom-10 sm:left-14 sm:text-base lg:bottom-5 lg:left-5">
                    <T k={`lb.g.${item.label}` as MessageKey} />
                    <ArrowUpRight className="size-4 opacity-0 transition-opacity group-hover:opacity-100" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <LookBuilder />

        <section aria-labelledby="styles-title">
          <Reveal>
            <h2
              id="styles-title"
              className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-bold uppercase"
            >
              <T k="lb.onePiece" />{" "}
              <span className="text-gradient">
                <T k="lb.threeStyles" />
              </span>
            </h2>
            <p className="mt-1 text-lg md:text-xl">
              <T k="look.moods" />
            </p>
            <p className="mt-2 max-w-[640px] text-sm text-[#3b3546]">
              <T k="look.moodsBody" />
            </p>
          </Reveal>
          {/* Phones: swipe across the three outfits */}
          <div className="-mx-4 mt-5 [scrollbar-width:none] overflow-x-auto px-4 md:mx-0 md:overflow-visible md:px-0">
            <div className="relative aspect-[1320/775] w-[820px] overflow-hidden rounded-2xl bg-[#8f8a86] md:w-full lg:max-w-[1100px]">
              <Image
                src={THREE_STYLES_IMAGE}
                alt="The same grey sweatshirt styled three ways: with wide black trousers, with denim shorts and a cap, and with brown trousers and a shirt"
                fill
                sizes="(min-width: 1280px) 1100px, (min-width: 768px) 92vw, 820px"
                className="object-cover"
              />
            </div>
          </div>
        </section>
      </div>

      <PatternBand />
    </>
  );
}
