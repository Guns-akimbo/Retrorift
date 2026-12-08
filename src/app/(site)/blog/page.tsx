import type { ReactNode } from "react";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { FramedPhoto } from "@/components/pages/framed-photo";
import { PostCard } from "@/components/pages/post-card";
import { BlogIndexLive } from "@/components/pages/live-blog";
import { BlogLead } from "@/components/pages/post-article";
import { Reveal } from "@/components/ui/reveal";
import { ByLocale } from "@/components/ui/by-locale";
import { POSTS } from "@/data/blog";
import { BLOG_UI, localizePost } from "@/i18n/content/blog";
import type { Locale } from "@/i18n/locales";

export const metadata: Metadata = pageMetadata({
  title: "The Blog",
  description:
    "Style notes, wardrobe advice and stories from Retrorift, the Lagos streetwear brand.",
  path: "/blog",
});

export default function BlogPage() {
  // Posts saved in the admin take over this list in the browser once the page loads.
  // The design features the wardrobe article; the rest go in the grid below it.
  const [lead, ...rest] = POSTS;

  // Each language's copy is rendered on the server; ByLocale shows English first, then swaps.
  const inEach = (render: (locale: Locale) => ReactNode) => (
    <ByLocale en={render("en")} fr={render("fr")} es={render("es")} />
  );

  return (
    <div className="bg-mist pb-20 md:pb-[120px]">
      <div className="bg-mist">
        <Reveal className="mx-auto max-w-[2400px] px-4 pt-10 pb-8 md:px-[96px] md:pt-[62px] md:pb-9">
          {inEach((locale) => (
            <>
              <h1 className="font-display text-[clamp(2.25rem,4.4vw,3.5rem)] leading-none font-extrabold">
                {BLOG_UI[locale].titleLead}{" "}
                <span className="text-gradient">{BLOG_UI[locale].titleAccent}</span>
              </h1>
              <p className="mt-3 max-w-[600px] text-base md:text-xl">{BLOG_UI[locale].intro}</p>
            </>
          ))}
        </Reveal>
      </div>

      {inEach((locale) => (
        <>
          <FramedPhoto src="/images/pages/blog-hero.jpg" alt={BLOG_UI[locale].heroAlt} priority />
          <p className="text-muted px-4 pt-4 text-center text-xs">{BLOG_UI[locale].heroCaption}</p>
        </>
      ))}

      <BlogIndexLive
        fallback={
          <div className="mx-auto max-w-[2400px] px-4 md:px-[60px]">
            <Reveal className="relative mt-16 grid items-center md:mt-[120px] md:grid-cols-[800px_1fr]">
              {inEach((locale) => {
                const copy = localizePost(lead, locale);
                return (
                  <BlogLead
                    href={`/blog/${lead.slug}`}
                    title={copy.title}
                    excerpt={copy.excerpt}
                    image="/images/pages/blog-featured.jpg"
                    imageAlt={BLOG_UI[locale].featuredAlt}
                    readMore={BLOG_UI[locale].readMore}
                  />
                );
              })}
            </Reveal>

            <div className="mt-16 grid gap-x-4 gap-y-12 sm:grid-cols-2 md:mt-24 lg:grid-cols-3">
              {rest.map((post, i) => (
                <Reveal key={post.slug} delay={(i % 3) * 0.08}>
                  <PostCard post={post} />
                </Reveal>
              ))}
            </div>
          </div>
        }
      />
    </div>
  );
}
