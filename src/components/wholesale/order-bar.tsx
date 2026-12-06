"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Headset } from "lucide-react";
import { formatNaira } from "@/data/catalog";
import { resolveWholesale, useWholesale } from "@/store/wholesale";
import { useHydrated } from "@/hooks/use-hydrated";

/**
 * Wholesale-only chrome: the "Need Support" button from the design, and a bar that keeps the
 * running wholesale order in view while browsing.
 */
export function WholesaleOrderBar() {
  const hydrated = useHydrated();
  const pathname = usePathname();
  const items = useWholesale((state) => state.items);
  const lines = hydrated ? resolveWholesale(items) : [];
  const pieces = lines.reduce((sum, line) => sum + line.pieces, 0);
  const total = lines.reduce((sum, line) => sum + line.total, 0);
  const onCheckout = pathname === "/wholesale/checkout";
  const showBar = lines.length > 0 && !onCheckout;

  return (
    <>
      <Link
        href="/contact-us"
        className={`fixed right-4 z-40 flex items-center gap-2 rounded-full bg-white py-1.5 pr-4 pl-1.5 text-sm shadow-[0_8px_24px_rgba(18,18,20,0.15)] transition-[bottom] md:right-8 ${showBar ? "bottom-24" : "bottom-6"}`}
      >
        <span className="bg-lilac text-brand grid size-8 place-items-center rounded-full">
          <Headset className="size-4" />
        </span>
        Need Support
      </Link>

      <AnimatePresence>
        {showBar && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.4, ease: [0.65, 0, 0.35, 1] }}
            className="fixed inset-x-0 bottom-0 z-40 border-t border-[#ececef] bg-white/95 backdrop-blur"
          >
            <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3 md:px-[60px]">
              <div className="min-w-0">
                <p className="text-xs text-[#9a9cab]">Your wholesale order</p>
                <p className="truncate text-sm font-medium">
                  {lines.length} {lines.length === 1 ? "product" : "products"} · {pieces} pieces ·{" "}
                  <span className="text-[#3f2b85]">{formatNaira(total)}</span>
                </p>
              </div>
              <Link
                href="/wholesale/checkout"
                className="bg-brand flex h-11 shrink-0 items-center gap-2 rounded-lg px-5 text-sm font-medium text-white transition-colors hover:bg-[#6a3ee6]"
              >
                Review order <ArrowRight className="size-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
