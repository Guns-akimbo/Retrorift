import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "@/components/ui/img";
import { PageTitle } from "@/components/pages/page-heroes";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { localize } from "@/i18n/content/localize";
import { OUR_STORY } from "@/i18n/content/our-story";

const tr = localize(OUR_STORY);

export const metadata: Metadata = pageMetadata({
  title: "Our Story",
  description:
    "Meet Retrorift, the Lagos streetwear brand for people who dress to be seen: who we are, what we make and why.",
  path: "/our-story",
});

// CONFIRM: names, roles and photos are the Figma placeholders until the founders send theirs.
const FOUNDERS = [
  { name: "Friday Friday", role: "CEO", image: "/images/pages/founder-1.png" },
  { name: "Blessing Blessing", role: "CEO", image: "/images/pages/founder-2.png" },
];

const container = "mx-auto max-w-[2400px] px-4 md:px-[60px]";

function Photo({ src, alt, className }: { src: string; alt: string; className: string }) {
  return (
    <div className={`group relative overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 768px) 33vw, 100vw"
        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
      />
    </div>
  );
}

export default function OurStoryPage() {
  return (
    <div className="bg-mist">
      <PageTitle lead={tr("lead")} accent={tr("accent")} intro={tr("intro")} />

      <div className="relative aspect-[4/3] md:aspect-[1440/720]">
        <Image
          src="/images/pages/story-hero.jpg"
          alt="Two models in a green hoodie and a cream hoodie"
          fill
          priority
          sizes="100vw"
          className="object-cover object-top"
        />
      </div>

      <Reveal className="mx-auto max-w-[760px] px-4 py-16 text-center md:py-24">
        <blockquote className="text-lg leading-relaxed md:text-xl">{tr("quote")}</blockquote>
        <p className="text-muted mt-4 text-sm">Michelle Lee</p>
      </Reveal>

      <section
        className={`${container} grid items-center gap-10 md:grid-cols-[1.25fr_1fr] md:gap-16`}
      >
        <Reveal className="grid h-[520px] grid-cols-[1.5fr_1fr] gap-3 md:h-[760px]">
          <Photo
            src="/images/pages/story-blue.jpg"
            alt="Two models in white tops and royal blue wide-leg trousers"
            className="h-full"
          />
          <div className="grid gap-3">
            <Photo
              src="/images/pages/story-green.jpg"
              alt="Models in green wide-leg trousers"
              className="h-full"
            />
            <Photo
              src="/images/pages/story-beige.jpg"
              alt="Models in beige wide-leg trousers"
              className="h-full"
            />
          </div>
        </Reveal>
        <Reveal delay={0.1} className="max-w-[430px]">
          <h2 className="font-display text-xl font-bold md:text-2xl">{tr("elegance")}</h2>
          <div className="mt-4 space-y-4 text-base leading-relaxed">
            <p>{tr("elegance1")}</p>
            <p>{tr("elegance2")}</p>
          </div>
          <ButtonLink href="/shop" className="mt-8 w-full rounded-lg">
            {tr("discover")}
          </ButtonLink>
        </Reveal>
      </section>

      <section
        className="bg-brand mt-20 px-4 py-16 text-center text-white md:mt-[120px] md:py-[100px]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 80% 30%, #5f22f0 0, transparent 40%), radial-gradient(circle at 15% 90%, #8a5ff5 0, transparent 40%)",
        }}
      >
        <Reveal>
          <p className="font-display mx-auto max-w-[900px] text-[clamp(1.25rem,2.4vw,2rem)] leading-snug font-bold uppercase">
            {tr("manifesto")}
          </p>
        </Reveal>
      </section>

      <section className={`${container} mt-20 grid gap-6 md:mt-[120px] md:grid-cols-[1fr_1.6fr]`}>
        <Reveal>
          <Photo
            src="/images/pages/story-turtleneck-back.jpg"
            alt="A model from behind in a burgundy and cream patterned turtleneck"
            className="aspect-[4/5] md:aspect-auto md:h-[600px]"
          />
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col gap-6">
          <p className="mx-auto max-w-[560px] text-center text-base leading-relaxed md:pt-6">
            {tr("confidence")}
          </p>
          <Photo
            src="/images/pages/story-sitting.jpg"
            alt="Two models in cream sweatshirts sitting against a terracotta wall"
            className="aspect-[3/2] md:mt-auto"
          />
        </Reveal>
      </section>

      <section className={`${container} mt-20 md:mt-[100px]`}>
        <Reveal>
          <h2 className="font-display text-xl font-bold md:text-2xl">{tr("founders")}</h2>
        </Reveal>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {FOUNDERS.map((founder, i) => (
            <Reveal key={founder.name} delay={i * 0.1}>
              <div className="relative aspect-[646/560] overflow-hidden bg-[#c9c9cc]">
                <Image
                  src={founder.image}
                  alt={`${founder.name}, ${founder.role}`}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
              <p className="mt-4 text-base">{founder.name}</p>
              <p className="text-muted text-sm">{tr("ceo")}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mx-auto mt-14 max-w-[960px] text-center text-base leading-relaxed">
          {tr("behind")}
        </Reveal>
      </section>

      <section className="relative mt-20 overflow-hidden bg-[#ececee] md:mt-[120px]">
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-1/2 bg-[url('/brand/pattern-band.png')] bg-[length:900px_auto] opacity-20"
        />
        <div className="relative mx-auto grid max-w-[2400px] items-center md:grid-cols-2">
          <Reveal className="px-4 py-16 md:py-0 md:pr-10 md:pl-[100px]">
            <h2 className="font-display text-[clamp(1.75rem,2.6vw,2.5rem)] leading-tight font-bold">
              {tr("presence")}
            </h2>
            <p className="mt-4 max-w-[480px] text-base leading-relaxed">{tr("presenceBody")}</p>
            <ButtonLink href="/shop" className="mt-6 w-full rounded-lg sm:w-[420px]">
              {tr("discover")}
            </ButtonLink>
          </Reveal>
          <div className="relative aspect-[4/3] md:aspect-auto md:h-[580px]">
            <Image
              src="/images/pages/story-banner.jpg"
              alt="A model in a white bucket hat and white hoodie"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-right"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
