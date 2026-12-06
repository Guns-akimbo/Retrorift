import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Mail, MapPin } from "lucide-react";
import { PhotoHero } from "@/components/pages/page-heroes";
import { ContactForm } from "@/components/pages/contact-form";
import { Reveal } from "@/components/ui/reveal";
import { STORE } from "@/data/site";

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
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-lilac flex items-center gap-4 rounded-lg border border-[#c7b5f8] px-5 py-8 md:px-6">
      <span className="text-brand grid size-10 shrink-0 place-items-center rounded border border-[#8f72e8]">
        <Icon className="size-5" strokeWidth={1.5} />
      </span>
      <div>
        <p className="text-brand text-sm">{label}</p>
        <div className="mt-1 text-lg leading-snug text-[#2c1a6b] md:text-[22px]">{children}</div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      <PhotoHero
        title="CONTACT US"
        intro="Have a question, need assistance, or just want to say hello? We're always happy to hear from you. Reach out, and let's make your experience with us a great one."
        image="/images/pages/contact-hero.jpg"
        alt="A smiling customer support agent wearing a headset at her desk"
      />
      <div className="mx-auto grid max-w-[1440px] gap-12 px-4 py-16 md:grid-cols-2 md:gap-[100px] md:px-[60px] md:py-[128px]">
        <Reveal className="space-y-6 md:max-w-[506px]">
          <InfoCard icon={MapPin} label="Store Location">
            <a
              href={STORE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              {STORE.addressLines.join(" ")}
            </a>
          </InfoCard>
          <InfoCard icon={Mail} label="Email us">
            <a href={`mailto:${STORE.email}`} className="break-all hover:underline">
              {STORE.email}
            </a>
          </InfoCard>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mb-6 text-2xl">Customer Support</h2>
          <ContactForm />
        </Reveal>
      </div>
    </>
  );
}
