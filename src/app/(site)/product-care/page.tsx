import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "@/components/ui/img";
import { Archive, Droplets, Flame, Layers, RotateCcw, Wind } from "lucide-react";
import { PageTitle } from "@/components/pages/page-heroes";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { ByLocale } from "@/components/ui/by-locale";
import { PRODUCT_CARE_COPY, type ProductCareCopy } from "@/i18n/content/product-care";

export const metadata: Metadata = pageMetadata({
  title: "Product Care",
  description:
    "How to wash, dry and store your Retrorift pieces so they keep their colour and shape for longer.",
  path: "/product-care",
});

// Words for each tip, in each language, are in src/i18n/content/product-care.ts (same order).
const TIPS = [
  { image: "/images/pages/care-sort.jpg", icon: Layers },
  { image: "/images/pages/care-inside-out.jpg", icon: RotateCcw },
  { image: "/images/pages/care-wash.jpg", icon: Droplets },
  { image: "/images/pages/care-air-dry.jpg", icon: Wind },
  { image: "/images/pages/care-iron.jpg", icon: Flame },
  { image: "/images/pages/care-store.jpg", icon: Archive },
];

function ProductCare({ c }: { c: ProductCareCopy }) {
  return (
    <div className="bg-mist">
      <PageTitle lead={c.lead} accent={c.accent} intro={c.intro} />

      <figure>
        <div className="relative aspect-[4/3] md:aspect-[1440/720]">
          <Image
            src="/images/pages/care-hero.jpg"
            alt={c.heroAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-top"
          />
        </div>
        <figcaption className="px-4 pt-5 text-center text-sm">{c.caption}</figcaption>
      </figure>

      <section className="mx-auto max-w-[2400px] px-4 py-16 md:px-[60px] md:py-[100px]">
        <Reveal>
          <h2 className="font-display text-[clamp(1.75rem,2.8vw,2.5rem)] font-bold">
            {c.tipsTitle}
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-x-4 gap-y-10 sm:grid-cols-2 md:mt-10 md:gap-y-14">
          {TIPS.map((tip, i) => (
            <Reveal key={tip.image} delay={(i % 2) * 0.08}>
              <div className="group relative aspect-[680/587] overflow-hidden">
                <Image
                  src={tip.image}
                  alt={c.tips[i].alt}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-5 flex items-start gap-4">
                <span className="bg-lilac text-brand grid size-11 shrink-0 place-items-center rounded-full">
                  <tip.icon className="size-5" strokeWidth={1.75} />
                </span>
                <div>
                  <h3 className="font-semibold">{c.tips[i].title}</h3>
                  <p className="mt-0.5 text-sm">{c.tips[i].text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 md:mt-24">
          <h2 className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-bold uppercase">
            {c.labelTitle}
          </h2>
          <p className="mt-2 max-w-[600px] text-base md:text-lg">{c.labelText}</p>
        </Reveal>
      </section>

      <section className="relative overflow-hidden bg-[#8c8c90]">
        {/* Photo fills the right side on desktop so the words sit on the plain grey wall */}
        <div className="relative aspect-[4/3] md:absolute md:inset-y-0 md:right-0 md:aspect-auto md:w-[58%]">
          <Image
            src="/images/pages/care-banner.jpg"
            alt={c.bannerAlt}
            fill
            sizes="(min-width: 768px) 58vw, 100vw"
            className="object-cover object-[60%_50%]"
          />
          <div className="absolute inset-y-0 left-0 hidden w-40 bg-gradient-to-r from-[#8c8c90] to-transparent md:block" />
        </div>
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-1/2 bg-[url('/brand/pattern-band.png')] bg-[length:900px_auto] opacity-15"
        />
        <Reveal className="relative mx-auto max-w-[2400px] px-4 py-16 md:px-[160px] md:py-[150px]">
          <div className="max-w-[460px] text-white">
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-bold">
              {c.bannerTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed">{c.bannerText}</p>
            <ButtonLink href="/shop" className="mt-6 w-full rounded-lg">
              {c.cta}
            </ButtonLink>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

export default function ProductCarePage() {
  return (
    <ByLocale
      en={<ProductCare c={PRODUCT_CARE_COPY.en} />}
      fr={<ProductCare c={PRODUCT_CARE_COPY.fr} />}
      es={<ProductCare c={PRODUCT_CARE_COPY.es} />}
    />
  );
}
