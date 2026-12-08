import Link from "next/link";
import { sortProducts, type Product } from "@/data/catalog";
import { ProductCard } from "@/components/shop/product-card";

/**
 * Server-rendered first page of products, shown until the interactive shop (filters, sorting)
 * loads. Search engines and slow connections get the real products and links straight away.
 */
export function ShopFallback({
  products,
  title,
  heading: Heading = "h1",
}: {
  products: Product[];
  title: string;
  heading?: "h1" | "h2";
}) {
  const first = sortProducts(products, "best-selling").slice(0, 12);
  return (
    <div className="mx-auto max-w-[1600px] px-4 pt-4 pb-20 md:px-[60px] md:pt-8 md:pb-24">
      <div className="flex items-baseline gap-3">
        <Heading className="font-display text-[clamp(1.5rem,2.6vw,2.25rem)] font-bold text-[#3f2b85]">
          {title}
        </Heading>
        <p className="text-muted text-sm">
          {products.length} {products.length === 1 ? "product" : "products"}
        </p>
      </div>
      <div className="mt-3 h-[61px] border-b border-[#ede9f3] sm:mt-4" />
      <div className="mt-6 grid grid-cols-2 gap-x-2 gap-y-10 sm:grid-cols-3 md:gap-x-3 lg:grid-cols-4">
        {first.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
      {products.length > first.length && (
        <nav aria-label="More products" className="mt-10 flex flex-wrap gap-x-4 gap-y-2 text-sm">
          {products.slice(first.length).map((p) => (
            <Link key={p.slug} href={`/product/${p.slug}`} className="text-[#5c5668] underline">
              {p.name}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
