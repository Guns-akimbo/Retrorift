import type { Metadata } from "next";
import { EnglishOnlyNote } from "@/components/ui/english-only-note";
import { pageMetadata, absoluteUrl, SITE } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import Image from "@/components/ui/img";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/pages/post-card";
import { FramedPhoto } from "@/components/pages/framed-photo";
import { Reveal } from "@/components/ui/reveal";
import { POSTS, formatPostDate, getPost, type Block } from "@/data/blog";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return { title: "Article not found", robots: { index: false } };
  return {
    ...pageMetadata({
      title: post.title,
      description:
        post.excerpt.length > 160 ? `${post.excerpt.slice(0, 157).trimEnd()}…` : post.excerpt,
      path: `/blog/${post.slug}`,
      image: post.image,
      imageAlt: post.imageAlt,
      type: "article",
    }),
    authors: [{ name: SITE.name }],
  };
}

function BodyBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "h2":
      return <h2 className="font-display mt-12 text-xl font-bold md:text-2xl">{block.text}</h2>;
    case "h3":
      return <h3 className="mt-8 font-semibold">{block.text}</h3>;
    case "p":
      return <p className="mt-4 leading-relaxed">{block.text}</p>;
    case "image":
      return (
        <div className="relative mt-12 aspect-[16/9]">
          <Image src={block.src} alt={block.alt} fill sizes="100vw" className="object-cover" />
        </div>
      );
    case "pair":
      return (
        <div className="mt-12 grid gap-3 sm:grid-cols-2">
          {block.images.map((image) => (
            <div key={image.src} className="relative aspect-[4/3]">
              <Image src={image.src} alt={image.alt} fill sizes="50vw" className="object-cover" />
            </div>
          ))}
        </div>
      );
  }
}

export default async function BlogPostPage({ params }: Params) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const next = POSTS.filter((other) => other.slug !== post.slug).slice(0, 3);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: [absoluteUrl(post.image)],
    datePublished: post.date,
    dateModified: post.date,
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
    author: { "@type": "Organization", name: SITE.name, url: SITE.url },
    publisher: { "@id": absoluteUrl("/#organization") },
  };

  return (
    <div className="bg-mist pb-20 md:pb-[100px]">
      <JsonLd
        data={[
          articleSchema,
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        ]}
      />
      <header className="mx-auto max-w-[1440px] px-4 pt-10 pb-8 md:px-[60px]">
        <Link href="/blog" className="text-muted hover:text-brand text-sm">
          ← The Blog
        </Link>
        <p className="text-muted mt-4 text-xs">
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
        </p>
        <h1 className="font-display mt-2 max-w-[920px] text-[clamp(1.75rem,3.4vw,2.75rem)] leading-tight font-bold">
          {post.title}
        </h1>
        <EnglishOnlyNote className="mt-4 bg-white" />
      </header>

      <figure>
        <FramedPhoto src={post.image} alt={post.imageAlt} priority />
        {post.caption && (
          <figcaption className="text-muted px-4 pt-3 text-center text-xs">
            {post.caption}
          </figcaption>
        )}
      </figure>

      <article className="mx-auto max-w-[1440px] px-4 pt-6 md:px-[60px]">
        <div className="max-w-[1240px] text-base text-[#2b2b30]">
          {post.body.map((block, i) => (
            <BodyBlock key={i} block={block} />
          ))}
          {post.slug === "a-care-routine-that-makes-clothes-last" && (
            <Link
              href="/product-care"
              className="text-brand mt-4 inline-block underline underline-offset-4"
            >
              Read the Product Care guide
            </Link>
          )}
        </div>
      </article>

      <section className="mx-auto mt-20 max-w-[1440px] px-4 md:px-[60px]">
        <Reveal>
          <h2 className="font-display text-2xl font-bold">Read Our Next Article</h2>
        </Reveal>
        <div className="mt-8 grid gap-x-4 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {next.map((other, i) => (
            <Reveal key={other.slug} delay={i * 0.08}>
              <PostCard post={other} />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
