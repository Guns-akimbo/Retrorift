import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackLink } from "@/components/pages/back-link";
import { ProductDetail } from "@/components/shop/product-detail";
import { ProductRow } from "@/components/home/product-row";
import {
  CATEGORIES,
  PRODUCTS,
  formatNaira,
  getCollection,
  getProduct,
  isSoldOut,
  productImage,
} from "@/data/catalog";
import { pageMetadata, absoluteUrl, SITE } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) return { title: "Product not found", robots: { index: false } };
  return pageMetadata({
    title: `${product.name}, ${formatNaira(product.price)}`,
    description:
      `${product.description} ${product.colours.length > 1 ? `Available in ${product.colours.map((c) => c.name).join(", ")}.` : ""} Delivery across Nigeria.`
        .replace(/\s+/g, " ")
        .trim(),
    path: `/product/${product.slug}`,
    image: productImage(product),
    imageAlt: `${product.name} by Retrorift`,
  });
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

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": absoluteUrl(`/product/${product.slug}#product`),
    name: product.name,
    description: product.description,
    sku: product.slug,
    url: absoluteUrl(`/product/${product.slug}`),
    image: [...product.colours.map((c) => c.image), ...(product.extraImages ?? [])].map((src) =>
      absoluteUrl(src),
    ),
    brand: { "@type": "Brand", name: SITE.name },
    category: CATEGORIES.find((c) => c.id === product.category)?.label,
    color: product.colours.map((c) => c.name).join(", "),
    offers: {
      "@type": "Offer",
      url: absoluteUrl(`/product/${product.slug}`),
      priceCurrency: "NGN",
      price: product.price,
      availability: isSoldOut(product)
        ? "https://schema.org/OutOfStock"
        : "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@id": absoluteUrl("/#organization") },
    },
  };

  return (
    <>
      <JsonLd
        data={[
          productSchema,
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Shop", path: "/shop" },
            { name: product.name, path: `/product/${product.slug}` },
          ]),
        ]}
      />
      <BackLink href="/shop" label="Back to shop" />
      <ProductDetail key={product.slug} product={product} />
      <div className="mx-auto mt-20 max-w-[2400px] px-4 pb-20 md:mt-[68px] md:px-[60px] md:pb-[130px]">
        <ProductRow
          title={getCollection(product.collection)?.label ?? "You may also like"}
          products={related}
        />
      </div>
    </>
  );
}
