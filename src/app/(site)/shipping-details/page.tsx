import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PatternHero } from "@/components/pages/page-heroes";
import { Reveal } from "@/components/ui/reveal";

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
      <h3 className="text-2xl md:text-[28px]">{title}</h3>
      <div className="space-y-3 text-base leading-relaxed md:text-xl md:leading-snug">
        {children}
      </div>
    </Reveal>
  );
}

const sectionTitle = "font-display font-bold uppercase text-black";

export default function ShippingPage() {
  return (
    <>
      <PatternHero title="SHIPPING, DELIVERIES & PICK UPS" tall />

      <div className="mx-auto max-w-[1440px] space-y-14 px-4 py-14 md:px-[60px] md:py-[62px]">
        <section className="space-y-10 md:space-y-[53px]">
          <h2 className={`${sectionTitle} text-2xl md:text-[32px]`}>
            Processing Times &amp; Order Policy
          </h2>
          <Group title="Available Items">
            <p>
              Orders for in-stock items typically require 3–5 working days to process before
              dispatch. Please note that processing time is different from delivery time, which
              refers to the period it takes for your order to reach you after dispatch.
            </p>
            <p>
              Some products may require an additional 1–2 working days for processing. During sales,
              promotions, and periods of high order volume, processing may take 3–7 working days.
            </p>
            <p>Please note that weekends and public holidays are not counted as working days.</p>
          </Group>
          <Group title="Pre-Order Items">
            <p>
              Products labelled as Pre-Order typically require 7–14 working days to process. This
              additional time allows us to complete material sourcing, special fabrication, and
              other production techniques required for these items.
            </p>
            <p>
              Please remember that processing time is separate from delivery time. Weekends and
              public holidays are excluded from the processing period.
            </p>
            <p className="pt-3">
              For products created in collaboration with us and other brands, processing may take
              7–30 working days. This timeline accounts for material sourcing, specialised
              fabrication, and other production requirements involved in creating collaborative
              pieces.
            </p>
            <p>
              Processing time does not include delivery time. Weekends and public holidays are not
              counted as working days.
            </p>
          </Group>
        </section>

        <section className="space-y-10 md:space-y-11">
          <h2 className={`${sectionTitle} text-xl md:text-2xl`}>
            Delivery Times &amp; Shipping Policy
          </h2>
          <Group title="Local Orders">
            <p className="font-medium">1. In-Store Pick-Up</p>
            <p>
              Customers within Lagos can choose to collect their orders from our flagship store.
              Once your order is ready, you will receive an email and SMS notification with the
              necessary pick-up information.
            </p>
            <p>
              <Link href="/store-locator" className="text-brand underline underline-offset-4">
                View our store location here.
              </Link>
            </p>
            <p className="pt-3 font-medium">2. Local Deliveries</p>
            <p className="font-medium">Within Lagos:</p>
            <p>
              We offer same-day and next-day delivery within Lagos, depending on product
              availability and order readiness. Once your order has been dispatched, you will
              receive an email and SMS notification with your delivery details.
            </p>
            <p className="pt-3 font-medium">Outside Lagos (Within Nigeria):</p>
            <p>
              Deliveries to locations outside Lagos typically take 3–5 working days. You will
              receive an email and SMS notification with your delivery details once your order has
              been dispatched.
            </p>
          </Group>
          <Group title="International Orders">
            <p>
              International shipments typically arrive within 5–10 working days from the shipping
              date.
            </p>
            <p className="pt-3 font-medium">Customs Duties &amp; Taxes</p>
            <p>
              International orders may attract customs duties and taxes imposed by the destination
              country&apos;s authorities. These charges are determined by the importing country and
              cannot be calculated or included in your order total at checkout.
            </p>
            <p>
              For further information about applicable charges, we recommend contacting your local
              customs office.
            </p>
            <p>
              Please note that Retrorift is not responsible for customs duties, taxes, or delays
              arising from customs inspections and clearance procedures.
            </p>
          </Group>
        </section>

        <Reveal className="space-y-2">
          <h2 className="font-display text-xl font-bold text-black md:text-2xl">Shipping Costs</h2>
          <p className="text-base leading-relaxed md:text-xl md:leading-snug">
            Shipping fees vary depending on your delivery location. The applicable shipping cost
            will be calculated and displayed at checkout before you complete your purchase.
          </p>
        </Reveal>

        <Reveal className="space-y-2">
          <h2 className={`${sectionTitle} text-xl md:text-2xl`}>Customer Support</h2>
          <h3 className="text-2xl md:text-[28px]">Dispatch &amp; Delivery Notifications</h3>
          <div className="space-y-1 text-base leading-relaxed md:text-xl md:leading-snug">
            <p>
              You should receive a dispatch or delivery notification within the applicable
              processing and shipping timeframe.
            </p>
            <p>
              Should you fail to receive an update within the expected timeframe, please contact our
              support team at{" "}
              <a href={`mailto:${SUPPORT_EMAIL}`} className="underline underline-offset-4">
                {SUPPORT_EMAIL}
              </a>
              .
            </p>
            <p>Kindly include your order number in your email so we can assist you promptly.</p>
          </div>
        </Reveal>
      </div>
    </>
  );
}
