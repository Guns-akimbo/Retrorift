"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Headset } from "lucide-react";
import { useBag } from "@/store/bag";
import { resolveWholesale, useWholesale } from "@/store/wholesale";
import { useHydrated } from "@/hooks/use-hydrated";
import { useT } from "@/i18n/use-t";

// Pages where a floating button would get in the way of finishing a task, or is pointless.
const HIDDEN_ON = ["/checkout", "/wholesale/checkout", "/order-complete", "/contact-us"];

/**
 * "Need Support" from the wholesale design, offered on every page. It steps aside on checkout,
 * while the bag is open and once the footer (which has the contact links) is on screen, and
 * shrinks to an icon on phones so it doesn't cover products.
 */
export function SupportButton() {
  const pathname = usePathname();
  const hydrated = useHydrated();
  const { t } = useT();
  const bagOpen = useBag((state) => state.isOpen);
  const wholesaleItems = useWholesale((state) => state.items);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const observer = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting));
    observer.observe(footer);
    return () => observer.disconnect();
  }, [pathname]);

  // The wholesale order bar sits at the bottom of wholesale pages; sit above it.
  const orderBarShowing =
    hydrated && pathname.startsWith("/wholesale") && resolveWholesale(wholesaleItems).length > 0;

  const show = !HIDDEN_ON.includes(pathname) && !bagOpen && !footerVisible;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.2 }}
          className={`fixed right-4 z-40 transition-[bottom] duration-300 md:right-8 ${orderBarShowing ? "bottom-[88px]" : "bottom-5 md:bottom-6"}`}
        >
          <Link
            href="/contact-us"
            aria-label={t("support.aria")}
            className="flex items-center gap-2 rounded-full bg-white p-1.5 text-sm shadow-[0_8px_24px_rgba(18,18,20,0.15)] transition-shadow hover:shadow-[0_10px_28px_rgba(18,18,20,0.22)] sm:pr-4"
          >
            <span className="bg-lilac text-brand grid size-9 place-items-center rounded-full sm:size-8">
              <Headset className="size-4" />
            </span>
            <span className="hidden sm:inline">{t("support.label")}</span>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
