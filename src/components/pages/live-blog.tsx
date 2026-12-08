"use client";

import { useEffect, type ReactNode } from "react";
import { PostCard } from "@/components/pages/post-card";
import { BlogLead, PostArticle } from "@/components/pages/post-article";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { POSTS } from "@/data/blog";
import { BLOG_UI } from "@/i18n/content/blog";
import { useT } from "@/i18n/use-t";
import { useHydrated } from "@/hooks/use-hydrated";
import { localizeAdminPost, toPost, useAdminBlog, type AdminPost } from "@/store/admin-blog";

// The blog as edited in the admin. Search engines and the first paint get the server-rendered
// posts (`fallback`); once the page loads, the posts saved in this browser take over, so new
// and edited posts show up. CONFIRM: with the backend, the server renders these posts itself.

function usePublishedPosts() {
  const hydrated = useHydrated();
  const posts = useAdminBlog((s) => s.posts);
  return hydrated ? posts.filter((p) => p.status === "published") : null;
}

function NotTranslatedNote({ className = "" }: { className?: string }) {
  const { t } = useT();
  return (
    <p
      className={`inline-flex rounded-lg bg-[#f1ebff] px-3 py-2 text-sm text-[#3f2b85] ${className}`}
    >
      {t("blog.notTranslated")}
    </p>
  );
}

function Card({ post }: { post: AdminPost }) {
  const { locale } = useT();
  const { copy, translated } = localizeAdminPost(post, locale);
  return <PostCard post={toPost(post)} copy={copy} inEnglish={!translated} />;
}

/** Featured post and grid on the blog page. */
export function BlogIndexLive({ fallback }: { fallback: ReactNode }) {
  const { t, locale } = useT();
  const posts = usePublishedPosts();
  if (!posts) return <>{fallback}</>;
  if (posts.length === 0)
    return <p className="text-muted px-4 py-24 text-center">{t("blog.empty")}</p>;

  const [lead, ...rest] = posts;
  const { copy, translated } = localizeAdminPost(lead, locale);
  // The design pairs the original lead article with its own featured photo
  const designLead = lead.slug === POSTS[0].slug && lead.image === POSTS[0].image;

  return (
    <div className="mx-auto max-w-[2400px] px-4 md:px-[60px]">
      <Reveal className="relative mt-16 grid items-center md:mt-[120px] md:grid-cols-[800px_1fr]">
        <BlogLead
          href={`/blog/${lead.slug}`}
          title={copy.title}
          excerpt={copy.excerpt}
          image={designLead ? "/images/pages/blog-featured.jpg" : lead.image}
          imageAlt={designLead ? BLOG_UI[locale].featuredAlt : copy.imageAlt}
          readMore={BLOG_UI[locale].readMore}
          note={!translated && <NotTranslatedNote className="mb-4 text-xs" />}
        />
      </Reveal>

      <div className="mt-16 grid gap-x-4 gap-y-12 sm:grid-cols-2 md:mt-24 lg:grid-cols-3">
        {rest.map((post, i) => (
          <Reveal key={post.slug} delay={(i % 3) * 0.08}>
            <Card post={post} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/** One post, plus the next three. Shows a not-found state when the post doesn't exist. */
export function BlogPostLive({ slug, fallback }: { slug: string; fallback: ReactNode }) {
  const { t, locale } = useT();
  const posts = usePublishedPosts();
  const post = posts?.find((p) => p.slug === slug);
  const localized = post ? localizeAdminPost(post, locale) : null;
  const title = localized?.copy.title;

  // Posts that exist only in this browser have no server title
  useEffect(() => {
    if (title) document.title = `${title} | Retrorift`;
  }, [title]);

  if (!posts) return <>{fallback}</>;
  if (!post || !localized) {
    return (
      <div className="mx-auto grid min-h-[60vh] max-w-[640px] place-items-center px-4 py-20 text-center">
        <div>
          <h1 className="font-display text-[clamp(1.75rem,3.4vw,2.5rem)] leading-tight font-bold">
            {t("blog.notFoundTitle")}
          </h1>
          <p className="text-muted mt-3">{t("blog.notFoundBody")}</p>
          <ButtonLink href="/blog" className="mt-8 rounded-lg">
            {t("blog.allArticles")}
          </ButtonLink>
        </div>
      </div>
    );
  }

  const next = posts.filter((p) => p.slug !== slug).slice(0, 3);
  return (
    <>
      <PostArticle
        post={toPost(post)}
        copy={localized.copy}
        locale={locale}
        note={!localized.translated && <NotTranslatedNote className="mt-4" />}
      />
      {next.length > 0 && (
        <section className="mx-auto mt-20 max-w-[2400px] px-4 md:px-[60px]">
          <Reveal>
            <h2 className="font-display text-2xl font-bold">{BLOG_UI[locale].nextArticles}</h2>
          </Reveal>
          <div className="mt-8 grid gap-x-4 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {next.map((other, i) => (
              <Reveal key={other.slug} delay={i * 0.08}>
                <Card post={other} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
