import { EnglishOnlyNote } from "@/components/ui/english-only-note";
import Image from "@/components/ui/img";
import { Reveal } from "@/components/ui/reveal";

// The three page-top styles used across the Figma pages.

/** Big two-tone title on light lilac, e.g. "OUR STORY", "MAKE IT LAST.", "The Blog". */
export function PageTitle({
  lead,
  accent,
  intro,
  uppercase = true,
}: {
  lead: string;
  accent: string;
  intro?: string;
  uppercase?: boolean;
}) {
  return (
    <div className="bg-mist">
      <Reveal className="mx-auto max-w-[1600px] px-4 pt-10 pb-8 md:px-[96px] md:pt-[62px] md:pb-9">
        <h1
          className={`font-display text-[clamp(2.25rem,4.4vw,3.5rem)] leading-none font-extrabold ${uppercase ? "uppercase" : ""}`}
        >
          {lead} <span className="text-gradient">{accent}</span>
        </h1>
        {intro && <p className="mt-3 max-w-[600px] text-base md:text-xl">{intro}</p>}
        <EnglishOnlyNote className="mt-4 bg-white" />
      </Reveal>
    </div>
  );
}

/** Full-width photo with a dark wash and centred white title (Contact, Store Locator). */
export function PhotoHero({
  title,
  intro,
  image,
  alt,
}: {
  title: string;
  intro: string;
  image: string;
  alt: string;
}) {
  return (
    <section className="relative isolate flex min-h-[340px] items-center justify-center overflow-hidden px-4 py-20 text-center text-white md:h-[485px]">
      <Image src={image} alt={alt} fill priority sizes="100vw" className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-black/45" />
      <Reveal className="max-w-[680px]">
        <h1 className="font-display text-[clamp(2rem,4.5vw,2.75rem)] leading-tight font-bold">
          {title}
        </h1>
        <p className="mt-3 text-lg leading-snug md:text-[20px]">{intro}</p>
        <EnglishOnlyNote className="mt-4" />
      </Reveal>
    </section>
  );
}

/** Purple band with the faint brand pattern (FAQ and the policy pages). */
export function PatternHero({
  title,
  intro,
  tall = false,
}: {
  title: string;
  intro?: string;
  tall?: boolean;
}) {
  return (
    <section
      className={`bg-brand relative isolate flex items-center justify-center overflow-hidden px-4 py-20 text-center text-white md:py-[150px] ${tall ? "md:min-h-[553px] md:pt-[190px]" : ""}`}
      style={{
        backgroundImage:
          "radial-gradient(circle at 85% 0%, #5f22f0 0, transparent 40%), radial-gradient(circle at 0% 100%, #6a35f1 0, transparent 35%)",
      }}
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[url('/brand/pattern-band.png')] bg-[length:740px_auto] opacity-[0.08] mix-blend-screen"
      />
      <Reveal>
        <h1 className="font-display mx-auto max-w-[900px] text-[clamp(2rem,5vw,3.5rem)] leading-tight font-bold [text-wrap:balance]">
          {title}
        </h1>
        {intro && <p className="mx-auto mt-3 max-w-[620px] text-base md:text-lg">{intro}</p>}
        <EnglishOnlyNote className="mt-4" />
      </Reveal>
    </section>
  );
}
