import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "@/components/ui/img";
import { BadgePercent, Layers, PackageCheck, Truck } from "lucide-react";
import { TIERS, WHOLESALE_PRODUCTS } from "@/data/wholesale";
import { WholesaleBrowser } from "@/components/wholesale/wholesale-browser";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = pageMetadata({
  title: "Wholesale Streetwear",
  description:
    "Buy Retrorift streetwear in bulk for your store: low minimum orders, mix designs and sizes, and volume pricing up to 10% off.",
  path: "/wholesale",
});

const lowestMoq = Math.min(...WHOLESALE_PRODUCTS.map((p) => p.moq));

// Figma "Wholesale" (135:656): rail hero, then the wholesale product grid.
export default function WholesalePage() {
  const perks = [
    { icon: PackageCheck, title: `From ${lowestMoq} pieces`, text: "Low minimums per product" },
    { icon: Layers, title: "Mix designs", text: "Split one order across designs and sizes" },
    {
      icon: BadgePercent,
      title: `Up to ${Math.round(TIERS[TIERS.length - 1].discount * 100)}% off`,
      text: `Volume pricing from ${TIERS[1].min} pieces`,
    },
    { icon: Truck, title: "Nationwide delivery", text: "Bulk shipping across Nigeria" },
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-[#cfcfcf]">
        <div className="mx-auto grid max-w-[1440px] items-center md:grid-cols-[1fr_1.15fr]">
          <Reveal className="relative z-10 px-4 pt-10 pb-4 md:py-16 md:pl-[90px]">
            <h1 className="font-display text-[clamp(1.75rem,3.2vw,2.875rem)] leading-[1.1] font-bold">
              The collections you love, now <span className="text-gradient">wholesale</span>
            </h1>
            <p className="mt-4 hidden max-w-[440px] text-lg leading-snug md:block">
              Explore our wholesale collection and access a wide range of fashion styles at
              competitive prices. Quality pieces, attractive pricing, and a simpler way to buy in
              bulk.
            </p>
            <a
              href="#products"
              className="bg-brand mt-5 inline-flex h-11 items-center rounded-lg px-7 text-white transition-colors hover:bg-[#6a3ee6] md:mt-6"
            >
              Browse wholesale
            </a>
          </Reveal>
          <div className="relative aspect-[1672/941] md:aspect-auto md:h-full md:min-h-[480px]">
            <Image
              src="/images/wholesale/hero-rack.png"
              alt="A rail of sweatshirts in many colours"
              fill
              priority
              sizes="(min-width: 768px) 55vw, 100vw"
              className="object-contain object-right-bottom md:object-cover md:object-left"
            />
          </div>
        </div>
      </section>

      <div className="border-b border-[#ede9f3]">
        <ul className="mx-auto grid max-w-[1440px] grid-cols-2 gap-x-4 gap-y-5 px-4 py-6 md:grid-cols-4 md:px-[60px]">
          {perks.map((perk) => (
            <li key={perk.title} className="flex items-center gap-3">
              <span className="bg-lilac text-brand grid size-10 shrink-0 place-items-center rounded-full">
                <perk.icon className="size-5" />
              </span>
              <div>
                <p className="text-sm font-medium">{perk.title}</p>
                <p className="text-xs text-[#5c5668]">{perk.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="mx-auto max-w-[1440px] px-4 pt-10 pb-28 md:px-[60px] md:pt-14">
        <WholesaleBrowser />
        <p className="mt-16 text-center text-sm text-[#5c5668]">
          Prices are per piece and drop automatically at {TIERS[1].min} and {TIERS[2].min} pieces
          per product. Buying for a large store? Contact us for custom terms.
        </p>
      </div>
    </>
  );
}
