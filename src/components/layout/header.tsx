"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, Search, ShoppingBag, X } from "lucide-react";
import { NAV_LINKS, SHOP_MENU } from "@/data/home";
import { useBag } from "@/store/bag";
import { cn } from "@/lib/utils";

function BagButton() {
  const count = useBag((state) => state.count());
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <Link href="/bag" aria-label={`Bag, ${mounted ? count : 0} items`} className="relative p-2">
      <ShoppingBag className="size-5" strokeWidth={1.5} />
      {mounted && count > 0 && (
        <span className="bg-ink absolute top-0.5 right-0.5 grid size-4 place-items-center rounded-full text-[10px] font-semibold text-white">
          {count}
        </span>
      )}
    </Link>
  );
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 bg-white/95 backdrop-blur transition-shadow",
          scrolled && "shadow-[0_1px_0_rgba(18,18,20,0.08)]",
        )}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 md:h-[77px] md:px-[60px]">
          <Link href="/" aria-label="Retrorift home" className="shrink-0">
            <Image
              src="/brand/logo.png"
              alt="Retrorift"
              width={170}
              height={33}
              priority
              className="h-6 w-auto md:h-[30px]"
            />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-10 lg:flex">
            {NAV_LINKS.map((link) =>
              "hasMenu" in link ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setShopOpen(true)}
                  onMouseLeave={() => setShopOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={shopOpen}
                    onClick={() => setShopOpen((open) => !open)}
                    className="flex items-center gap-1.5 text-[13px] font-medium tracking-wide uppercase"
                  >
                    {link.label}
                    <ChevronDown
                      className={cn("size-3.5 transition-transform", shopOpen && "rotate-180")}
                    />
                  </button>
                  <AnimatePresence>
                    {shopOpen && (
                      <motion.ul
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-1/2 w-44 -translate-x-1/2 rounded-md bg-white p-2 shadow-lg ring-1 ring-black/5"
                      >
                        {SHOP_MENU.map((item) => (
                          <li key={item.label}>
                            <Link
                              href={item.href}
                              className="hover:bg-brand-light/40 block rounded px-3 py-2 text-sm"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className="hover:text-brand text-[13px] font-medium tracking-wide uppercase transition-colors"
                >
                  {link.label}
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-1 md:gap-3">
            <button type="button" aria-label="Search" className="p-2">
              <Search className="size-5" strokeWidth={1.5} />
            </button>
            <BagButton />
            <Link
              href="/track-order"
              className="hover:text-brand text-muted hidden text-[13px] tracking-wide uppercase transition-colors md:inline"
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
      </header>

      {/* Outside <header>: its backdrop blur would otherwise trap this fixed panel inside the bar */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[60] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="bg-ink/40 absolute inset-0" onClick={() => setMenuOpen(false)} />
            <motion.nav
              aria-label="Mobile"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="absolute inset-y-0 right-0 flex w-[85%] max-w-sm flex-col bg-white px-6 py-5"
            >
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
                className="-mr-2 self-end p-2"
              >
                <X className="size-6" strokeWidth={1.5} />
              </button>
              <ul className="font-display mt-6 space-y-5 text-3xl font-bold uppercase">
                {[...SHOP_MENU.slice(0, 3), ...NAV_LINKS.slice(1)].map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} onClick={() => setMenuOpen(false)}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/track-order"
                onClick={() => setMenuOpen(false)}
                className="text-muted mt-auto text-sm tracking-wide uppercase"
              >
                Track order
              </Link>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
