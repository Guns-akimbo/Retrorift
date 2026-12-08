"use client";

import { useT } from "@/i18n/use-t";
import { productName } from "@/i18n/catalog";
import Image from "@/components/ui/img";
import Link from "next/link";
import { Price } from "@/components/ui/price";
import type { WholesaleProduct } from "@/data/wholesale";

// Wholesale tile from the Figma design: photo, name, "MOQ - 10 pieces", price per piece, Place Order.
export function WholesaleCard({ product }: { product: WholesaleProduct }) {
  const href = `/wholesale/${product.slug}`;
  const { t, locale } = useT();
  return (
    <article className="group flex h-full flex-col">
      <Link href={href} className="relative block aspect-[262/322] overflow-hidden bg-[#f4efe9]">
        <Image
          src={product.designs[0].image}
          alt={productName(locale, product)}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.05]"
        />
        {product.designs.length > 1 && (
          <span className="absolute top-2 left-2 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium">
            {t("ws.designs", { count: product.designs.length })}
          </span>
        )}
      </Link>
      <Link href={href} className="mt-3 line-clamp-1 text-[14px] text-[#5c5668]">
        {productName(locale, product)}
      </Link>
      <div className="mt-1 flex items-center justify-between gap-2">
        <p className="text-base whitespace-nowrap sm:text-lg">
          <Price ngn={product.pricePerPiece} />
          <span className="text-xs text-[#9b95ab] sm:text-sm">{t("ws.perPiece")}</span>
        </p>
        <span className="bg-lilac shrink-0 rounded-full px-2 py-0.5 text-[11px] whitespace-nowrap text-[#3f2b85]">
          {t("ws.moq", { count: product.moq })}
        </span>
      </div>
      <div className="min-h-3 flex-1" />
      <Link
        href={href}
        className="flex h-10 items-center justify-center rounded-lg border border-[#16121f] text-sm transition-colors hover:bg-[#16121f] hover:text-white"
      >
        {t("ws.placeOrder")}
      </Link>
    </article>
  );
}
