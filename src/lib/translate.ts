import {
  blockTexts,
  type AdminPost,
  type BlogLang,
  type BlogTranslation,
} from "@/store/admin-blog";

type EnglishPost = Pick<AdminPost, "title" | "excerpt" | "imageAlt" | "caption" | "body">;
export type TranslatedFields = Pick<
  BlogTranslation,
  "title" | "excerpt" | "imageAlt" | "caption" | "blocks"
>;

/** False until the backend is connected; the editor uses it to explain what the button does. */
export const AUTO_TRANSLATE_AVAILABLE = false;

/**
 * Fills a blog post's French or Spanish fields from its English text.
 *
 * CONFIRM: the backend will call a translation service here (for example Claude or DeepL),
 * sending the English title, excerpt, alt texts, caption and block texts and returning them in
 * `lang`. There is no backend or translation service yet, so this prototype does NOT translate:
 * it copies the English text into the fields so a translator can overwrite it by hand. The
 * editor always marks the result "Needs review", and only reviewed translations reach the shop.
 */
export async function translateFromEnglish(
  post: EnglishPost,
  lang: BlogLang,
): Promise<TranslatedFields> {
  void lang; // used by the translation service once it exists
  await new Promise((r) => setTimeout(r, 300));
  return {
    title: post.title,
    excerpt: post.excerpt,
    imageAlt: post.imageAlt,
    caption: post.caption,
    blocks: Object.fromEntries(post.body.map((b) => [b.id, blockTexts(b)])),
  };
}
