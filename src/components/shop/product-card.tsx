"use client";

import { useT } from "@/i18n/use-t";
import { colourName, productName } from "@/i18n/catalog";

import Image from "@/components/ui/img";
import Link from "next/link";
import { useState } from "react";
import { Check, Plus } from "lucide-react";
import { SIZES, isSoldOut, type Product, type Size } from "@/data/catalog";
import { Price } from "@/components/ui/price";
import { useBag } from "@/store/bag";
import { QuickAddSheet } from "@/components/shop/quick-add-sheet";
import { cn } from "@/lib/utils";
import { notifyAddedToBag } from "@/lib/notify";

// Product tile from the Shop and Home designs, with quick add:
// desktop shows sizes on hover; phones open a small sheet from the + button.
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
  const { t, locale } = useT();
  const [colourIndex, setColourIndex] = useState(0);
  const [justAdded, setJustAdded] = useState<Size | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const colour = product.colours[colourIndex];
  const href = `/product/${product.slug}`;
  const soldOut = isSoldOut(product);

  const quickAdd = (size: Size) => {
    add({ slug: product.slug, colour: colour.name, size });
    notifyAddedToBag(
      product.name,
      t("product.colourSize", { colour: colourName(locale, colour.name), size }),
    );
    setJustAdded(size);
    setTimeout(() => setJustAdded(null), 1500);
  };

  return (
    <article className={cn("group", className)}>
      <div className="relative aspect-[280/348] overflow-hidden bg-[#f4efe9]">
        <Link href={href} aria-label={productName(locale, product)} className="absolute inset-0">
          <Image
            key={colour.image}
            src={colour.image}
            alt={`${product.name} in ${colour.name}`}
            fill
            sizes={sizes}
            className={cn(
              "transition-transform duration-700 ease-out group-hover:scale-[1.05]",
              colour.cutout ? "object-contain p-6" : "object-cover",
              soldOut && "opacity-60 grayscale-[40%]",
            )}
          />
        </Link>

        {soldOut && (
          <span className="pointer-events-none absolute top-2 left-2 rounded-full bg-[#16121f] px-2.5 py-1 text-[11px] font-medium text-white">
            {t("product.soldOut")}
          </span>
        )}

        {/* Desktop: sizes slide up on hover */}
        {!soldOut && (
          <div className="absolute inset-x-2 bottom-2 hidden translate-y-3 rounded-xl bg-white/95 p-2.5 opacity-0 shadow-sm backdrop-blur transition-all duration-300 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 md:block">
            <p className="mb-2 text-xs text-[#5c5668]">
              {justAdded ? (
                <span className="flex items-center gap-1 text-green-700">
                  <Check className="size-3.5" /> {t("product.addedSize", { size: justAdded })}
                </span>
              ) : (
                <>
                  {t("product.quickAdd")}
                  {product.colours.length > 1 && ` · ${colourName(locale, colour.name)}`}
                </>
              )}
            </p>
            <div className="grid grid-cols-5 gap-1">
              {SIZES.map((size) => {
                const available = product.inStock.includes(size);
                return (
                  <button
                    key={size}
                    type="button"
                    disabled={!available}
                    onClick={() => quickAdd(size)}
                    aria-label={
                      available
                        ? t("product.addSizeAria", { name: productName(locale, product), size })
                        : t("product.sizeSoldOut", { size })
                    }
                    className={cn(
                      "h-8 rounded-md text-xs transition-colors",
                      available
                        ? "border border-[#ddd7e6] hover:border-[#16121f] hover:bg-[#16121f] hover:text-white"
                        : "cursor-not-allowed text-[#cdc7d9] line-through",
                      justAdded === size && "border-[#16121f] bg-[#16121f] text-white",
                    )}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Phones: open the quick-add sheet */}
        {!soldOut && (
          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            aria-label={t("product.quickAddAria", { name: productName(locale, product) })}
            className="bg-ink absolute right-2 bottom-2 grid size-9 place-items-center rounded-full text-white md:hidden"
          >
            <Plus className="size-5" />
          </button>
        )}
      </div>

      <div className="mt-3 flex items-start justify-between gap-3">
        <Link href={href} className="min-w-0">
          <h3 className="text-[14px] text-[#5c5668]">{productName(locale, product)}</h3>
          <p className={cn("mt-1 text-lg", soldOut && "text-[#9b95ab]")}>
            <Price ngn={product.price} />
          </p>
        </Link>
        {product.colours.length > 1 && (
          <div className="flex shrink-0 gap-1 pt-1" role="group" aria-label={t("product.colours")}>
            {product.colours.map((option, i) => (
              <button
                key={option.name}
                type="button"
                title={colourName(locale, option.name)}
                aria-label={t("product.showColour", { colour: colourName(locale, option.name) })}
                aria-pressed={i === colourIndex}
                onClick={() => setColourIndex(i)}
                onMouseEnter={() => setColourIndex(i)}
                className={cn(
                  "grid size-5 place-items-center rounded-full border transition",
                  i === colourIndex ? "border-[#16121f]" : "border-transparent",
                )}
              >
                <span
                  className="size-3.5 rounded-full ring-1 ring-black/10"
                  style={{ backgroundColor: option.hex }}
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {!soldOut && (
        <QuickAddSheet
          product={product}
          open={sheetOpen}
          initialColour={colourIndex}
          onClose={() => setSheetOpen(false)}
        />
      )}
    </article>
  );
}
