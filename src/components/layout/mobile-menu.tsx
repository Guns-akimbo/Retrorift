"use client";

import { CurrencySwitcher } from "@/components/layout/currency-switcher";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { useT } from "@/i18n/use-t";
import type { MessageKey } from "@/i18n/messages/en";

import Image from "@/components/ui/img";
import Link from "next/link";
import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, X } from "lucide-react";
import { CATEGORIES, COLLECTIONS } from "@/data/catalog";

// Direct links (no sub-menus), so no chevrons
const MORE_LINKS: { label: MessageKey; href: string }[] = [
  { label: "nav.ourStory", href: "/our-story" },
  { label: "nav.lookbook", href: "/lookbook" },
  { label: "nav.limitedEdition", href: "/limited-edition" },
  { label: "nav.wholesale", href: "/wholesale" },
];
const HELP_LINKS: { label: MessageKey; href: string }[] = [
  { label: "nav.trackOrder", href: "/track-order" },
  { label: "nav.contactUs", href: "/contact-us" },
  { label: "nav.faq", href: "/faq" },
];

const EASE = [0.65, 0, 0.35, 1] as const;

// Items ease in one after another once the panel is open
const item = {
  closed: { opacity: 0, y: 12 },
  open: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.12 + i * 0.05, duration: 0.35 },
  }),
};

/** Phone menu: shop-first, with photo tiles for categories and collections. */
export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useT();
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] xl:hidden"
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
          <motion.nav
            aria-label={t("nav.mobile")}
            variants={{ open: { x: 0 }, closed: { x: "100%" } }}
            transition={{ duration: 0.45, ease: EASE }}
            className="absolute inset-y-0 right-0 flex w-[92%] max-w-[420px] flex-col bg-white"
          >
            <div className="flex items-center justify-between border-b border-[#ede9f3] px-5 py-4">
              <Link href="/" onClick={onClose} aria-label={t("nav.home")}>
                <Image
                  src="/brand/logo.png"
                  alt="Retrorift"
                  width={120}
                  height={24}
                  className="h-6 w-auto"
                />
              </Link>
              <button
                type="button"
                aria-label={t("nav.closeMenu")}
                onClick={onClose}
                className="-mr-1 p-1"
              >
                <X className="size-6" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 pt-5 pb-8">
              <motion.div custom={0} variants={item}>
                <Link
                  href="/shop"
                  onClick={onClose}
                  className="bg-ink flex h-12 items-center justify-between rounded-full pr-2 pl-5 text-sm font-medium text-white"
                >
                  {t("nav.shopAll")}
                  <span className="grid size-8 place-items-center rounded-full bg-white/15">
                    <ArrowRight className="size-4" />
                  </span>
                </Link>
              </motion.div>

              <motion.p
                custom={1}
                variants={item}
                className="mt-7 text-xs font-medium tracking-wider text-[#9b95ab] uppercase"
              >
                {t("nav.shopByCategory")}
              </motion.p>
              <motion.div custom={2} variants={item} className="mt-3 grid grid-cols-3 gap-2">
                {CATEGORIES.map((category) => (
                  <Link
                    key={category.id}
                    href={`/shop?category=${category.id}`}
                    onClick={onClose}
                    className="group relative aspect-[3/4] overflow-hidden rounded-xl bg-[#f4efe9]"
                  >
                    <Image
                      src={category.image}
                      alt=""
                      fill
                      sizes="130px"
                      className="object-cover object-top transition-transform duration-500 group-active:scale-105"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-2.5 pt-6 pb-2 text-sm font-medium text-white">
                      {t(`category.${category.id}`)}
                    </span>
                  </Link>
                ))}
              </motion.div>

              <motion.div
                custom={3}
                variants={item}
                className="mt-7 flex items-baseline justify-between"
              >
                <p className="text-xs font-medium tracking-wider text-[#9b95ab] uppercase">
                  {t("nav.collections")}
                </p>
                <Link
                  href="/collections"
                  onClick={onClose}
                  className="text-brand text-xs font-medium"
                >
                  {t("common.seeAll")}
                </Link>
              </motion.div>
              <motion.div
                custom={4}
                variants={item}
                className="-mx-5 mt-3 flex snap-x snap-mandatory scroll-px-5 [scrollbar-width:none] gap-3 overflow-x-auto px-5 pb-1"
              >
                {COLLECTIONS.map((collection) => (
                  <Link
                    key={collection.id}
                    href={`/shop?collection=${collection.id}`}
                    onClick={onClose}
                    className="w-[78%] shrink-0 snap-start overflow-hidden rounded-xl border border-[#ede9f3]"
                  >
                    <div className="relative aspect-[16/10] bg-[#f4efe9]">
                      <Image
                        src={collection.image}
                        alt=""
                        fill
                        sizes="300px"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-3">
                      <p className="font-display text-sm font-bold">
                        {t(`collection.${collection.id}`)}
                      </p>
                      <p className="mt-0.5 text-xs text-[#5c5668]">
                        {t(`collectionBlurb.${collection.id}`)}
                      </p>
                    </div>
                  </Link>
                ))}
              </motion.div>

              <motion.ul
                custom={5}
                variants={item}
                className="mt-7 divide-y divide-[#ede9f3] border-y border-[#ede9f3]"
              >
                {MORE_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className="font-display active:text-brand block py-4 text-lg font-bold uppercase"
                    >
                      {t(link.label)}
                    </Link>
                  </li>
                ))}
              </motion.ul>
            </div>

            <div className="flex items-center justify-between border-t border-[#ede9f3] px-3 py-2">
              <span className="px-2 text-sm text-[#5c5668]">{t("prefs.language")}</span>
              <LanguageSwitcher placement="top" />
            </div>
            <div className="flex items-center justify-between border-t border-[#ede9f3] px-3 py-2">
              <span className="px-2 text-sm text-[#5c5668]">{t("prefs.currency")}</span>
              <CurrencySwitcher placement="top" />
            </div>
            <div className="flex gap-5 border-t border-[#ede9f3] px-5 py-4 text-sm text-[#5c5668]">
              {HELP_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={onClose}
                  className="hover:text-brand"
                >
                  {t(link.label)}
                </Link>
              ))}
            </div>
          </motion.nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
