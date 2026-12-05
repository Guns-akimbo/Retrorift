"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { formatNaira, type Product } from "@/data/home";
import { useBag } from "@/store/bag";
import { Reveal } from "@/components/ui/reveal";

function ProductCard({ product }: { product: Product }) {
  const add = useBag((state) => state.add);

  return (
    <article className="group w-[68vw] shrink-0 snap-start sm:w-[42vw] md:w-auto">
      <div className="relative aspect-[324/400] overflow-hidden bg-[#f2f0ee]">
        <Link href={`/product/${product.id}`} aria-label={product.name}>
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 768px) 25vw, 68vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
        </Link>
        <button
          type="button"
          onClick={() => add(product.id)}
          aria-label={`Add ${product.name} to bag`}
          className="bg-ink hover:bg-brand absolute right-3 bottom-3 grid size-10 place-items-center rounded-full text-white transition-all duration-300 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
        >
          <Plus className="size-5" />
        </button>
      </div>
      <Link href={`/product/${product.id}`} className="mt-3 block">
        <h3 className="text-muted text-[13px]">{product.name}</h3>
        <p className="mt-1 text-sm">{formatNaira(product.price)}</p>
      </Link>
    </article>
  );
}

export function ProductRow({ title, products }: { title: string; products: Product[] }) {
  return (
    <section aria-label={title}>
      <Reveal>
        <h2 className="font-display text-[clamp(1.75rem,2.8vw,2.5rem)] font-bold">{title}</h2>
      </Reveal>
      <Reveal delay={0.1}>
        {/* Swipeable row on phones, four columns on desktop */}
        <div className="-mx-4 mt-6 flex snap-x snap-mandatory scroll-px-4 [scrollbar-width:none] gap-2 overflow-x-auto px-4 pb-2 md:mx-0 md:mt-9 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Reveal>
    </section>
  );
}
