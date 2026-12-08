import type { Metadata } from "next";
import { T } from "@/components/ui/t";
import { pageMetadata } from "@/lib/seo";
import Image from "@/components/ui/img";
import Link from "next/link";
import { COLLECTIONS, PRODUCTS, sortProducts } from "@/data/catalog";
import { ProductCard } from "@/components/shop/product-card";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = pageMetadata({
  title: "Collections",
  description:
    "Browse Retrorift collections, from the End of the Year drop and the Cozy Collection to our Limited Edition pieces.",
  path: "/collections",
});

// Figma "Collections" (698:9737): hero with the clothes rail, then one block per collection.
export default function CollectionsPage() {
  return (
    <>
      <section className="bg-[#e6e6e6]">
        <div className="mx-auto grid max-w-[1600px] items-center gap-6 px-4 pt-10 md:grid-cols-[1fr_1.1fr] md:px-[133px] md:pt-0">
          <Reveal className="py-6 md:py-0">
            <h1 className="font-display text-[clamp(2.25rem,4.4vw,3.5rem)] leading-tight font-bold">
              <T k="col.exploreOur" />
              <br />
              <span className="text-gradient">
                <T k="nav.collections" />
              </span>
            </h1>
            <p className="mt-3 max-w-[540px] text-lg leading-snug md:text-xl">
              <T k="col.body" />
            </p>
            <Link
              href="/shop"
              className="bg-brand mt-6 inline-flex h-12 items-center rounded-lg px-8 text-white transition-colors hover:bg-[#6a3ee6]"
            >
              <T k="nav.shopAll" />
            </Link>
          </Reveal>
          <div className="relative aspect-[1456/1080] w-full">
            <Image
              src="/images/shop/collections-rack.png"
              alt="A clothes rail with joggers, a cream sweater and a grey hoodie"
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-contain object-bottom"
            />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1600px] space-y-20 px-4 py-16 md:px-[60px] md:py-24">
        {COLLECTIONS.map((collection) => {
          const items = sortProducts(
            PRODUCTS.filter((product) => product.collection === collection.id),
            "best-selling",
          );
          return (
            <section key={collection.id} aria-label={collection.label}>
              <Reveal className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2 className="font-display text-[clamp(1.75rem,2.6vw,2.25rem)] font-bold text-[#3f2b85]">
                    <T k={`collection.${collection.id}`} />
                  </h2>
                  <p className="mt-1 text-[#5c5668]">
                    <T k={`collectionBlurb.${collection.id}`} />
                  </p>
                </div>
              </Reveal>
              <div className="mt-6 grid grid-cols-2 gap-x-2 gap-y-10 sm:grid-cols-3">
                {items.slice(0, 6).map((product) => (
                  <ProductCard
                    key={product.slug}
                    product={product}
                    sizes="(min-width: 640px) 33vw, 50vw"
                  />
                ))}
              </div>
              <div className="mt-10 flex justify-center">
                <Link
                  href={`/shop?collection=${collection.id}`}
                  className="rounded-full border border-[#16121f] px-6 py-2 text-sm transition-colors hover:bg-[#16121f] hover:text-white"
                >
                  <T k="col.viewMore" vars={{ count: items.length }} />
                </Link>
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
