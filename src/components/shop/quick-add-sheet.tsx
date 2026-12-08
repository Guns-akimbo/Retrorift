"use client";

import { useT } from "@/i18n/use-t";
import { colourName, productName } from "@/i18n/catalog";

import Image from "@/components/ui/img";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { SIZES, type Product, type Size } from "@/data/catalog";
import { Price } from "@/components/ui/price";
import { useBag } from "@/store/bag";
import { QuantityStepper } from "@/components/shop/quantity-stepper";
import { cn } from "@/lib/utils";
import { notifyAddedToBag } from "@/lib/notify";

/** Phone quick add: pick colour and size in a bottom sheet without leaving the grid. */
export function QuickAddSheet({
  product,
  open,
  initialColour,
  onClose,
}: {
  product: Product;
  open: boolean;
  initialColour: number;
  onClose: () => void;
}) {
  const add = useBag((state) => state.add);
  const [colourIndex, setColourIndex] = useState(initialColour);
  const { t, locale } = useT();
  const [size, setSize] = useState<Size | null>(null);
  const [quantity, setQuantity] = useState(1);
  const colour = product.colours[colourIndex] ?? product.colours[0];

  // Start fresh each time the sheet opens, on the colour the shopper was looking at
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setColourIndex(initialColour);
      setSize(null);
      setQuantity(1);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[65] md:hidden"
          initial="closed"
          animate="open"
          exit="closed"
          variants={{ open: {}, closed: { transition: { when: "afterChildren" } } }}
        >
          <motion.div
            variants={{ open: { opacity: 1 }, closed: { opacity: 0 } }}
            transition={{ duration: 0.3 }}
            className="bg-ink/40 absolute inset-0"
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-label={t("product.quickAddAria", { name: productName(locale, product) })}
            variants={{ open: { y: 0 }, closed: { y: "100%" } }}
            transition={{ duration: 0.4, ease: [0.65, 0, 0.35, 1] }}
            className="absolute inset-x-0 bottom-0 rounded-t-2xl bg-white px-5 pt-5 pb-6"
          >
            <div className="flex gap-4">
              <div className="relative h-[110px] w-[88px] shrink-0 overflow-hidden rounded-lg bg-[#f4efe9]">
                <Image
                  src={colour.image}
                  alt=""
                  fill
                  sizes="88px"
                  className="object-cover object-top"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium">{productName(locale, product)}</p>
                <p className="mt-0.5">
                  <Price ngn={product.price} />
                </p>
                <Link
                  href={`/product/${product.slug}`}
                  onClick={onClose}
                  className="text-brand mt-2 inline-block text-sm underline underline-offset-4"
                >
                  {t("product.viewDetails")}
                </Link>
              </div>
              <button
                type="button"
                aria-label={t("common.close")}
                onClick={onClose}
                className="-mt-1 -mr-1 self-start p-1"
              >
                <X className="size-6" strokeWidth={1.5} />
              </button>
            </div>

            {product.colours.length > 1 && (
              <fieldset className="mt-5">
                <legend className="text-sm text-[#5c5668]">
                  {t("product.colour")}{" "}
                  <span className="text-[#9b95ab]">— {colourName(locale, colour.name)}</span>
                </legend>
                <div className="mt-2 flex gap-2">
                  {product.colours.map((option, i) => (
                    <button
                      key={option.name}
                      type="button"
                      aria-label={colourName(locale, option.name)}
                      aria-pressed={i === colourIndex}
                      onClick={() => setColourIndex(i)}
                      className={cn(
                        "grid size-9 place-items-center rounded-full border",
                        i === colourIndex ? "border-[#16121f]" : "border-transparent",
                      )}
                    >
                      <span
                        className="size-6 rounded-full ring-1 ring-black/10"
                        style={{ backgroundColor: option.hex }}
                      />
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            <fieldset className="mt-4">
              <legend className="text-sm text-[#5c5668]">{t("product.size")}</legend>
              <div className="mt-2 grid grid-cols-5 gap-2">
                {SIZES.map((option) => {
                  const available = product.inStock.includes(option);
                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={!available}
                      aria-pressed={size === option}
                      onClick={() => setSize(option)}
                      className={cn(
                        "h-10 rounded-lg border text-sm",
                        !available && "border-[#e7e2ef] text-[#cdc7d9] line-through",
                        available && size !== option && "border-[#cdc7d9]",
                        size === option && "border-[#16121f] bg-[#16121f] text-white",
                      )}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Quantity sits beside the button so the sheet doesn't grow */}
            <div className="mt-5 flex gap-2">
              <QuantityStepper
                value={quantity}
                onChange={setQuantity}
                label={t("bag.quantityOf", { name: productName(locale, product) })}
                className="h-12 w-[104px] shrink-0 rounded-lg border-[#cdc7d9] text-sm"
              />
              <button
                type="button"
                disabled={!size}
                onClick={() => {
                  if (!size) return;
                  add({ slug: product.slug, colour: colour.name, size }, quantity);
                  notifyAddedToBag(
                    productName(locale, product),
                    t("product.colourSize", { colour: colour.name, size }),
                    quantity,
                  );
                  onClose();
                }}
                className="bg-brand h-12 min-w-0 flex-1 rounded-lg text-sm font-medium text-white transition-opacity disabled:opacity-40"
              >
                {size ? (
                  <>
                    {t("product.addToBag")} · <Price ngn={product.price * quantity} />
                  </>
                ) : (
                  t("product.chooseSize")
                )}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
