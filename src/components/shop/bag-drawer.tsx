"use client";

import { useT } from "@/i18n/use-t";
import { colourName, productName } from "@/i18n/catalog";

import Image from "@/components/ui/img";
import Link from "next/link";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ShoppingBag, X } from "lucide-react";

import { Price } from "@/components/ui/price";
import { bagCount, bagSubtotal, resolveLines, useBag } from "@/store/bag";
import { QuantityStepper } from "@/components/shop/quantity-stepper";
import { buttonStyles } from "@/components/ui/button-link";

// "Shopping Bag" panel from the Figma Bag design, sliding in from the right.
// Smooth ease-in-out both ways (no spring bounce), matched on the backdrop.
const DRAWER_EASE = { duration: 0.45, ease: [0.65, 0, 0.35, 1] } as const;
export function BagDrawer() {
  const { lines, isOpen, close, setQuantity, remove } = useBag();
  const { t, locale } = useT();
  const pathname = usePathname();
  const items = resolveLines(lines);
  const count = bagCount(lines);

  useEffect(() => close(), [pathname, close]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, close]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[70]"
          initial="closed"
          animate="open"
          exit="closed"
          // Keeps the layer mounted until the panel has finished easing out
          variants={{ open: {}, closed: { transition: { when: "afterChildren" } } }}
        >
          <motion.div
            variants={{ open: { opacity: 1 }, closed: { opacity: 0 } }}
            transition={DRAWER_EASE}
            className="bg-ink/40 absolute inset-0"
            onClick={close}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={t("bag.aria", { count })}
            variants={{ open: { x: 0 }, closed: { x: "100%" } }}
            transition={DRAWER_EASE}
            className="absolute inset-y-0 right-0 flex w-full max-w-[644px] flex-col bg-white"
          >
            <header className="flex items-center justify-between border-b border-[#cdc7d9] px-5 py-6 md:px-10">
              <h2 className="text-lg text-[#3b3546]">{t("bag.title", { count })}</h2>
              <button
                type="button"
                onClick={close}
                aria-label={t("bag.close")}
                className="p-1 text-[#9b95ab] hover:text-[#16121f]"
              >
                <X className="size-6" strokeWidth={1.5} />
              </button>
            </header>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
                <ShoppingBag className="text-muted size-10" strokeWidth={1.25} />
                <p className="text-lg">{t("bag.empty")}</p>
                <p className="text-muted text-sm">{t("bag.emptyBody")}</p>
                <Link
                  href="/shop"
                  onClick={close}
                  className={buttonStyles("brand", "mt-2 rounded-lg")}
                >
                  {t("nav.shopAll")}
                </Link>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-[#e7e2ef] overflow-y-auto px-5 md:px-10">
                  {items.map((item) => (
                    <li key={item.key} className="flex gap-5 py-4">
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={close}
                        className="relative h-[129px] w-[129px] shrink-0 overflow-hidden bg-[#f4efe9]"
                      >
                        <Image
                          src={item.colourInfo.image}
                          alt={productName(locale, item.product)}
                          fill
                          sizes="129px"
                          className="object-cover"
                        />
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col text-sm">
                        <p>{productName(locale, item.product)}</p>
                        <p className="mt-1.5">
                          <Price ngn={item.product.price} />
                        </p>
                        <p className="mt-3">{t("bag.size", { size: item.size })}</p>
                        <p>{t("bag.colour", { colour: colourName(locale, item.colour) })}</p>
                        <div className="mt-2.5 flex items-end justify-between gap-3">
                          <QuantityStepper
                            value={item.quantity}
                            onChange={(quantity) => setQuantity(item.key, quantity)}
                            className="h-8 w-[123px] text-sm"
                            label={t("bag.quantityOf", { name: productName(locale, item.product) })}
                          />
                          <button
                            type="button"
                            onClick={() => remove(item.key)}
                            className="text-muted text-xs hover:text-red-600"
                          >
                            {t("common.remove")}
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
                <footer className="bg-[#e9eaee] px-5 py-6 md:px-10">
                  <div className="flex items-center justify-between text-base">
                    <span className="text-[#5c5668]">{t("summary.subtotal")}</span>
                    <span className="font-medium text-[#5c5668]">
                      <Price ngn={bagSubtotal(lines)} />
                    </span>
                  </div>
                  <p className="text-muted mt-1 text-xs">{t("bag.deliveryNote")}</p>
                  <Link
                    href="/checkout"
                    onClick={close}
                    className="mt-5 flex h-14 w-full items-center justify-center rounded-lg bg-[#6c48c8] text-sm font-medium tracking-wide text-white uppercase transition-colors hover:bg-[#5b39b5]"
                  >
                    {t("bag.checkout")}
                  </Link>
                </footer>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
