import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "@/components/ui/img";
import { PatternHero } from "@/components/pages/page-heroes";
import { FramedPhoto } from "@/components/pages/framed-photo";
import { Reveal } from "@/components/ui/reveal";
import { ByLocale } from "@/components/ui/by-locale";
import { SUSTAINABILITY_COPY, type SustainabilityCopy } from "@/i18n/content/sustainability";

export const metadata: Metadata = pageMetadata({
  title: "Sustainability",
  description:
    "How Retrorift thinks about sustainability: making pieces that last and buying less, but better.",
  path: "/sustainability",
});

// Built from the Figma "Sustainability" frame (660:9432); copy is the design's text.
// The design said "At Kai," in the third paragraph, which reads as a leftover from another
// brand, so it says "At Retrorift" here.

const grey = "bg-[#eaebee]"; // the design's 80% white over grey #989AAB
const container = "mx-auto max-w-[2400px] px-4 md:px-[100px]";

function Sustainability({ c }: { c: SustainabilityCopy }) {
  return (
    <>
      <PatternHero title={c.title} tall />

      <Reveal className="mx-auto max-w-[2400px] space-y-3 px-4 py-14 text-lg leading-snug md:px-[58px] md:py-[77px] md:text-2xl">
        {c.intro.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </Reveal>

      <section className={grey}>
        <div className="mx-auto grid max-w-[2400px] items-center gap-8 px-4 py-14 md:grid-cols-[766fr_614fr] md:px-[30px] md:py-[68px]">
          <Reveal>
            <Image
              src="/images/pages/sus-pillars-wheel.png"
              alt={c.wheelAlt}
              width={1319}
              height={1193}
              sizes="(min-width: 768px) 53vw, 100vw"
              className="h-auto w-full"
            />
          </Reveal>
          <Reveal delay={0.1} className="max-w-[487px] md:max-w-[614px]">
            <h2 className="font-display text-[clamp(1.5rem,2.3vw,2rem)] font-bold">
              {c.performanceTitle}
            </h2>
            <div className="mt-6 max-w-[487px] space-y-6 text-lg leading-snug md:mt-8 md:text-2xl">
              {c.performance.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <FramedPhoto src="/images/pages/sus-photo.jpg" alt={c.photoAlt} />

      <section className={grey}>
        <Reveal className={`${container} space-y-5 py-14 md:py-20`}>
          <h2 className="font-display text-[clamp(1.5rem,2.3vw,2rem)] font-bold">{c.careTitle}</h2>
          <p className="max-w-[1000px] text-lg leading-snug md:text-2xl">{c.careText}</p>
        </Reveal>
      </section>

      <section>
        <Reveal className={`${container} space-y-5 py-14 md:py-20`}>
          <h2 className="font-display text-[clamp(1.5rem,2.3vw,2rem)] font-bold">
            {c.communityTitle}
          </h2>
          <p className="max-w-[1000px] text-lg leading-snug md:text-2xl">{c.communityText}</p>
        </Reveal>
      </section>

      <section className="relative overflow-hidden bg-[#7f51f3] text-white md:h-[663px]">
        <div className="relative aspect-[16/10] md:absolute md:inset-0 md:aspect-auto">
          <Image
            src="/images/pages/sus-ceo.jpg"
            alt={c.ceoAlt}
            fill
            sizes="100vw"
            className="object-cover object-[75%_20%]"
          />
          <div
            className="absolute inset-0 hidden md:block"
            style={{
              backgroundImage:
                "linear-gradient(90.8deg, #7f51f3 16%, rgba(127,81,243,0.8) 48%, rgba(127,81,243,0.5) 59%, rgba(127,81,243,0.23) 68%, rgba(127,81,243,0) 83%)",
            }}
          />
        </div>
        <Reveal className="relative px-4 py-12 md:absolute md:top-[223px] md:left-[111px] md:p-0">
          <blockquote className="font-display max-w-[635px] text-xl leading-snug font-semibold md:text-2xl">
            {c.quote}
          </blockquote>
          <div className="mt-8 md:mt-10">
            <p className="text-2xl md:text-[20px]">Blessing Friday</p>
            <p className="text-lg md:text-xl">{c.ceoRole}</p>
            <p className="text-base">Retrorift</p>
          </div>
        </Reveal>
      </section>
    </>
  );
}

export default function SustainabilityPage() {
  return (
    <ByLocale
      en={<Sustainability c={SUSTAINABILITY_COPY.en} />}
      fr={<Sustainability c={SUSTAINABILITY_COPY.fr} />}
      es={<Sustainability c={SUSTAINABILITY_COPY.es} />}
    />
  );
}
