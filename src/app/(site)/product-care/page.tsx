import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "@/components/ui/img";
import { Archive, Droplets, Flame, Layers, RotateCcw, Wind } from "lucide-react";
import { PageTitle } from "@/components/pages/page-heroes";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = pageMetadata({
  title: "Product Care",
  description:
    "How to wash, dry and store your Retrorift pieces so they keep their colour and shape for longer.",
  path: "/product-care",
});

const TIPS = [
  {
    title: "Sort Your Colours",
    text: "Separate lights, darks and colours.",
    image: "/images/pages/care-sort.jpg",
    alt: "Folded tees, hoodies and shorts sorted by colour",
    icon: Layers,
  },
  {
    title: "Turn Inside Out",
    text: "Protect prints, graphics and fabric surfaces before washing.",
    image: "/images/pages/care-inside-out.jpg",
    alt: "Hands turning a printed burgundy sweatshirt inside out",
    icon: RotateCcw,
  },
  {
    title: "Wash With Care",
    text: "Use the recommended wash cycle and avoid excessive detergent.",
    image: "/images/pages/care-wash.jpg",
    alt: "A washing machine with folded clothes and detergent on top",
    icon: Droplets,
  },
  {
    title: "Air Dry When Possible",
    text: "Reduce heat exposure and help preserve your clothes' shape.",
    image: "/images/pages/care-air-dry.jpg",
    alt: "Clothes hanging on a wooden rail in a bright room",
    icon: Wind,
  },
  {
    title: "Iron With Caution",
    text: "Check the care label and avoid ironing directly over prints.",
    image: "/images/pages/care-iron.jpg",
    alt: "Steam rising from an iron on a patterned ironing board",
    icon: Flame,
  },
  {
    title: "Store Them Properly",
    text: "Fold or hang your pieces neatly and keep them in a clean, dry space.",
    image: "/images/pages/care-store.jpg",
    alt: "Folded sweatshirts stacked on a wooden shelf",
    icon: Archive,
  },
];

export default function ProductCarePage() {
  return (
    <div className="bg-mist">
      <PageTitle lead="Make it" accent="last." intro="Good clothes deserve good care." />

      <figure>
        <div className="relative aspect-[4/3] md:aspect-[1440/720]">
          <Image
            src="/images/pages/care-hero.jpg"
            alt="A white sweatshirt on a hanger being steamed"
            fill
            priority
            sizes="100vw"
            className="object-cover object-top"
          />
        </div>
        <figcaption className="px-4 pt-5 text-center text-sm">
          A little care goes a long way. Learn how to keep your favourite pieces looking fresh,
          feeling good and lasting longer.
        </figcaption>
      </figure>

      <section className="mx-auto max-w-[1600px] px-4 py-16 md:px-[60px] md:py-[100px]">
        <Reveal>
          <h2 className="font-display text-[clamp(1.75rem,2.8vw,2.5rem)] font-bold">
            Quick care tips
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-x-4 gap-y-10 sm:grid-cols-2 md:mt-10 md:gap-y-14">
          {TIPS.map((tip, i) => (
            <Reveal key={tip.title} delay={(i % 2) * 0.08}>
              <div className="group relative aspect-[680/587] overflow-hidden">
                <Image
                  src={tip.image}
                  alt={tip.alt}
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
                  <h3 className="font-semibold">{tip.title}</h3>
                  <p className="mt-0.5 text-sm">{tip.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 md:mt-24">
          <h2 className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-bold uppercase">
            Read the label.
          </h2>
          <p className="mt-2 max-w-[600px] text-base md:text-lg">
            Every garment is different. Always check the care label for specific washing, drying and
            ironing instructions.
          </p>
        </Reveal>
      </section>

      <section className="relative overflow-hidden bg-[#8c8c90]">
        {/* Photo fills the right side on desktop so the words sit on the plain grey wall */}
        <div className="relative aspect-[4/3] md:absolute md:inset-y-0 md:right-0 md:aspect-auto md:w-[58%]">
          <Image
            src="/images/pages/care-banner.jpg"
            alt="A model in a black tee and denim shorts sitting against a grey wall"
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
        <Reveal className="relative mx-auto max-w-[1600px] px-4 py-16 md:px-[160px] md:py-[150px]">
          <div className="max-w-[460px] text-white">
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-bold">
              Wear it. Love it. Keep it fresh.
            </h2>
            <p className="mt-4 text-base leading-relaxed">
              Taking care of your clothes is part of owning your style. From how you wash and dry
              them to how you store them, every little detail makes a difference.
            </p>
            <ButtonLink href="/shop" className="mt-6 w-full rounded-lg">
              Discover our collections
            </ButtonLink>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
