import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "@/components/ui/img";
import { PageTitle } from "@/components/pages/page-heroes";
import { FramedPhoto } from "@/components/pages/framed-photo";
import { PostCard } from "@/components/pages/post-card";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { POSTS } from "@/data/blog";

export const metadata: Metadata = pageMetadata({
  title: "The Blog",
  description:
    "Style notes, wardrobe advice and stories from Retrorift, the Lagos streetwear brand.",
  path: "/blog",
});

export default function BlogPage() {
  // The design features the wardrobe article; the rest go in the grid below it.
  const [lead, ...rest] = POSTS;

  return (
    <div className="bg-mist pb-20 md:pb-[120px]">
      <PageTitle
        lead="The"
        accent="Blog"
        intro="Good clothes deserve good care."
        uppercase={false}
      />

      <FramedPhoto
        src="/images/pages/blog-hero.jpg"
        alt="A model standing still while two people walk past in motion blur"
        priority
      />
      <p className="text-muted px-4 pt-4 text-center text-xs">
        A little care goes a long way. Learn how to keep your favourite pieces looking fresh,
        feeling good, and lasting longer.
      </p>

      <div className="mx-auto max-w-[1440px] px-4 md:px-[60px]">
        <Reveal className="relative mt-16 grid items-center md:mt-[120px] md:grid-cols-[800px_1fr]">
          <div className="relative aspect-[4/5] md:aspect-[800/700]">
            <Image
              src="/images/pages/blog-featured.jpg"
              alt="A model in a brown tank top and sunglasses outside a shop"
              fill
              sizes="(min-width: 768px) 800px, 100vw"
              className="object-cover object-top"
            />
          </div>
          <div className="relative -mt-16 mr-4 ml-4 border border-[#c7b5f8] p-3 md:mt-0 md:mr-0 md:-ml-[60px]">
            <div className="bg-white p-6 md:p-12">
              <h2 className="font-display text-2xl leading-snug font-bold">{lead.title}</h2>
              <p className="mt-4 text-sm leading-relaxed">{lead.excerpt}</p>
              <ButtonLink href={`/blog/${lead.slug}`} className="mt-8 w-full rounded-lg">
                Read More
              </ButtonLink>
            </div>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-x-4 gap-y-12 sm:grid-cols-2 md:mt-24 lg:grid-cols-3">
          {rest.map((post, i) => (
            <Reveal key={post.slug} delay={(i % 3) * 0.08}>
              <PostCard post={post} />
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
