import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "@/components/ui/img";
import { PageTitle } from "@/components/pages/page-heroes";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";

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

const container = "mx-auto max-w-[1440px] px-4 md:px-[60px]";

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
      <PageTitle
        lead="Our"
        accent="Story"
        intro="No basic fits. No playing safe. Just streetwear made for those who know how to show up and stand out."
      />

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
        <blockquote className="text-lg leading-relaxed md:text-xl">
          &ldquo;Our modern-day hunger for more clothes and the latest trends, together with the
          premium we put on looking good, has undermined our self-esteem, our health, the
          environment, our finances, our morals – but we continue to be more ravenous than
          ever.&rdquo;
        </blockquote>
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
          <h2 className="font-display text-xl font-bold md:text-2xl">Sustainable Elegance</h2>
          <div className="mt-4 space-y-4 text-base leading-relaxed">
            <p>
              At Retrorift, we believe in creating fashion that feels as good as it looks. Our
              collections bring together timeless designs, quality craftsmanship and carefully
              selected fabrics to create pieces you&apos;ll love wearing again and again.
            </p>
            <p>
              From everyday essentials to statement pieces, every collection is curated to celebrate
              individuality, comfort and effortless style.
            </p>
          </div>
          <ButtonLink href="/shop" className="mt-8 w-full rounded-lg">
            Discover our collections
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
            Your style. Your rules. Your statement.
            <br />
            Built different. Worn loud.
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
            Fashion should inspire confidence, celebrate individuality, and make every person feel
            comfortable in their own style. We are committed to creating meaningful fashion
            experiences through quality, creativity, and timeless design.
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
          <h2 className="font-display text-xl font-bold md:text-2xl">Meet Our Founders</h2>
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
              <p className="text-muted text-sm">{founder.role}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mx-auto mt-14 max-w-[960px] text-center text-base leading-relaxed">
          Behind every fashion brand is a story, a vision, and a love for style that inspires
          everything it creates. For us, fashion is more than putting outfits together; it&apos;s
          about self-expression, confidence, creativity and finding joy in the little details that
          make every look unique.
        </Reveal>
      </section>

      <section className="relative mt-20 overflow-hidden bg-[#ececee] md:mt-[120px]">
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-1/2 bg-[url('/brand/pattern-band.png')] bg-[length:900px_auto] opacity-20"
        />
        <div className="relative mx-auto grid max-w-[1440px] items-center md:grid-cols-2">
          <Reveal className="px-4 py-16 md:py-0 md:pr-10 md:pl-[100px]">
            <h2 className="font-display text-[clamp(1.75rem,2.6vw,2.5rem)] leading-tight font-bold">
              Not just another fit.
              <br />
              It&apos;s a whole presence.
            </h2>
            <p className="mt-4 max-w-[480px] text-base leading-relaxed">
              We believe style is more than what you wear; it&apos;s an expression of who you are.
              Built around individuality, comfort and a love for street culture, we&apos;re creating
              pieces that let you show up, stand out and stay true to your own style.
            </p>
            <ButtonLink href="/shop" className="mt-6 w-full rounded-lg sm:w-[420px]">
              Discover our collections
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
