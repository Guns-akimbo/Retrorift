import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { storeSchema } from "@/lib/schema";
import Image from "@/components/ui/img";
import { ExternalLink } from "lucide-react";
import { PhotoHero } from "@/components/pages/page-heroes";
import { Reveal } from "@/components/ui/reveal";
import { STORE } from "@/data/site";
import { ByLocale } from "@/components/ui/by-locale";
import { T } from "@/components/ui/t";

export const metadata: Metadata = pageMetadata({
  title: "Store Locator",
  description:
    "Visit the Retrorift store at Landmark Towers, Victoria Island Annex, Lagos. Opening hours, directions and how to reach us.",
  path: "/store-locator",
});

export default function StoreLocatorPage() {
  return (
    <>
      <JsonLd data={storeSchema()} />
      <PhotoHero
        title={<ByLocale en="Store Locator" fr="Trouver la boutique" es="Encuentra la tienda" />}
        intro={
          <ByLocale
            en="We'd love to see you in store."
            fr="Nous serions ravis de vous accueillir en boutique."
            es="Nos encantaría verte en la tienda."
          />
        }
        image="/images/pages/store-hero.jpg"
        alt="Inside the Retrorift store: rails of hoodies and sweatshirts"
      />
      <div className="mx-auto max-w-[2400px] px-4 py-16 md:px-[60px] md:py-[100px]">
        <Reveal>
          <h2 className="font-display text-[clamp(1.75rem,2.8vw,2.25rem)] font-bold">
            <T k="store.name" />
          </h2>
          <a
            href={STORE.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative mt-4 block aspect-[4/3] overflow-hidden sm:aspect-[1312/490]"
          >
            <Image
              src="/images/pages/store-map.jpg"
              alt=""
              fill
              sizes="(min-width: 1440px) 1312px, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
            {/* The link is named by this translated text; the map image is decorative */}
            <span className="sr-only">
              <T k="store.openMapsAria" />
            </span>
            <span
              aria-hidden
              className="text-ink absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium shadow-md"
            >
              <T k="store.openMaps" /> <ExternalLink className="size-4" />
            </span>
          </a>
        </Reveal>
        <Reveal className="mt-10 flex flex-col gap-6 sm:flex-row sm:gap-0">
          <address className="text-base leading-snug not-italic sm:border-r sm:border-[#c7b5f8] sm:pr-9">
            {STORE.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <div className="sm:pl-9">
            <p>
              <T k="store.days" />
            </p>
            <p className="text-brand">
              {/* Same hours as STORE.hours.time, in each language's usual format */}
              <ByLocale en={STORE.hours.time} fr="9 h – 19 h" es="9:00 – 19:00" />
            </p>
          </div>
        </Reveal>
      </div>
    </>
  );
}
