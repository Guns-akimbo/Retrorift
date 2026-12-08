import type { Metadata } from "next";
import { nodeText, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { PatternHero } from "@/components/pages/page-heroes";
import { Accordion } from "@/components/pages/accordion";
import { StillQuestions } from "@/components/pages/still-questions";
import { Reveal } from "@/components/ui/reveal";
import { ByLocale } from "@/components/ui/by-locale";
import { FAQ } from "@/i18n/content/faq";

export const metadata: Metadata = pageMetadata({
  title: "FAQ",
  description:
    "Answers to common questions about Retrorift orders, delivery across Nigeria, sizing, returns, exchanges and payments.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      {/* Search engines get the English questions */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ.en.map((q) => ({
            "@type": "Question",
            name: nodeText(q.question),
            acceptedAnswer: { "@type": "Answer", text: nodeText(q.answer) },
          })),
        }}
      />
      <PatternHero
        title={
          <ByLocale
            en="Frequently Asked Questions"
            fr="Questions fréquentes"
            es="Preguntas frecuentes"
          />
        }
        intro={
          <ByLocale
            en="Quick answers about orders, delivery, returns and sizing."
            fr="Des réponses rapides sur les commandes, la livraison, les retours et les tailles."
            es="Respuestas rápidas sobre pedidos, envíos, devoluciones y tallas."
          />
        }
      />
      <div className="mx-auto max-w-[1300px] px-4 py-14 md:px-[100px] md:py-[120px]">
        <Reveal>
          <ByLocale
            en={<Accordion items={FAQ.en} />}
            fr={<Accordion items={FAQ.fr} />}
            es={<Accordion items={FAQ.es} />}
          />
        </Reveal>
        <StillQuestions />
      </div>
    </>
  );
}
