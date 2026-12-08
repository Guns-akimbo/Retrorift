import type { Locale } from "@/i18n/locales";
import type { Block, Post } from "@/data/blog";
import { BLOG_FR } from "@/i18n/content/blog.fr";
import { BLOG_ES } from "@/i18n/content/blog.es";

/** The parts of a post that change with the language. Images and dates stay shared. */
export type PostCopy = {
  title: string;
  excerpt: string;
  imageAlt: string;
  caption?: string;
  body: Block[];
};

/** The blog's own interface text, kept here rather than in the shared message files. */
export type BlogUi = {
  titleLead: string;
  titleAccent: string;
  intro: string;
  heroAlt: string;
  heroCaption: string;
  featuredAlt: string;
  readMore: string;
  backToBlog: string;
  nextArticles: string;
  careGuideLink: string;
};

export type BlogContent = { ui: BlogUi; posts: Record<string, PostCopy> };

const BLOG_EN_UI: BlogUi = {
  titleLead: "The",
  titleAccent: "Blog",
  intro: "Good clothes deserve good care.",
  heroAlt: "A model standing still while two people walk past in motion blur",
  heroCaption:
    "A little care goes a long way. Learn how to keep your favourite pieces looking fresh, feeling good, and lasting longer.",
  featuredAlt: "A model in a brown tank top and sunglasses outside a shop",
  readMore: "Read More",
  backToBlog: "← The Blog",
  nextArticles: "Read Our Next Article",
  careGuideLink: "Read the Product Care guide",
};

export const BLOG_UI: Record<Locale, BlogUi> = {
  en: BLOG_EN_UI,
  fr: BLOG_FR.ui,
  es: BLOG_ES.ui,
};

/** A post's text in the given language, falling back to English for anything not translated. */
export function localizePost(post: Post, locale: Locale): PostCopy {
  const copy =
    locale === "fr" ? BLOG_FR.posts[post.slug] : locale === "es" ? BLOG_ES.posts[post.slug] : null;
  return (
    copy ?? {
      title: post.title,
      excerpt: post.excerpt,
      imageAlt: post.imageAlt,
      caption: post.caption,
      body: post.body,
    }
  );
}
