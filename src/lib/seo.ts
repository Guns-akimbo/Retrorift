import type { Metadata } from "next";
import { isValidElement, type ReactNode } from "react";

// Search and sharing settings. CONFIRM: set NEXT_PUBLIC_SITE_URL to the live domain before launch;
// canonical links, the sitemap and share cards all use it.
export const SITE = {
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://retrorift.com").replace(/\/$/, ""),
  name: "Retrorift",
  tagline: "Dress like you mean it.",
  description:
    "Retrorift is a Lagos streetwear brand: hoodies, sweatshirts, tees, joggers and statement sets for people who dress to be seen. Shop online with delivery across Nigeria.",
  locale: "en_NG",
  ogImage: "/og-default.jpg",
  themeColor: "#7f53f3",
} as const;

export const absoluteUrl = (path = "/") => `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;

/**
 * Metadata for one page: title, description, canonical link and share cards in one place.
 * `noindex` keeps private pages (checkout, order pages) out of search results.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
  imageAlt,
  noindex = false,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  noindex?: boolean;
  type?: "website" | "article";
}): Metadata {
  const images = [{ url: image ?? SITE.ogImage, alt: imageAlt ?? title }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      type,
      images,
      siteName: SITE.name,
      locale: SITE.locale,
    },
    twitter: { card: "summary_large_image", title, description, images: images.map((i) => i.url) },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}

/** Plain text of a React node, for structured data built from page copy. */
export function nodeText(node: ReactNode): string {
  if (node === null || node === undefined || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(nodeText).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return nodeText(node.props.children);
  return "";
}
