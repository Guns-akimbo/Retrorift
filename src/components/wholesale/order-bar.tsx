"use client";

import { useT } from "@/i18n/use-t";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";

import { Price } from "@/components/ui/price";
import { resolveWholesale, useWholesale } from "@/store/wholesale";
import { useHydrated } from "@/hooks/use-hydrated";

/**
 * Keeps the running wholesale order in view while browsing wholesale pages.
 */
export function WholesaleOrderBar() {
  const hydrated = useHydrated();
  const pathname = usePathname();
  const items = useWholesale((state) => state.items);
  const lines = hydrated ? resolveWholesale(items) : [];
  const pieces = lines.reduce((sum, line) => sum + line.pieces, 0);
  const { t } = useT();
  const total = lines.reduce((sum, line) => sum + line.total, 0);
  const onCheckout = pathname === "/wholesale/checkout";
  const showBar = lines.length > 0 && !onCheckout;

  return (
    <AnimatePresence>
      {showBar && (
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ duration: 0.4, ease: [0.65, 0, 0.35, 1] }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-[#ede9f3] bg-white/95 backdrop-blur"
        >
          <div className="mx-auto flex max-w-[2400px] items-center justify-between gap-4 px-4 py-3 md:px-[60px]">
            <div className="min-w-0">
              <p className="text-xs text-[#9b95ab]">{t("ws.yourOrder")}</p>
              <p className="truncate text-sm font-medium">
                {t(lines.length === 1 ? "shop.productOne" : "shop.products", {
                  count: lines.length,
                })}{" "}
                · {t("ws.pieces", { count: pieces })} ·{" "}
                <span className="text-[#3f2b85]">
                  <Price ngn={total} />
                </span>
              </p>
            </div>
            <Link
              href="/wholesale/checkout"
              className="bg-brand flex h-11 shrink-0 items-center gap-2 rounded-lg px-5 text-sm font-medium text-white transition-colors hover:bg-[#6a3ee6]"
            >
              {t("ws.review")} <ArrowRight className="size-4" />
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
