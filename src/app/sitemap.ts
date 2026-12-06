import type { MetadataRoute } from "next";
import { PRODUCTS, productImage } from "@/data/catalog";
import { WHOLESALE_PRODUCTS } from "@/data/wholesale";
import { POSTS } from "@/data/blog";
import { absoluteUrl } from "@/lib/seo";

type Entry = MetadataRoute.Sitemap[number];

// Every public page. Private steps (checkout, order pages) and the back office are left out.
const PAGES: { path: string; priority: number; changeFrequency: Entry["changeFrequency"] }[] = [
  { path: "/", priority: 1, changeFrequency: "daily" },
  { path: "/shop", priority: 0.9, changeFrequency: "daily" },
  { path: "/collections", priority: 0.8, changeFrequency: "weekly" },
  { path: "/limited-edition", priority: 0.8, changeFrequency: "weekly" },
  { path: "/lookbook", priority: 0.7, changeFrequency: "weekly" },
  { path: "/wholesale", priority: 0.8, changeFrequency: "weekly" },
  { path: "/our-story", priority: 0.5, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.6, changeFrequency: "weekly" },
  { path: "/store-locator", priority: 0.6, changeFrequency: "monthly" },
  { path: "/contact-us", priority: 0.5, changeFrequency: "monthly" },
  { path: "/faq", priority: 0.5, changeFrequency: "monthly" },
  { path: "/track-order", priority: 0.4, changeFrequency: "yearly" },
  { path: "/shipping-details", priority: 0.4, changeFrequency: "monthly" },
  { path: "/returns-exchanges", priority: 0.4, changeFrequency: "monthly" },
  { path: "/warranty", priority: 0.3, changeFrequency: "yearly" },
  { path: "/product-care", priority: 0.3, changeFrequency: "yearly" },
  { path: "/sustainability", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms-conditions", priority: 0.2, changeFrequency: "yearly" },
  { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/cookie-policy", priority: 0.2, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...PAGES.map((p) => ({
      url: absoluteUrl(p.path),
      lastModified: now,
      changeFrequency: p.changeFrequency,
      priority: p.priority,
    })),
    ...PRODUCTS.map((p) => ({
      url: absoluteUrl(`/product/${p.slug}`),
      lastModified: new Date(p.addedAt),
      changeFrequency: "weekly" as const,
      priority: 0.8,
      images: [absoluteUrl(productImage(p))],
    })),
    ...WHOLESALE_PRODUCTS.map((p) => ({
      url: absoluteUrl(`/wholesale/${p.slug}`),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.6,
      images: [absoluteUrl(p.designs[0].image)],
    })),
    ...POSTS.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
      images: [absoluteUrl(post.image)],
    })),
  ];
}
