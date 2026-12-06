import type { Metadata } from "next";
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
  return product ? { title: `${product.name} – Wholesale | Retrorift` } : {};
}

export default async function WholesaleProductPage({ params }: Params) {
  const product = getWholesaleProduct((await params).slug);
  if (!product) notFound();
  const related = WHOLESALE_PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 4);

  return (
    <>
      <BackLink href="/wholesale#products" label="Back to wholesale" />
      <WholesaleBuilder key={product.slug} product={product} />
      <section className="mx-auto max-w-[1440px] px-4 pt-10 pb-28 md:px-[60px] md:pt-16">
        <Reveal>
          <h2 className="font-display text-[clamp(1.75rem,2.8vw,2.5rem)] font-bold">
            You May Also Like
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
