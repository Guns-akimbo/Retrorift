"use client";

import Image from "@/components/ui/img";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatPostDate, type Post } from "@/data/blog";
import { useT } from "@/i18n/use-t";
import { BLOG_UI, localizePost, type PostCopy } from "@/i18n/content/blog";

/** `copy` overrides the built-in translations (posts from the admin); `inEnglish` marks a post
 * shown in English because it isn't translated yet. */
export function PostCard({
  post,
  copy: given,
  inEnglish,
}: {
  post: Post;
  copy?: PostCopy;
  inEnglish?: boolean;
}) {
  const { t, locale } = useT();
  const copy = given ?? localizePost(post, locale);

  return (
    <article className="group">
      <Link href={`/blog/${post.slug}`} className="block">
        <div className="relative aspect-[408/356] overflow-hidden bg-[#d9d9de]">
          <Image
            src={post.image}
            alt={copy.imageAlt}
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
            unoptimized={!post.image.startsWith("/")}
          />
        </div>
        <p className="text-muted mt-5 text-xs">
          <time dateTime={post.date}>{formatPostDate(post.date, locale)}</time>
          {inEnglish && ` · ${t("blog.inEnglish")}`}
        </p>
        <h3 className="font-display mt-2 text-xl leading-snug font-bold">{copy.title}</h3>
        <p className="mt-3 line-clamp-4 text-sm leading-relaxed">{copy.excerpt}</p>
        <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium">
          {BLOG_UI[locale].readMore}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </Link>
    </article>
  );
}
