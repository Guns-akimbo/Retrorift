import { STORE, SOCIAL_LINKS } from "@/data/site";
import { SITE, absoluteUrl } from "@/lib/seo";

// schema.org objects shared by several pages.

// Placeholder profile links (bare domains) are left out until the real ones are set
const profiles = SOCIAL_LINKS.map((s) => s.href).filter(
  (href) => new URL(href).pathname.replace(/\//g, "") !== "",
);

export const organizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": absoluteUrl("/#organization"),
  name: SITE.name,
  url: SITE.url,
  logo: absoluteUrl("/brand/logo.png"),
  slogan: SITE.tagline,
  email: STORE.email,
  ...(profiles.length ? { sameAs: profiles } : {}),
});

export const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": absoluteUrl("/#website"),
  name: SITE.name,
  url: SITE.url,
  inLanguage: "en-NG",
  publisher: { "@id": absoluteUrl("/#organization") },
});

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

/** The physical shop, from the Store Locator page */
export const storeSchema = () => ({
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  "@id": absoluteUrl("/store-locator#store"),
  name: STORE.name,
  url: absoluteUrl("/store-locator"),
  image: absoluteUrl(SITE.ogImage),
  email: STORE.email,
  parentOrganization: { "@id": absoluteUrl("/#organization") },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Landmark Towers, Plot 5B, Water Corporation Road",
    addressLocality: "Victoria Island Annex, Lagos",
    addressRegion: "Lagos",
    addressCountry: "NG",
  },
  // From the Store Locator page: Monday to Saturday, 9am to 7pm
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "19:00",
    },
  ],
  hasMap: STORE.mapsUrl,
});
