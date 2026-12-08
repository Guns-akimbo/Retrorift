import type { Metadata } from "next";
import { pageMetadata, SITE } from "@/lib/seo";
import { Hero } from "@/components/home/hero";
import { SectionIntro } from "@/components/home/section-intro";
import { ImageTile } from "@/components/home/image-tile";
import { LookbookStrip } from "@/components/home/lookbook-strip";
import { ProductRow } from "@/components/home/product-row";
import { CategoryGrid } from "@/components/home/category-grid";
import { CollectionBanner, HoodieBanner, OnePairBanner } from "@/components/home/feature-banners";
import { Wholesale } from "@/components/home/wholesale";
import { Newsletter, PatternBand } from "@/components/home/newsletter";
import { Reveal } from "@/components/ui/reveal";
import { DECEMBER_COLLECTION, NEW_DROPS } from "@/data/home";

// Section spacing follows the 1440 px Figma frame; phones use tighter gaps.
const container = "mx-auto max-w-[2400px] px-4 md:px-[60px]";

export const metadata: Metadata = {
  ...pageMetadata({
    title: `${SITE.name}: Lagos streetwear. ${SITE.tagline}`,
    description: SITE.description,
    path: "/",
  }),
  // The home page shows the full title, not "… | Retrorift"
  title: { absolute: `${SITE.name}: Lagos streetwear. ${SITE.tagline}` },
};

export default function Home() {
  return (
    <>
      <Hero />

      <section className={`${container} mt-14 md:mt-[60px]`}>
        <SectionIntro />
        <Reveal className="mt-8 grid gap-2 md:mt-[76px] md:grid-cols-2 md:gap-0">
          <ImageTile
            src="/images/home/tile-crochet.png"
            alt="A model in a black and cream checked crochet set against a blue sky"
            cta={{ label: "Shop Now", href: "/shop?collection=crochet" }}
            imageClassName="object-[50%_35%]"
          />
          <ImageTile
            src="/images/home/tile-turtleneck.png"
            alt="A model in a burgundy and cream patterned turtleneck"
            cta={{ label: "Shop Now", href: "/shop?collection=knits" }}
          />
        </Reveal>
      </section>

      <div className="mt-10 md:mt-[60px]">
        <LookbookStrip />
      </div>

      <section className={`${container} mt-10 md:mt-[61px]`}>
        <SectionIntro />
        <Reveal className="mt-8 md:mt-[76px]">
          <CollectionBanner />
        </Reveal>
      </section>

      <div className={`${container} mt-20 md:mt-[109px]`}>
        <ProductRow title="New drops" products={NEW_DROPS} viewAllHref="/shop?sort=newest" />
      </div>

      <section className={`${container} mt-20 md:mt-[59px]`}>
        <SectionIntro />
      </section>

      <div className="mt-10 md:mt-[98px]">
        <CategoryGrid />
      </div>

      <section aria-label="Hoodie or Sweatshirt?" className={`${container} mt-20 md:mt-[135px]`}>
        <HoodieBanner />
      </section>

      <div className="mt-20 md:mt-[96px]">
        <Wholesale />
      </div>

      <section
        aria-label="One pair, endless plans"
        className="mx-auto mt-16 max-w-[2400px] px-4 md:mt-[148px] md:px-[66px]"
      >
        <OnePairBanner />
      </section>

      <div className={`${container} mt-20 md:mt-[120px]`}>
        <ProductRow
          title="December Collection"
          products={DECEMBER_COLLECTION}
          viewAllHref="/shop?collection=end-of-year"
        />
      </div>

      <Reveal className={`${container} mt-16 grid gap-2 md:mt-[77px] md:grid-cols-2 md:gap-0`}>
        <ImageTile
          src="/images/home/tracksuit-product.jpg"
          alt="Brown and black hoodie and sweatpant sets"
          cta={{ label: "Shop Now", href: "/shop?collection=tracksuits" }}
          imageClassName="object-[50%_30%]"
        />
        <ImageTile
          src="/images/home/tracksuit-lobby.png"
          alt="Two models in brown and black tracksuits in a hotel lobby"
        />
      </Reveal>

      <div className="mt-20 md:mt-[101px]">
        <Newsletter />
        <PatternBand />
      </div>
    </>
  );
}
