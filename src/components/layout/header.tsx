"use client";

import Image from "@/components/ui/img";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, Search, ShoppingBag } from "lucide-react";
import { CurrencySwitcher } from "@/components/layout/currency-switcher";
import { CATEGORIES, COLLECTIONS } from "@/data/catalog";
import { bagCount, useBag } from "@/store/bag";
import { useHydrated } from "@/hooks/use-hydrated";
import { BagDrawer } from "@/components/shop/bag-drawer";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { cn } from "@/lib/utils";

const SHOP_LINKS = [
  { label: "All Products", href: "/shop" },
  ...CATEGORIES.map((category) => ({
    label: category.label,
    href: `/shop?category=${category.id}`,
  })),
];
const COLLECTION_LINKS = COLLECTIONS.map((collection) => ({
  label: collection.label,
  href: `/shop?collection=${collection.id}`,
}));
const MENU_COLUMNS = [
  { title: "Shop", links: SHOP_LINKS },
  { title: "Collection", links: COLLECTION_LINKS },
];
const OTHER_LINKS = [
  { label: "Our Story", href: "/our-story" },
  { label: "Lookbook", href: "/lookbook" },
  { label: "Limited Edition", href: "/limited-edition" },
  { label: "Wholesale", href: "/wholesale" },
];

function BagButton() {
  const lines = useBag((state) => state.lines);
  const open = useBag((state) => state.open);
  const hydrated = useHydrated();
  const count = hydrated ? bagCount(lines) : 0;

  return (
    <button
      type="button"
      onClick={open}
      aria-label={`Open bag, ${count} items`}
      className="relative p-2"
    >
      <ShoppingBag className="size-5 md:size-6" strokeWidth={1.5} />
      {count > 0 && (
        <motion.span
          key={count}
          initial={{ scale: 0.4 }}
          animate={{ scale: 1 }}
          className="absolute top-0 right-0 grid size-[18px] place-items-center rounded-full bg-[#5e5e66] text-[11px] text-white"
        >
          {count}
        </motion.span>
      )}
    </button>
  );
}

/** Desktop "SHOP" dropdown (Figma navbar variant 131:812). */
function ShopMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.18 }}
          className="absolute inset-x-0 top-full hidden border-t border-[#ede9f3] bg-white shadow-[0_24px_40px_-24px_rgba(18,18,20,0.25)] lg:block"
        >
          <div className="mx-auto flex max-w-[1440px] justify-between gap-10 p-10">
            <div className="flex gap-[clamp(3rem,10vw,193px)]">
              {MENU_COLUMNS.map((column) => (
                <div key={column.title}>
                  <p className="font-display text-2xl font-bold text-[#543899]">{column.title}</p>
                  <ul className="mt-5 space-y-3">
                    {column.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          onClick={onClose}
                          className="hover:text-brand text-xl font-medium transition-colors"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <Link
              href="/collections"
              onClick={onClose}
              className="group relative h-[358px] w-[495px] shrink-0 overflow-hidden bg-[#d9d9d9]"
            >
              <Image
                src="/images/shop/menu-promo.jpg"
                alt="Two models in a green hoodie and a cream hoodie"
                fill
                sizes="495px"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <span className="text-ink absolute bottom-4 left-4 rounded-full bg-white px-4 py-2 text-sm font-medium">
                Explore our collections →
              </span>
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus whenever the page changes
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setShopOpen(false);
    setMenuOpen(false);
  }

  useEffect(() => {
    if (!shopOpen) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setShopOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [shopOpen]);

  // A short delay on leave stops the panel closing while the pointer moves from "SHOP" into it
  const openShop = () => {
    clearTimeout(closeTimer.current);
    setShopOpen(true);
  };
  const closeShopSoon = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setShopOpen(false), 150);
  };

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 bg-white transition-shadow",
          scrolled && !shopOpen && "shadow-[0_1px_0_rgba(18,18,20,0.08)]",
        )}
        onMouseLeave={closeShopSoon}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 md:h-[77px] md:px-[60px]">
          <Link href="/" aria-label="Retrorift home" className="shrink-0">
            <Image
              src="/brand/logo.png"
              alt="Retrorift"
              width={172}
              height={34}
              priority
              className="h-6 w-auto md:h-[34px]"
            />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-[35px] lg:flex">
            <button
              type="button"
              aria-expanded={shopOpen}
              aria-haspopup="true"
              onMouseEnter={openShop}
              onClick={() => setShopOpen((value) => !value)}
              className={cn(
                "flex items-center gap-2 text-base font-medium uppercase transition-colors",
                shopOpen && "text-brand",
              )}
            >
              Shop
              <ChevronDown
                className={cn("size-4 transition-transform", shopOpen && "rotate-180")}
              />
            </button>
            {OTHER_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onMouseEnter={closeShopSoon}
                className="hover:text-brand text-base font-medium uppercase transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1 md:gap-3">
            <CurrencySwitcher className="hidden md:block" />
            <button type="button" aria-label="Search" className="p-2">
              <Search className="size-5 md:size-6" strokeWidth={1.5} />
            </button>
            <BagButton />
            <Link
              href="/track-order"
              className="hover:text-brand hidden text-base text-[#5c5668] uppercase transition-colors md:inline"
            >
              Track order
            </Link>
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              className="p-2 lg:hidden"
            >
              <Menu className="size-6" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <div onMouseEnter={openShop}>
          <ShopMenu open={shopOpen} onClose={() => setShopOpen(false)} />
        </div>
      </header>

      {/* Dims the page behind the open shop menu */}
      <AnimatePresence>
        {shopOpen && (
          <motion.div
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShopOpen(false)}
            className="bg-ink/25 fixed inset-0 z-40 hidden lg:block"
          />
        )}
      </AnimatePresence>

      {/* Outside <header> so the fixed panel covers the whole screen */}
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />

      <BagDrawer />
    </>
  );
}
