import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PatternHero } from "@/components/pages/page-heroes";
import { Reveal } from "@/components/ui/reveal";
import { ByLocale } from "@/components/ui/by-locale";
import { SHIPPING_COPY, type ShippingCopy } from "@/i18n/content/shipping";

export const metadata: Metadata = pageMetadata({
  title: "Shipping, Deliveries & Pick Ups",
  description:
    "Retrorift delivery times and fees: same-day or next-day in Lagos, 3–5 working days across the rest of Nigeria, and store pick-up.",
  path: "/shipping-details",
});

// Built from the Figma "Shipping Details" frame (662:10538) with the design's copy.
// Fixed slips in the design text: "M.O.T is not responsible" → "Retrorift is not responsible",
// and a stray "y pick-up information." at the end of the customs paragraph.

const SUPPORT_EMAIL = "support@retrorift.com"; // as written in the design

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal className="space-y-4">
      <h3 className="text-2xl md:text-[20px]">{title}</h3>
      <div className="space-y-3 text-base leading-relaxed md:text-xl md:leading-snug">
        {children}
      </div>
    </Reveal>
  );
}

const sectionTitle = "font-display font-bold uppercase text-black";

function Shipping({ c }: { c: ShippingCopy }) {
  return (
    <>
      <PatternHero title={c.title} tall />

      <div className="mx-auto max-w-[2400px] space-y-14 px-4 py-14 md:px-[60px] md:py-[62px]">
        <section className="space-y-10 md:space-y-[53px]">
          <h2 className={`${sectionTitle} text-2xl md:text-[28px]`}>{c.processing}</h2>
          <Group title={c.available.title}>
            {c.available.paras.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </Group>
          <Group title={c.preorder.title}>
            {c.preorder.paras.map((text) => (
              <p key={text}>{text}</p>
            ))}
            {c.preorder.collab.map((text, i) => (
              <p key={text} className={i === 0 ? "pt-3" : undefined}>
                {text}
              </p>
            ))}
          </Group>
        </section>

        <section className="space-y-10 md:space-y-11">
          <h2 className={`${sectionTitle} text-xl md:text-2xl`}>{c.delivery}</h2>
          <Group title={c.local.title}>
            <p className="font-medium">{c.local.pickupTitle}</p>
            <p>{c.local.pickupText}</p>
            <p>
              <Link href="/store-locator" className="text-brand underline underline-offset-4">
                {c.local.storeLink}
              </Link>
            </p>
            <p className="pt-3 font-medium">{c.local.localTitle}</p>
            <p className="font-medium">{c.local.lagosTitle}</p>
            <p>{c.local.lagosText}</p>
            <p className="pt-3 font-medium">{c.local.outsideTitle}</p>
            <p>{c.local.outsideText}</p>
          </Group>
          <Group title={c.intl.title}>
            <p>{c.intl.intro}</p>
            <p className="pt-3 font-medium">{c.intl.customsTitle}</p>
            {c.intl.customs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </Group>
        </section>

        <Reveal className="space-y-2">
          <h2 className="font-display text-xl font-bold text-black md:text-2xl">{c.costs.title}</h2>
          <p className="text-base leading-relaxed md:text-xl md:leading-snug">{c.costs.text}</p>
        </Reveal>

        <Reveal className="space-y-2">
          <h2 className={`${sectionTitle} text-xl md:text-2xl`}>{c.support.title}</h2>
          <h3 className="text-2xl md:text-[20px]">{c.support.subtitle}</h3>
          <div className="space-y-1 text-base leading-relaxed md:text-xl md:leading-snug">
            <p>{c.support.notice}</p>
            <p>
              {c.support.contactBefore}{" "}
              <a href={`mailto:${SUPPORT_EMAIL}`} className="underline underline-offset-4">
                {SUPPORT_EMAIL}
              </a>
              .
            </p>
            <p>{c.support.orderNumber}</p>
          </div>
        </Reveal>
      </div>
    </>
  );
}

export default function ShippingPage() {
  return (
    <ByLocale
      en={<Shipping c={SHIPPING_COPY.en} />}
      fr={<Shipping c={SHIPPING_COPY.fr} />}
      es={<Shipping c={SHIPPING_COPY.es} />}
    />
  );
}
