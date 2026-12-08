import type { ReactNode } from "react";
import Image from "@/components/ui/img";
import Link from "next/link";
import { FramedPhoto } from "@/components/pages/framed-photo";
import { ButtonLink } from "@/components/ui/button-link";
import { formatPostDate, type Block, type Post } from "@/data/blog";
import { BLOG_UI, type PostCopy } from "@/i18n/content/blog";
import type { Locale } from "@/i18n/locales";

// Article layout shared by the server-rendered posts and the posts written in the admin, which
// the browser renders from its own storage.

/** Links and uploads skip next/image's resizer, which only knows the site's own images. */
const external = (src: string) => !src.startsWith("/");

function BodyBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "h2":
      return <h2 className="font-display mt-12 text-xl font-bold md:text-2xl">{block.text}</h2>;
    case "h3":
      return <h3 className="mt-8 font-semibold">{block.text}</h3>;
    case "p":
      return <p className="mt-4 leading-relaxed whitespace-pre-line">{block.text}</p>;
    case "image":
      return (
        <div className="relative mt-12 aspect-[16/9]">
          <Image
            src={block.src}
            alt={block.alt}
            fill
            sizes="100vw"
            className="object-cover"
            unoptimized={external(block.src)}
          />
        </div>
      );
    case "pair":
      return (
        <div className="mt-12 grid gap-3 sm:grid-cols-2">
          {block.images.map((image, i) => (
            <div key={`${image.src}-${i}`} className="relative aspect-[4/3]">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="50vw"
                className="object-cover"
                unoptimized={external(image.src)}
              />
            </div>
          ))}
        </div>
      );
  }
}

/** Header, cover photo and body of one post in one language. `note` sits under the title. */
export function PostArticle({
  post,
  copy,
  locale,
  note,
}: {
  post: Post;
  copy: PostCopy;
  locale: Locale;
  note?: ReactNode;
}) {
  const ui = BLOG_UI[locale];
  return (
    <>
      <header className="mx-auto max-w-[2400px] px-4 pt-10 pb-8 md:px-[60px]">
        <Link href="/blog" className="text-muted hover:text-brand text-sm">
          {ui.backToBlog}
        </Link>
        <p className="text-muted mt-4 text-xs">
          <time dateTime={post.date}>{formatPostDate(post.date, locale)}</time>
        </p>
        <h1 className="font-display mt-2 max-w-[920px] text-[clamp(1.75rem,3.4vw,2.75rem)] leading-tight font-bold">
          {copy.title}
        </h1>
        {note}
      </header>

      <figure>
        <FramedPhoto src={post.image} alt={copy.imageAlt} priority />
        {copy.caption && (
          <figcaption className="text-muted px-4 pt-3 text-center text-xs">
            {copy.caption}
          </figcaption>
        )}
      </figure>

      <article className="mx-auto max-w-[2400px] px-4 pt-6 md:px-[60px]">
        <div className="max-w-[1240px] text-base text-[#2b2b30]">
          {copy.body.map((block, i) => (
            <BodyBlock key={i} block={block} />
          ))}
          {post.slug === "a-care-routine-that-makes-clothes-last" && (
            <Link
              href="/product-care"
              className="text-brand mt-4 inline-block underline underline-offset-4"
            >
              {ui.careGuideLink}
            </Link>
          )}
        </div>
      </article>
    </>
  );
}

/** The featured post at the top of the blog page: big photo with an overlapping card. */
export function BlogLead({
  href,
  title,
  excerpt,
  image,
  imageAlt,
  readMore,
  note,
}: {
  href: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  readMore: string;
  note?: ReactNode;
}) {
  return (
    <>
      <div className="relative aspect-[4/5] md:aspect-[800/700]">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(min-width: 768px) 800px, 100vw"
          className="object-cover object-top"
          unoptimized={external(image)}
        />
      </div>
      <div className="relative -mt-16 mr-4 ml-4 border border-[#c7b5f8] p-3 md:mt-0 md:mr-0 md:-ml-[60px]">
        <div className="bg-white p-6 md:p-12">
          {note}
          <h2 className="font-display text-2xl leading-snug font-bold">{title}</h2>
          <p className="mt-4 text-sm leading-relaxed">{excerpt}</p>
          <ButtonLink href={href} className="mt-8 w-full rounded-lg">
            {readMore}
          </ButtonLink>
        </div>
      </div>
    </>
  );
}
