import type { Metadata } from "next";
import { T } from "@/components/ui/t";
import { pageMetadata } from "@/lib/seo";
import { formatNaira } from "@/data/catalog";
import { notFound } from "next/navigation";
import { BackLink } from "@/components/pages/back-link";
import { WHOLESALE_PRODUCTS, getWholesaleProduct } from "@/data/wholesale";
import { WholesaleBuilder } from "@/components/wholesale/wholesale-builder";
import { WholesaleCard } from "@/components/wholesale/wholesale-card";
import { Reveal } from "@/components/ui/reveal";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return WHOLESALE_PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const product = getWholesaleProduct((await params).slug);
  if (!product) return { title: "Product not found", robots: { index: false } };
  return pageMetadata({
    title: `${product.name}, wholesale from ${formatNaira(product.pricePerPiece)}/piece`,
    description: `Buy ${product.name} in bulk: minimum ${product.moq} pieces, mix ${product.designs.length > 1 ? `${product.designs.length} designs and ` : ""}sizes, with volume pricing. ${product.description}`,
    path: `/wholesale/${product.slug}`,
    image: product.designs[0].image,
    imageAlt: `${product.name} wholesale`,
  });
}

export default async function WholesaleProductPage({ params }: Params) {
  const product = getWholesaleProduct((await params).slug);
  if (!product) notFound();
  const related = WHOLESALE_PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 4);

  return (
    <>
      <BackLink href="/wholesale#products" label="Back to wholesale" />
      <WholesaleBuilder key={product.slug} product={product} />
      <section className="mx-auto max-w-[2400px] px-4 pt-10 pb-28 md:px-[60px] md:pt-16">
        <Reveal>
          <h2 className="font-display text-[clamp(1.75rem,2.8vw,2.5rem)] font-bold">
            <T k="home.alsoLike" />
          </h2>
        </Reveal>
        <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-4">
          {related.map((p) => (
            <WholesaleCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}
