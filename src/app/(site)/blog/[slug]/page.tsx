import type { Metadata } from "next";
import { pageMetadata, absoluteUrl, SITE } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { PostCard } from "@/components/pages/post-card";
import { PostArticle } from "@/components/pages/post-article";
import { BlogPostLive } from "@/components/pages/live-blog";
import { Reveal } from "@/components/ui/reveal";
import { ByLocale } from "@/components/ui/by-locale";
import { POSTS, getPost } from "@/data/blog";
import { BLOG_UI, localizePost } from "@/i18n/content/blog";
import type { Locale } from "@/i18n/locales";

type Params = { params: Promise<{ slug: string }> };

// Posts written in the admin have slugs the build doesn't know about
export const dynamicParams = true;

export function generateStaticParams() {
  return POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return { title: "The Blog", robots: { index: false } };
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

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params;
  const post = getPost(slug);
  // Not one of the built-in posts: it may have been written in the admin, which only the
  // browser can see for now (CONFIRM: the backend will know every post and can 404 here).
  if (!post) {
    return (
      <div className="bg-mist pb-20 md:pb-[100px]">
        <BlogPostLive slug={slug} fallback={<div className="min-h-[70vh]" />} />
      </div>
    );
  }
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

  // Header, photo and body in one language. All three are rendered here; ByLocale shows English
  // first (what search engines read), then the shopper's language.
  const article = (locale: Locale) => (
    <PostArticle post={post} copy={localizePost(post, locale)} locale={locale} />
  );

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
      <BlogPostLive
        slug={post.slug}
        fallback={
          <>
            <ByLocale en={article("en")} fr={article("fr")} es={article("es")} />

            <section className="mx-auto mt-20 max-w-[2400px] px-4 md:px-[60px]">
              <Reveal>
                <h2 className="font-display text-2xl font-bold">
                  <ByLocale
                    en={BLOG_UI.en.nextArticles}
                    fr={BLOG_UI.fr.nextArticles}
                    es={BLOG_UI.es.nextArticles}
                  />
                </h2>
              </Reveal>
              <div className="mt-8 grid gap-x-4 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {next.map((other, i) => (
                  <Reveal key={other.slug} delay={i * 0.08}>
                    <PostCard post={other} />
                  </Reveal>
                ))}
              </div>
            </section>
          </>
        }
      />
    </div>
  );
}
