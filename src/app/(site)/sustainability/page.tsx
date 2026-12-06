import type { Metadata } from "next";
import Image from "next/image";
import { PatternHero } from "@/components/pages/page-heroes";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = { title: "Sustainability | Retrorift" };

// Built from the Figma "Sustainability" frame (660:9432); copy is the design's text.
// The design said "At Kai," in the third paragraph, which reads as a leftover from another
// brand, so it says "At Retrorift" here.

const grey = "bg-[#eaebee]"; // the design's 80% white over grey #989AAB
const container = "mx-auto max-w-[1440px] px-4 md:px-[100px]";

export default function SustainabilityPage() {
  return (
    <>
      <PatternHero title="Sustainability at Retrorift" tall />

      <Reveal className="mx-auto max-w-[1440px] space-y-3 px-4 py-14 text-lg leading-snug md:px-[58px] md:py-[77px] md:text-2xl">
        <p>
          We acknowledge that the fashion and textile industry is not inherently sustainable. In
          fact, the idea of a &ldquo;sustainable fashion brand&rdquo; can seem contradictory.
        </p>
        <p>
          Ideally, the most sustainable choice would be to stop producing new clothes altogether.
          However, we understand that this is not realistic. Fashion plays an important role in our
          everyday lives, and the textile industry is one of the largest industries in the world,
          providing livelihoods for millions of people.
        </p>
        <p>
          At Retrorift, we are committed to making continuous improvements by adopting more
          sustainable practices that reduce the environmental impact of our production and daily
          operations.
        </p>
        <p>
          We are always exploring better fabric options and more responsible production methods. Our
          journey involves constant learning, growth, and a commitment to doing better. Above all,
          we believe in being transparent and honest with our customers. We will never make
          misleading sustainability claims or use environmental responsibility as a marketing
          gimmick.
        </p>
      </Reveal>

      <section className={grey}>
        <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-4 py-14 md:grid-cols-[766fr_614fr] md:px-[30px] md:py-[68px]">
          <Reveal>
            <Image
              src="/images/pages/sus-pillars-wheel.png"
              alt="The pillars of a great fashion product: Style (does it align with the brand's aesthetic and current fashion trends?), Performance (does it deliver on quality, durability, comfort and value?) and Impact (does the material and production process minimise environmental impact and support responsible fashion?)"
              width={1319}
              height={1193}
              sizes="(min-width: 768px) 53vw, 100vw"
              className="h-auto w-full"
            />
          </Reveal>
          <Reveal delay={0.1} className="max-w-[487px] md:max-w-[614px]">
            <h2 className="font-display text-[clamp(1.5rem,2.3vw,2rem)] font-bold">
              Product Performance
            </h2>
            <div className="mt-6 max-w-[487px] space-y-6 text-lg leading-snug md:mt-8 md:text-2xl">
              <p>
                Every product from our brand is expected to meet customer expectations and comply
                with our Performance Standards for Raw Materials and Finished Products. These
                standards help ensure that products remain durable under different environmental
                conditions and that materials do not cause unwanted reactions during the
                manufacturing process.
              </p>
              <p>
                To maintain our high standards of craftsmanship, we use an internal framework called
                &ldquo;Style, Performance and Impact.&rdquo; This framework guides the development
                of every product across our brands while informing decisions about environmentally
                responsible materials and investments in material innovation.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="relative h-[360px] overflow-hidden bg-[#ddd8d8] md:h-[722px]">
        <Image
          src="/images/pages/sus-photo.jpg"
          alt="A model standing still while two people walk past in motion blur"
          fill
          sizes="100vw"
          className="object-cover object-top"
        />
        <div className="absolute inset-0 bg-black/10" />
        <div className="absolute inset-4 border border-[#b297f8] md:inset-x-[51px] md:inset-y-[44px]" />
      </div>

      <section className={grey}>
        <Reveal className={`${container} space-y-5 py-14 md:py-20`}>
          <h2 className="font-display text-[clamp(1.5rem,2.3vw,2rem)] font-bold">
            Creating Products with Care
          </h2>
          <p className="max-w-[1000px] text-lg leading-snug md:text-2xl">
            We are committed to exploring innovative materials and adopting more responsible
            production methods. Our approach focuses on reducing waste and pollution, extending the
            life of our products, and supporting practices that help protect and restore the natural
            environment.
          </p>
        </Reveal>
      </section>

      <section>
        <Reveal className={`${container} space-y-5 py-14 md:py-20`}>
          <h2 className="font-display text-[clamp(1.5rem,2.3vw,2rem)] font-bold">
            Supporting Our Communities
          </h2>
          <p className="max-w-[1000px] text-lg leading-snug md:text-2xl">
            We are committed to strengthening the communities where our employees live and work. We
            also strive to equip our supply chain partners with the resources, knowledge, and
            support they need to grow and thrive in the regions where we operate.
          </p>
        </Reveal>
      </section>

      <section className="relative overflow-hidden bg-[#7f51f3] text-white md:h-[663px]">
        <div className="relative aspect-[16/10] md:absolute md:inset-0 md:aspect-auto">
          <Image
            src="/images/pages/sus-ceo.jpg"
            alt="Blessing Friday, Chief Executive Officer of Retrorift, smiling in a burgundy suit"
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
            Through thoughtful design, innovative materials, and more responsible sourcing, we are
            bringing together timeless style and modern creativity to shape fashion that evolves
            with changing trends while staying true to our brand identity.
          </blockquote>
          <div className="mt-8 md:mt-10">
            <p className="text-2xl md:text-[28px]">Blessing Friday</p>
            <p className="text-lg md:text-xl">Chief Executive Officer</p>
            <p className="text-base">Retrorift</p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
