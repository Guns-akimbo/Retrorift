import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackLink } from "@/components/pages/back-link";
import { ProductDetail } from "@/components/shop/product-detail";
import { ProductRow } from "@/components/home/product-row";
import { PRODUCTS, getCollection, getProduct } from "@/data/catalog";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const product = getProduct((await params).slug);
  return product ? { title: `${product.name} | Retrorift`, description: product.description } : {};
}

export default async function ProductPage({ params }: Params) {
  const product = getProduct((await params).slug);
  if (!product) notFound();

  const sameCollection = PRODUCTS.filter(
    (other) => other.collection === product.collection && other.slug !== product.slug,
  );
  const related = [...sameCollection, ...PRODUCTS.filter((other) => other.slug !== product.slug)]
    .filter((item, i, all) => all.indexOf(item) === i)
    .slice(0, 4);

  return (
    <>
      <BackLink href="/shop" label="Back to shop" />
      <ProductDetail key={product.slug} product={product} />
      <div className="mx-auto mt-20 max-w-[1440px] px-4 pb-20 md:mt-[68px] md:px-[60px] md:pb-[130px]">
        <ProductRow
          title={getCollection(product.collection)?.label ?? "You may also like"}
          products={related}
        />
      </div>
    </>
  );
}
