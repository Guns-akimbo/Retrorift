import Image from "next/image";
import Link from "next/link";
import { formatNaira } from "@/data/catalog";
import type { WholesaleProduct } from "@/data/wholesale";

// Wholesale tile from the Figma design: photo, name, "MOQ - 10 pieces", price per piece, Place Order.
export function WholesaleCard({ product }: { product: WholesaleProduct }) {
  const href = `/wholesale/${product.slug}`;
  return (
    <article className="group flex flex-col">
      <Link href={href} className="relative block aspect-[262/322] overflow-hidden bg-[#f2f0ee]">
        <Image
          src={product.designs[0].image}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.05]"
        />
        {product.designs.length > 1 && (
          <span className="absolute top-2 left-2 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium">
            {product.designs.length} designs
          </span>
        )}
      </Link>
      <div className="mt-3 flex items-start justify-between gap-2">
        <Link href={href} className="min-w-0 text-[15px] text-[#56565f]">
          {product.name}
        </Link>
        <span className="bg-lilac shrink-0 rounded-full px-2 py-0.5 text-[11px] text-[#3f2b85]">
          MOQ {product.moq}
        </span>
      </div>
      <p className="mt-1 text-lg">
        {formatNaira(product.pricePerPiece)}
        <span className="text-sm text-[#9a9cab]">/piece</span>
      </p>
      <Link
        href={href}
        className="mt-3 flex h-10 items-center justify-center rounded-lg border border-[#121214] text-sm transition-colors hover:bg-[#121214] hover:text-white"
      >
        Place Order
      </Link>
    </article>
  );
}
