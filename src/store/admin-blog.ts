import { create } from "zustand";
import { persist } from "zustand/middleware";
import { POSTS, type Block, type Post } from "@/data/blog";
import { BLOG_FR } from "@/i18n/content/blog.fr";
import { BLOG_ES } from "@/i18n/content/blog.es";
import type { PostCopy } from "@/i18n/content/blog";
import type { Locale } from "@/i18n/locales";
import type { PublishStatus } from "@/store/admin-catalog";

// Blog posts the admin writes and edits, with their French and Spanish versions. CONFIRM:
// prototype only; posts and translations become API resources in the custom backend, and the
// storefront will read published posts from there instead of this browser's storage.

export const BLOG_LANGS = ["fr", "es"] as const;
export type BlogLang = (typeof BLOG_LANGS)[number];
export const LANG_NAMES: Record<BlogLang, string> = { fr: "Français", es: "Español" };

/** Body blocks carry an id so translations stay attached when blocks are added or moved. */
export type AdminBlock =
  | { id: string; type: "h2" | "h3" | "p"; text: string }
  | { id: string; type: "image"; src: string; alt: string }
  | { id: string; type: "pair"; images: { src: string; alt: string }[] };

export type TranslationStatus = "missing" | "needs-review" | "reviewed";

export type BlogTranslation = {
  status: TranslationStatus;
  /** Fingerprint of the English text this translation was last prefilled or reviewed against */
  sourceKey: string;
  title: string;
  excerpt: string;
  imageAlt: string;
  caption: string;
  /** Translated text per English block id: [text] for text, [alt] for an image, [alt, alt] for a pair */
  blocks: Record<string, string[]>;
};

export type AdminPost = {
  slug: string;
  title: string;
  date: string; // ISO day
  excerpt: string;
  image: string;
  imageAlt: string;
  caption: string;
  body: AdminBlock[];
  status: PublishStatus;
  updatedAt: string;
  translations: Record<BlogLang, BlogTranslation>;
};

/** The English text of a block, in the same order a translation stores it */
export const blockTexts = (block: AdminBlock): string[] =>
  block.type === "image"
    ? [block.alt]
    : block.type === "pair"
      ? block.images.map((i) => i.alt)
      : [block.text];

type EnglishSource = Pick<AdminPost, "title" | "excerpt" | "imageAlt" | "caption" | "body">;

/** Short fingerprint of every English text a translator works from (images don't count). */
export function englishKey(post: EnglishSource) {
  const text = JSON.stringify([
    post.title,
    post.excerpt,
    post.imageAlt,
    post.caption,
    post.body.map((b) => [b.id, ...blockTexts(b)]),
  ]);
  let hash = 5381;
  for (let i = 0; i < text.length; i++) hash = ((hash << 5) + hash + text.charCodeAt(i)) | 0;
  return (hash >>> 0).toString(36);
}

export const emptyTranslation = (): BlogTranslation => ({
  status: "missing",
  sourceKey: "",
  title: "",
  excerpt: "",
  imageAlt: "",
  caption: "",
  blocks: {},
});

/** What to show for a translation: its status, and whether the English moved on since. */
export function translationState(post: EnglishSource, t: BlogTranslation) {
  const englishChanged = t.status !== "missing" && t.sourceKey !== englishKey(post);
  const label =
    t.status === "missing"
      ? "Missing"
      : englishChanged
        ? "Needs review (English changed)"
        : t.status === "reviewed"
          ? "Reviewed"
          : "Needs review";
  const tone: "danger" | "warning" | "success" =
    t.status === "missing"
      ? "danger"
      : englishChanged || t.status !== "reviewed"
        ? "warning"
        : "success";
  return { status: t.status, englishChanged, label, tone };
}

const toBlock = (b: AdminBlock): Block =>
  b.type === "image"
    ? { type: "image", src: b.src, alt: b.alt }
    : b.type === "pair"
      ? { type: "pair", images: b.images.map((i) => ({ ...i })) }
      : { type: b.type, text: b.text };

/** The storefront shape of an admin post, in English */
export const toPost = (p: AdminPost): Post => ({
  slug: p.slug,
  title: p.title,
  date: p.date,
  excerpt: p.excerpt,
  image: p.image,
  imageAlt: p.imageAlt,
  caption: p.caption || undefined,
  body: p.body.map(toBlock),
});

/**
 * A post's text for a shopper's language. Only translations someone has marked Reviewed go to
 * the shop; anything else shows English and `translated: false`, so the page can say so.
 * Blocks added to the English after review fall back to English one by one.
 */
export function localizeAdminPost(
  p: AdminPost,
  locale: Locale,
): { copy: PostCopy; translated: boolean } {
  const english = toPost(p);
  const englishCopy: PostCopy = {
    title: english.title,
    excerpt: english.excerpt,
    imageAlt: english.imageAlt,
    caption: english.caption,
    body: english.body,
  };
  if (locale === "en") return { copy: englishCopy, translated: true };
  const t = p.translations[locale];
  if (t.status !== "reviewed") return { copy: englishCopy, translated: false };
  const pick = (value: string, fallback: string) => value.trim() || fallback;
  return {
    translated: true,
    copy: {
      title: pick(t.title, p.title),
      excerpt: pick(t.excerpt, p.excerpt),
      imageAlt: pick(t.imageAlt, p.imageAlt),
      caption: p.caption ? pick(t.caption, p.caption) : undefined,
      body: p.body.map((b) => {
        const tr = t.blocks[b.id] ?? [];
        if (b.type === "image") return { type: "image", src: b.src, alt: pick(tr[0] ?? "", b.alt) };
        if (b.type === "pair")
          return {
            type: "pair",
            images: b.images.map((img, i) => ({ src: img.src, alt: pick(tr[i] ?? "", img.alt) })),
          };
        return { type: b.type, text: pick(tr[0] ?? "", b.text) };
      }),
    },
  };
}

// --- Seed: the articles in src/data/blog.ts with their existing French and Spanish versions ---

const withIds = (slug: string, body: Block[]): AdminBlock[] =>
  body.map((b, i) => ({ id: `${slug}-${i}`, ...b }) as AdminBlock);

function seedTranslation(english: AdminPost, copy: PostCopy | undefined): BlogTranslation {
  if (!copy) return emptyTranslation();
  const blocks: Record<string, string[]> = {};
  english.body.forEach((b, i) => {
    const tb = copy.body[i];
    if (!tb || tb.type !== b.type) return;
    blocks[b.id] =
      tb.type === "image"
        ? [tb.alt]
        : tb.type === "pair"
          ? tb.images.map((img) => img.alt)
          : [tb.text];
  });
  return {
    status: "reviewed",
    sourceKey: englishKey(english),
    title: copy.title,
    excerpt: copy.excerpt,
    imageAlt: copy.imageAlt,
    caption: copy.caption ?? "",
    blocks,
  };
}

const seedPosts = (): AdminPost[] =>
  POSTS.map((p) => {
    const english: AdminPost = {
      slug: p.slug,
      title: p.title,
      date: p.date,
      excerpt: p.excerpt,
      image: p.image,
      imageAlt: p.imageAlt,
      caption: p.caption ?? "",
      body: withIds(p.slug, p.body),
      status: "published",
      updatedAt: `${p.date}T12:00:00.000Z`,
      translations: { fr: emptyTranslation(), es: emptyTranslation() },
    };
    return {
      ...english,
      translations: {
        fr: seedTranslation(english, BLOG_FR.posts[p.slug]),
        es: seedTranslation(english, BLOG_ES.posts[p.slug]),
      },
    };
  });

type BlogState = {
  posts: AdminPost[];
  /** Saves a post. Pass the slug it was opened with so a renamed slug replaces the old entry. */
  savePost: (post: AdminPost, previousSlug?: string) => void;
  removePost: (slug: string) => void;
  reset: () => void;
};

export const useAdminBlog = create<BlogState>()(
  persist(
    (set) => ({
      posts: seedPosts(),
      savePost: (post, previousSlug) =>
        set(({ posts }) => {
          const saved = { ...post, updatedAt: new Date().toISOString() };
          const key = previousSlug ?? post.slug;
          return posts.some((p) => p.slug === key)
            ? { posts: posts.map((p) => (p.slug === key ? saved : p)) }
            : { posts: [saved, ...posts] };
        }),
      removePost: (slug) => set(({ posts }) => ({ posts: posts.filter((p) => p.slug !== slug) })),
      reset: () => set({ posts: seedPosts() }),
    }),
    { name: "retrorift-admin-blog", version: 1 },
  ),
);

export const newBlockId = () => `b${Math.random().toString(36).slice(2, 10)}`;

/** A picture address the site can show: a site image, an http(s) link, or an upload. */
export function isImageSrc(src: string) {
  if (src.startsWith("/") || src.startsWith("data:image/") || src.startsWith("blob:")) return true;
  try {
    const url = new URL(src);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

/** Links and uploads skip next/image's resizer, which only knows the site's own images. */
export const isExternalSrc = (src: string) => !src.startsWith("/");
