import type { Metadata } from "next";
import { T } from "@/components/ui/t";
import { pageMetadata } from "@/lib/seo";
import Image from "@/components/ui/img";
import { Suspense } from "react";
import { PRODUCTS } from "@/data/catalog";
import { ShopBrowser } from "@/components/shop/shop-browser";
import { ShopFallback } from "@/components/shop/shop-fallback";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = pageMetadata({
  title: "Limited Edition",
  description:
    "Our premium wears. No basic fits, no playing safe: limited Retrorift streetwear for those who know how to show up and stand out.",
  path: "/limited-edition",
  image: "/images/limited/hero.png",
  imageAlt: "Two models in black Retrorift hoodies and caps",
});

const LIMITED = PRODUCTS.filter((product) => product.limited);

// Figma "Limited Editions" (176:1594): premium hero, then the limited pieces with shop filters.
export default function LimitedEditionPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#eaebee]">
        <div className="relative mx-auto max-w-[1600px] md:aspect-[1440/722] md:max-h-[722px]">
          <Reveal className="relative z-10 px-4 pt-10 md:absolute md:top-[84px] md:left-[60px] md:p-0">
            <h1 className="font-display text-[clamp(2.25rem,4.4vw,4rem)] leading-[1.05] font-bold uppercase">
              <T k="limited.our" />{" "}
              <span className="text-gradient">
                <T k="limited.premium" />
              </span>
              <br />
              <T k="limited.wears" />
            </h1>
            <p className="mt-4 hidden max-w-[458px] text-[20px] leading-snug md:block">
              <T k="hero.copy" />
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
        <Suspense
          fallback={<ShopFallback products={LIMITED} title="Our Exclusive offers" heading="h2" />}
        >
          <ShopBrowser products={LIMITED} title="Our Exclusive offers" heading="h2" />
        </Suspense>
      </div>
    </>
  );
}
