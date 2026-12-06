import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageTitle } from "@/components/pages/page-heroes";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = { title: "Sustainability | Retrorift" };

// No Figma design exists for this page; it follows the Our Story / Product Care layout.
// CONFIRM: every statement about how Retrorift makes and packs its clothes, before launch.

const PILLARS = [
  {
    number: "01",
    title: "Made to last",
    text: "The most sustainable garment is the one you keep wearing. We choose fabrics and construction that hold their shape and colour wash after wash, and cuts that outlive the trend cycle.",
    image: "/images/home/ws-sweatpants.jpg",
    alt: "Close-up of folded sweatpants in cream, grey, brown and black",
  },
  {
    number: "02",
    title: "Small drops, not mountains of stock",
    text: "We release considered collections in small runs instead of flooding the rails with new stock every week. Less overproduction means less waste, and every piece is worth owning.",
    image: "/images/home/tracksuit-product.jpg",
    alt: "A brown and a black hoodie-and-sweatpant set side by side",
  },
  {
    number: "03",
    title: "Lighter packaging",
    text: "We're moving our packaging to recyclable and reusable materials and cutting single-use plastic wherever we can, without letting your order arrive damaged.",
    image: "/images/pages/care-store.jpg",
    alt: "Neatly folded sweatshirts stacked on a wooden shelf",
  },
  {
    number: "04",
    title: "Care that extends life",
    text: "How you wash, dry and store clothes decides how long they last. Our Product Care guide shows the small habits that keep pieces looking new for longer.",
    image: "/images/pages/care-air-dry.jpg",
    alt: "Clothes air-drying on a wooden rail in a bright room",
    link: { label: "Read the care guide", href: "/product-care" },
  },
];

const WORKING_ON = [
  "Publishing where our fabrics come from and who makes our clothes",
  "Switching every mailer and swing tag to recyclable or reusable materials",
  "Offering repairs for seams, drawcords and zips, so a small fault doesn't end a garment's life",
  "Finding a partner to take back pieces you no longer wear",
];

const YOUR_PART = [
  { title: "Wash less, wash cool", text: "Most pieces don't need a wash after every wear." },
  { title: "Skip the dryer", text: "Air-drying protects shape and saves energy." },
  { title: "Repair before replacing", text: "A loose seam or drawcord is an easy fix." },
  { title: "Pass it on", text: "Swap, gift or donate what you've stopped wearing." },
];

const container = "mx-auto max-w-[1440px] px-4 md:px-[60px]";

export default function SustainabilityPage() {
  return (
    <div className="bg-mist">
      <PageTitle
        lead="Wear it"
        accent="longer."
        intro="Fewer, better pieces, made to be worn for years, not weeks."
      />

      <div className="relative aspect-[4/3] md:aspect-[1440/640]">
        <Image
          src="/images/home/ws-hoodies.png"
          alt="Hoodies in black, tan, olive and cream laid together"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <Reveal className="mx-auto max-w-[900px] px-4 py-16 text-center md:py-24">
        <p className="font-display text-[clamp(1.5rem,2.6vw,2.25rem)] leading-snug font-bold">
          Streetwear moves fast. Our clothes don&apos;t have to.{" "}
          <span className="text-brand">We design for the long run.</span>
        </p>
        <p className="mx-auto mt-5 max-w-[640px] text-base leading-relaxed md:text-lg">
          Fashion is one of the world&apos;s most wasteful industries. We can&apos;t fix that alone,
          but we can make fewer things, make them well and help you keep them going.
        </p>
      </Reveal>

      <section className={`${container} space-y-16 md:space-y-24`}>
        {PILLARS.map((pillar, i) => (
          <Reveal key={pillar.title} className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
            <div
              className={`group relative aspect-[4/3] overflow-hidden ${i % 2 ? "md:order-2" : ""}`}
            >
              <Image
                src={pillar.image}
                alt={pillar.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
            </div>
            <div className="max-w-[480px]">
              <p className="font-display text-brand text-sm font-bold">{pillar.number}</p>
              <h2 className="font-display mt-2 text-[clamp(1.5rem,2.4vw,2rem)] leading-tight font-bold">
                {pillar.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed">{pillar.text}</p>
              {pillar.link && (
                <Link
                  href={pillar.link.href}
                  className="text-brand group/link mt-5 inline-flex items-center gap-1.5 font-medium"
                >
                  {pillar.link.label}
                  <ArrowRight className="size-4 transition-transform group-hover/link:translate-x-1" />
                </Link>
              )}
            </div>
          </Reveal>
        ))}
      </section>

      <section
        className="bg-brand mt-20 text-white md:mt-[120px]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 85% 20%, #5f22f0 0, transparent 40%), radial-gradient(circle at 10% 90%, #8a5ff5 0, transparent 40%)",
        }}
      >
        <div
          className={`${container} grid gap-10 py-16 md:grid-cols-[1fr_1.3fr] md:gap-20 md:py-24`}
        >
          <Reveal>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-bold">
              What we&apos;re working on
            </h2>
            <p className="mt-4 max-w-[420px] text-base leading-relaxed text-white/85">
              We&apos;re a young brand and we&apos;d rather be honest than make big claims. These
              are the next steps we&apos;re taking. We&apos;ll report progress on this page.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ol className="divide-y divide-white/20 border-y border-white/20">
              {WORKING_ON.map((item, i) => (
                <li key={item} className="flex gap-5 py-5">
                  <span className="font-display text-sm font-bold text-white/60">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-base md:text-lg">{item}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className={`${container} py-16 md:py-24`}>
        <Reveal>
          <h2 className="font-display text-[clamp(1.75rem,2.8vw,2.5rem)] font-bold">Your part</h2>
          <p className="mt-2 text-base md:text-lg">Small habits that make a real difference.</p>
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {YOUR_PART.map((tip, i) => (
            <Reveal key={tip.title} delay={i * 0.06}>
              <div className="h-full rounded-xl bg-white p-6 transition-transform duration-300 hover:-translate-y-1">
                <span className="bg-lilac font-display text-brand grid size-10 place-items-center rounded-full text-sm font-bold">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-semibold">{tip.title}</h3>
                <p className="mt-1 text-sm leading-relaxed">{tip.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#ececee]">
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-1/2 bg-[url('/brand/pattern-band.png')] bg-[length:900px_auto] opacity-20"
        />
        <div className="relative mx-auto grid max-w-[1440px] items-center md:grid-cols-2">
          <Reveal className="px-4 py-16 md:py-0 md:pr-10 md:pl-[100px]">
            <h2 className="font-display text-[clamp(1.75rem,2.6vw,2.5rem)] leading-tight font-bold">
              Got an idea or a question?
            </h2>
            <p className="mt-4 max-w-[460px] text-base leading-relaxed">
              We&apos;re still learning, and we&apos;d love to hear how we can do better, whether
              it&apos;s about fabrics, packaging or what happens to clothes at the end of their
              life.
            </p>
            <ButtonLink href="/contact-us" className="mt-6 w-full rounded-lg sm:w-[420px]">
              Talk to us
            </ButtonLink>
          </Reveal>
          <div className="relative aspect-[4/3] md:aspect-auto md:h-[560px]">
            <Image
              src="/images/home/one-pair.png"
              alt="A model carrying an armful of sweatpants and hoodies"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-[50%_30%]"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
