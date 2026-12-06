"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { formatNaira, productImage, type Product } from "@/data/catalog";
import { useBag } from "@/store/bag";
import { cn } from "@/lib/utils";

// Product tile from the Shop and Home designs: tall photo, grey name, price below.
export function ProductCard({
  product,
  className,
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw",
}: {
  product: Product;
  className?: string;
  sizes?: string;
}) {
  const add = useBag((state) => state.add);
  const quickSize = product.inStock.includes("M") ? "M" : product.inStock[0];
  const href = `/product/${product.slug}`;

  return (
    <article className={cn("group", className)}>
      <div className="relative aspect-[280/348] overflow-hidden bg-[#f2f0ee]">
        <Link href={href} aria-label={product.name} className="absolute inset-0">
          <Image
            src={productImage(product)}
            alt={product.name}
            fill
            sizes={sizes}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
        </Link>
        {product.colours.length > 1 && (
          <span className="absolute bottom-3 left-3 flex gap-1 rounded-full bg-white/90 px-2 py-1">
            {product.colours.map((colour) => (
              <span
                key={colour.name}
                title={colour.name}
                className="size-2.5 rounded-full ring-1 ring-black/10"
                style={{ backgroundColor: colour.hex }}
              />
            ))}
          </span>
        )}
        {quickSize && (
          <button
            type="button"
            onClick={() =>
              add({ slug: product.slug, colour: product.colours[0].name, size: quickSize })
            }
            aria-label={`Quick add ${product.name}, size ${quickSize}, to bag`}
            className="bg-ink hover:bg-brand absolute right-3 bottom-3 grid size-10 place-items-center rounded-full text-white transition-all duration-300 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:focus-visible:translate-y-0 md:focus-visible:opacity-100"
          >
            <Plus className="size-5" />
          </button>
        )}
      </div>
      <Link href={href} className="mt-3 block">
        <h3 className="text-[15px] text-[#56565f]">{product.name}</h3>
        <p className="mt-1 text-lg">{formatNaira(product.price)}</p>
      </Link>
    </article>
  );
}
