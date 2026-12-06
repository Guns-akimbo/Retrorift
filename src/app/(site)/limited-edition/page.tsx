import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { PRODUCTS } from "@/data/catalog";
import { ShopBrowser } from "@/components/shop/shop-browser";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Limited Edition | Retrorift",
  description:
    "No basic fits. No playing safe. Just streetwear made for those who know how to show up and stand out.",
};

const LIMITED = PRODUCTS.filter((product) => product.limited);

// Figma "Limited Editions" (176:1594): premium hero, then the limited pieces with shop filters.
export default function LimitedEditionPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#eaebee]">
        <div className="relative mx-auto max-w-[1440px] md:aspect-[1440/722] md:max-h-[722px]">
          <Reveal className="relative z-10 px-4 pt-10 md:absolute md:top-[84px] md:left-[60px] md:p-0">
            <h1 className="font-display text-[clamp(2.25rem,4.4vw,4rem)] leading-[1.05] font-bold uppercase">
              Our <span className="text-brand">Premium</span>
              <br />
              Wears
            </h1>
            <p className="mt-3 max-w-[458px] text-base leading-snug md:mt-4 md:text-[22px]">
              No basic fits. No playing safe. Just streetwear made for those who know how to show up
              and stand out.
            </p>
          </Reveal>
          <div className="relative -mt-6 aspect-[4/3] md:absolute md:inset-0 md:mt-0 md:aspect-auto">
            <Image
              src="/images/limited/hero.png"
              alt="Two models in black Retrorift hoodies and caps"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[78%_center] md:object-right"
            />
          </div>
        </div>
      </section>

      <div className="pt-6 md:pt-14">
        <Suspense>
          <ShopBrowser products={LIMITED} title="Our Exclusive offers" heading="h2" />
        </Suspense>
      </div>
    </>
  );
}
