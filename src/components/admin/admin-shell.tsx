"use client";

import Image from "@/components/ui/img";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  Boxes,
  ChartNoAxesCombined,
  LayoutGrid,
  LogOut,
  Menu,
  Newspaper,
  PackageCheck,
  Settings,
  Shirt,
  ShoppingBag,
  Truck,
  X,
  type LucideIcon,
} from "lucide-react";
import { useAdmin } from "@/store/admin";
import { useCatalog } from "@/store/admin-catalog";
import { useHydrated } from "@/hooks/use-hydrated";
import { HOME_FOR, can, type Permission } from "@/lib/permissions";
import { cn } from "@/lib/utils";

type NavItem = { label: string; href: string; permission: Permission; icon: LucideIcon };
const NAV: { group: string; items: NavItem[] }[] = [
  {
    group: "Store",
    items: [
      { label: "Overview", href: "/admin", permission: "overview:view", icon: ChartNoAxesCombined },
      { label: "Orders", href: "/admin/orders", permission: "orders:view", icon: ShoppingBag },
    ],
  },
  {
    group: "Catalogue",
    items: [
      {
        label: "Retail products",
        href: "/admin/products/retail",
        permission: "products:manage",
        icon: Shirt,
      },
      {
        label: "Wholesale products",
        href: "/admin/products/wholesale",
        permission: "products:manage",
        icon: Boxes,
      },
      {
        label: "Collections",
        href: "/admin/collections",
        permission: "collections:manage",
        icon: LayoutGrid,
      },
    ],
  },
  {
    group: "Content",
    items: [{ label: "Blog", href: "/admin/blog", permission: "blog:manage", icon: Newspaper }],
  },
  {
    group: "Delivery",
    items: [
      {
        label: "Delivery partners",
        href: "/admin/partners",
        permission: "partners:manage",
        icon: Truck,
      },
      {
        label: "My deliveries",
        href: "/admin/deliveries",
        permission: "deliveries:view-own",
        icon: PackageCheck,
      },
    ],
  },
  {
    group: "Account",
    items: [
      { label: "Settings", href: "/admin/settings", permission: "settings:store", icon: Settings },
      { label: "Settings", href: "/admin/account", permission: "settings:partner", icon: Settings },
    ],
  },
];

/** Sidebar layout for every signed-in back-office screen; shows only what the role may open. */
export function AdminShell({ children }: { children: React.ReactNode }) {
  const hydrated = useHydrated();
  const router = useRouter();
  const pathname = usePathname();
  const session = useAdmin((s) => s.session);
  const signOut = useAdmin((s) => s.signOut);
  const [menuOpen, setMenuOpen] = useState(false);

  const partner = useCatalog((s) => s.partners.find((p) => p.id === session?.partnerId));
  // A partner whose access was revoked or whose account was closed is signed out at once
  const partnerBlocked =
    session?.role === "partner" && (!partner || !partner.access || partner.status === "suspended");
  // Partners have no overview; send them to their deliveries
  const partnerAtHome = session?.role === "partner" && pathname === "/admin";

  const kickedOut = useRef(false);
  useEffect(() => {
    if (!hydrated) return;
    if (partnerBlocked) {
      kickedOut.current = true;
      signOut();
      router.replace("/admin/login?reason=revoked");
    } else if (!session) {
      // Don't overwrite the "access revoked" redirect above
      if (!kickedOut.current) router.replace(`/admin/login?next=${encodeURIComponent(pathname)}`);
    } else if (partnerAtHome) router.replace(HOME_FOR.partner);
  }, [hydrated, session, partnerBlocked, partnerAtHome, signOut, router, pathname]);
  // Close the phone menu when the page changes
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setMenuOpen(false);
  }
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  if (!hydrated || !session || partnerBlocked || partnerAtHome)
    return <div className="min-h-screen bg-white" />;

  const groups = NAV.map((g) => ({
    ...g,
    items: g.items.filter((i) => can(session.role, i.permission)),
  })).filter((g) => g.items.length);
  const home = groups[0]?.items[0]?.href ?? "/admin";
  const isActive = (href: string) =>
    href === "/admin"
      ? pathname === "/admin"
      : pathname === href || pathname.startsWith(`${href}/`);
  const initials = session.name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

  const nav = (
    <nav aria-label="Back office" className="flex min-h-0 flex-1 flex-col">
      <div className="space-y-6 overflow-y-auto">
        {groups.map((group) => (
          <div key={group.group}>
            <p className="px-3 text-[11px] font-medium tracking-[0.08em] text-[#9b95ab] uppercase">
              {group.group}
            </p>
            <ul className="mt-2 space-y-0.5">
              {group.items.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex h-10 items-center gap-3 rounded-xl px-3 text-[14px] transition-colors",
                        active
                          ? "bg-[#f1ebff] font-medium text-[#3f2b85]"
                          : "text-[#5c5668] hover:bg-[#f7f5fa] hover:text-[#16121f]",
                      )}
                    >
                      <item.icon
                        className={cn("size-[18px]", active ? "text-brand" : "text-[#9b95ab]")}
                      />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-auto border-t border-[#ede9f3] pt-4">
        <div className="flex items-center gap-3 px-1">
          <span className="bg-brand grid size-9 shrink-0 place-items-center rounded-full text-sm font-medium text-white">
            {initials}
          </span>
          <div className="min-w-0 flex-1 text-xs">
            <p className="truncate text-sm font-medium text-[#16121f]">{session.name}</p>
            <p className="truncate text-[#9b95ab]">
              {session.role === "admin" ? "Admin" : "Delivery partner"}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              signOut();
              router.replace("/admin/login");
            }}
            aria-label="Log out"
            title="Log out"
            className="grid size-9 place-items-center rounded-lg text-[#5c5668] hover:bg-[#f7f5fa] hover:text-[#16121f]"
          >
            <LogOut className="size-4" />
          </button>
        </div>
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen bg-[#f7f7f9] md:grid md:grid-cols-[248px_minmax(0,1fr)]">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen flex-col border-r border-[#ede9f3] bg-white px-3 pt-6 pb-4 md:flex">
        <Link href={home} className="mb-8 flex items-center gap-2 px-3">
          <Image
            src="/brand/logo.png"
            alt="Retrorift"
            width={122}
            height={24}
            className="h-6 w-auto"
          />
          <span className="rounded-md bg-[#f1ebff] px-1.5 py-0.5 text-[10px] font-medium text-[#3f2b85]">
            {session.role === "admin" ? "Admin" : "Partner"}
          </span>
        </Link>
        {nav}
      </aside>

      {/* Phone top bar */}
      <div className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[#e7e2ef] bg-white px-4 md:hidden">
        <Image
          src="/brand/logo.png"
          alt="Retrorift"
          width={110}
          height={22}
          className="h-5 w-auto"
        />
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          className="grid size-10 place-items-center"
        >
          <Menu className="size-6" />
        </button>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              className="absolute inset-0 bg-black/30"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.3, ease: [0.65, 0, 0.35, 1] }}
              className="absolute inset-y-0 left-0 flex w-[80%] max-w-[300px] flex-col bg-white px-3 pt-4 pb-4"
            >
              <div className="mb-8 flex items-center justify-between">
                <Image
                  src="/brand/logo.png"
                  alt="Retrorift"
                  width={110}
                  height={22}
                  className="h-5 w-auto"
                />
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="grid size-10 place-items-center"
                >
                  <X className="size-6" />
                </button>
              </div>
              {nav}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="min-w-0 overflow-x-clip">{children}</main>
    </div>
  );
}

/** Wraps a page so a role without the permission sees a clear message, never the data. */
export function RequirePermission({
  permission,
  children,
}: {
  permission: Permission;
  children: React.ReactNode;
}) {
  const role = useAdmin((s) => s.session?.role);
  if (!can(role, permission)) {
    return (
      <div className="grid min-h-[60vh] place-items-center px-4 text-center">
        <div>
          <p className="text-xl">You don&apos;t have access to this page.</p>
          <p className="mt-2 text-sm text-[#5c5668]">
            Ask a Retrorift admin if you think you should.
          </p>
        </div>
      </div>
    );
  }
  return <>{children}</>;
}
