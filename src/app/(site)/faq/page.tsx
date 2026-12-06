import type { Metadata } from "next";
import { nodeText, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import Link from "next/link";
import { PatternHero } from "@/components/pages/page-heroes";
import { Accordion, type AccordionItem } from "@/components/pages/accordion";
import { StillQuestions } from "@/components/pages/still-questions";
import { Reveal } from "@/components/ui/reveal";
import { POLICY } from "@/data/site";

export const metadata: Metadata = pageMetadata({
  title: "FAQ",
  description:
    "Answers to common questions about Retrorift orders, delivery across Nigeria, sizing, returns, exchanges and payments.",
  path: "/faq",
});

const linkClass = "text-brand underline underline-offset-4";

const QUESTIONS: AccordionItem[] = [
  {
    question: "What is Retrorift?",
    answer:
      "Retrorift is a Lagos streetwear brand. We make hoodies, sweatpants, tees and statement pieces for people who dress to be seen: no basic fits, no playing safe.",
  },
  {
    question: "How can I place my order?",
    answer: (
      <>
        Pick your piece in the{" "}
        <Link href="/shop" className={linkClass}>
          shop
        </Link>
        , choose your size and colour, and add it to your bag. When you&apos;re ready, open the bag,
        check out and pay. You&apos;ll get an email confirming your order straight away.
      </>
    ),
  },
  {
    question: "How long does delivery take?",
    answer: (
      <>
        We offer {POLICY.lagosDelivery} delivery within Lagos; the rest of Nigeria usually takes{" "}
        {POLICY.nationwideDelivery} after your order is processed. See{" "}
        <Link href="/shipping-details" className={linkClass}>
          shipping details
        </Link>{" "}
        for more.
      </>
    ),
  },
  {
    question: "How do I track my order?",
    answer: (
      <>
        Use{" "}
        <Link href="/track-order" className={linkClass}>
          Track order
        </Link>{" "}
        at the top of any page with the order number from your confirmation email.
      </>
    ),
  },
  {
    question: "Can I return or exchange an item?",
    answer: (
      <>
        Yes. Unworn items with their tags on can be returned or exchanged within{" "}
        {POLICY.returnWindowDays} days of delivery. Start one on our{" "}
        <Link href="/returns-exchanges" className={linkClass}>
          returns page
        </Link>
        .
      </>
    ),
  },
  {
    question: "How do I find my size?",
    answer:
      "Every product page has a size guide with body measurements. Most of our hoodies and sweatpants are cut oversized, so size down if you prefer a closer fit.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "All the ways you can pay are shown at checkout. Payments go through a secure payment provider; we never see or store your full card details.",
  },
  {
    question: "Can I visit a physical store?",
    answer: (
      <>
        Yes, our Lagos store is open Monday to Saturday. Find the address and opening hours on the{" "}
        <Link href="/store-locator" className={linkClass}>
          store locator
        </Link>
        .
      </>
    ),
  },
  {
    question: "Do you sell wholesale?",
    answer: (
      <>
        We do. Buying more gets you more value. Tell us what you need on the{" "}
        <Link href="/wholesale" className={linkClass}>
          wholesale page
        </Link>{" "}
        and we&apos;ll send you a quote.
      </>
    ),
  },
];

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: QUESTIONS.map((q) => ({
            "@type": "Question",
            name: nodeText(q.question),
            acceptedAnswer: { "@type": "Answer", text: nodeText(q.answer) },
          })),
        }}
      />
      <PatternHero
        title="Frequently Asked Questions"
        intro="Quick answers about orders, delivery, returns and sizing."
      />
      <div className="mx-auto max-w-[1300px] px-4 py-14 md:px-[100px] md:py-[120px]">
        <Reveal>
          <Accordion items={QUESTIONS} />
        </Reveal>
        <StillQuestions />
      </div>
    </>
  );
}
