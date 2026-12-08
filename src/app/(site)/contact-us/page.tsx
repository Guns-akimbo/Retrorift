import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Mail, MapPin } from "lucide-react";
import { PhotoHero } from "@/components/pages/page-heroes";
import { ContactForm } from "@/components/pages/contact-form";
import { Reveal } from "@/components/ui/reveal";
import { STORE } from "@/data/site";
import { ByLocale } from "@/components/ui/by-locale";
import { T } from "@/components/ui/t";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Get in touch with Retrorift about an order, a return, wholesale or anything else. Send us a message and we'll reply.",
  path: "/contact-us",
});

function InfoCard({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof Mail;
  label: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-lilac flex items-center gap-4 rounded-lg border border-[#c7b5f8] px-5 py-8 md:px-6">
      <span className="text-brand grid size-10 shrink-0 place-items-center rounded border border-[#8f72e8]">
        <Icon className="size-5" strokeWidth={1.5} />
      </span>
      <div>
        <p className="text-brand text-sm">{label}</p>
        <div className="mt-1 text-lg leading-snug text-[#2c1a6b] md:text-[18px]">{children}</div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      <PhotoHero
        title={<ByLocale en="CONTACT US" fr="NOUS CONTACTER" es="CONTÁCTANOS" />}
        intro={
          <ByLocale
            en="Have a question, need assistance, or just want to say hello? We're always happy to hear from you. Reach out, and let's make your experience with us a great one."
            fr="Une question, besoin d’aide ou simplement envie de dire bonjour ? Nous sommes toujours ravis d’avoir de vos nouvelles. Écrivez-nous, et faisons de votre expérience avec nous un vrai plaisir."
            es="¿Tienes una pregunta, necesitas ayuda o solo quieres saludar? Siempre nos alegra saber de ti. Escríbenos y hagamos que tu experiencia con nosotros sea genial."
          />
        }
        image="/images/pages/contact-hero.jpg"
        alt="A smiling customer support agent wearing a headset at her desk"
      />
      <div className="mx-auto grid max-w-[2400px] gap-12 px-4 py-16 md:grid-cols-2 md:gap-[100px] md:px-[60px] md:py-[128px]">
        <Reveal className="space-y-6 md:max-w-[506px]">
          <InfoCard icon={MapPin} label={<T k="contact.storeLocation" />}>
            <a
              href={STORE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              {STORE.addressLines.join(" ")}
            </a>
          </InfoCard>
          <InfoCard icon={Mail} label={<T k="contact.emailUs" />}>
            <a href={`mailto:${STORE.email}`} className="break-all hover:underline">
              {STORE.email}
            </a>
          </InfoCard>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mb-6 text-2xl">
            <T k="contact.support" />
          </h2>
          <ContactForm />
        </Reveal>
      </div>
    </>
  );
}
