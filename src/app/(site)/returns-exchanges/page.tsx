import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { LegalDocument } from "@/components/pages/legal-document";
import { ReturnStarter } from "@/components/pages/return-starter";
import { ByLocale } from "@/components/ui/by-locale";
import { LEGAL_LAST_UPDATED, RETURNS_DOC } from "@/data/legal";
import { localDate } from "@/i18n/content/dates";
import { RETURNS_DOC_FR } from "@/i18n/content/legal.fr";
import { RETURNS_DOC_ES } from "@/i18n/content/legal.es";
import type { Locale } from "@/i18n/locales";

export const metadata: Metadata = pageMetadata({
  title: "Returns & Exchanges",
  description:
    "How to return or exchange a Retrorift order within 7 days of delivery, and how refunds work.",
  path: "/returns-exchanges",
});

const COPY: Record<
  Locale,
  {
    title: string;
    updated: string;
    faqBefore: string;
    faqLink: string;
    makeReturn: string;
    makeReturnIntro: string;
    button: string;
  }
> = {
  en: {
    title: "Returns & Exchanges",
    updated: "Last updated",
    faqBefore: "For more information, please visit our",
    faqLink: "FAQ page",
    makeReturn: "Make your return",
    makeReturnIntro: "Have your order number and email address ready to initiate your return.",
    button: "Make a Return",
  },
  fr: {
    title: "Retours et échanges",
    updated: "Dernière mise à jour ",
    faqBefore: "Pour en savoir plus, consultez notre",
    faqLink: "page FAQ",
    makeReturn: "Faire votre retour",
    makeReturnIntro:
      "Munissez-vous de votre numéro de commande et de votre adresse e-mail pour lancer votre retour.",
    button: "Faire un retour",
  },
  es: {
    title: "Devoluciones y cambios",
    updated: "Última actualización",
    faqBefore: "Para más información, visita nuestra",
    faqLink: "página de preguntas frecuentes",
    makeReturn: "Haz tu devolución",
    makeReturnIntro:
      "Ten a mano tu número de pedido y tu correo electrónico para iniciar la devolución.",
    button: "Hacer una devolución",
  },
};

const DOCS = { en: RETURNS_DOC, fr: RETURNS_DOC_FR, es: RETURNS_DOC_ES };

function Returns({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  return (
    <LegalDocument
      title={c.title}
      lastUpdatedLabel={c.updated}
      lastUpdated={localDate(LEGAL_LAST_UPDATED, locale)}
      blocks={DOCS[locale]}
      slots={{
        faq: (
          <p className="pt-8 font-semibold">
            {c.faqBefore}{" "}
            <Link href="/faq" className="text-brand underline underline-offset-4">
              {c.faqLink}
            </Link>
            .
          </p>
        ),
        "make-return": (
          <div className="bg-lilac my-12 flex flex-col items-center rounded-sm px-6 py-14 text-center md:py-[72px]">
            <h2 className="font-display text-lg font-bold uppercase md:text-xl">{c.makeReturn}</h2>
            <p className="mt-2 text-sm md:text-base">{c.makeReturnIntro}</p>
            <ReturnStarter
              label={c.button}
              className="mt-6 h-[42px] w-full max-w-[380px] rounded-lg"
            />
          </div>
        ),
      }}
    />
  );
}

export default function ReturnsPage() {
  return (
    <ByLocale
      en={<Returns locale="en" />}
      fr={<Returns locale="fr" />}
      es={<Returns locale="es" />}
    />
  );
}
