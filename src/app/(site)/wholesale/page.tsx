import type { Metadata } from "next";
import { T } from "@/components/ui/t";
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
    {
      icon: PackageCheck,
      title: <T k="wsl.fromPieces" vars={{ count: lowestMoq }} />,
      text: <T k="wsl.lowMin" />,
    },
    { icon: Layers, title: <T k="wsl.mix" />, text: <T k="wsl.mixBody" /> },
    {
      icon: BadgePercent,
      title: (
        <T k="wsl.upTo" vars={{ percent: Math.round(TIERS[TIERS.length - 1].discount * 100) }} />
      ),
      text: <T k="wsl.volume" vars={{ count: TIERS[1].min }} />,
    },
    { icon: Truck, title: <T k="wsl.nationwide" />, text: <T k="wsl.nationwideBody" /> },
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-[#cfcfcf]">
        <div className="mx-auto grid max-w-[1600px] items-center md:grid-cols-[1fr_1.15fr]">
          <Reveal className="relative z-10 px-4 pt-10 pb-4 md:py-16 md:pl-[90px]">
            <h1 className="font-display text-[clamp(1.75rem,3.2vw,2.875rem)] leading-[1.1] font-bold">
              <T k="wsl.titleLead" />{" "}
              <span className="text-gradient">
                <T k="wsl.titleAccent" />
              </span>
            </h1>
            <p className="mt-4 hidden max-w-[440px] text-lg leading-snug md:block">
              <T k="wsl.body" />
            </p>
            <a
              href="#products"
              className="bg-brand mt-5 inline-flex h-11 items-center rounded-lg px-7 text-white transition-colors hover:bg-[#6a3ee6] md:mt-6"
            >
              <T k="checkout.browseWholesale" />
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
        <ul className="mx-auto grid max-w-[1600px] grid-cols-2 gap-x-4 gap-y-5 px-4 py-6 md:grid-cols-4 md:px-[60px]">
          {perks.map((perk, i) => (
            <li key={i} className="flex items-center gap-3">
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

      <div className="mx-auto max-w-[1600px] px-4 pt-10 pb-28 md:px-[60px] md:pt-14">
        <WholesaleBrowser />
        <p className="mt-16 text-center text-sm text-[#5c5668]">
          <T k="wsl.footnote" vars={{ a: TIERS[1].min, b: TIERS[2].min }} />
        </p>
      </div>
    </>
  );
}
