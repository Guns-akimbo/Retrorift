"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChevronRight, Search } from "lucide-react";
import { formatNaira } from "@/data/catalog";
import { ORDER_STATUSES, type OrderStatus } from "@/data/admin";
import { useCatalog } from "@/store/admin-catalog";
import { useAdminOrders } from "@/hooks/use-admin-orders";
import { AdminBody, AdminHeader } from "@/components/admin/admin-header";
import { StatusPill } from "@/components/admin/status-pill";
import { OrderId } from "@/components/admin/order-id";
import { Pagination, usePagination } from "@/components/admin/ui";
import { cn } from "@/lib/utils";

const TABS: { id: OrderStatus | "all"; label: string }[] = [
  { id: "all", label: "All" },
  ...ORDER_STATUSES.map((s) => ({ id: s.id, label: s.short })),
];

export function OrdersList() {
  const orders = useAdminOrders();
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const status = (
    TABS.some((t) => t.id === params.get("status")) ? params.get("status") : "all"
  ) as OrderStatus | "all";
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<"all" | "retail" | "wholesale">("all");

  const setStatus = (id: string) =>
    router.replace(id === "all" ? pathname : `${pathname}?status=${id}`, { scroll: false });
  const counts = Object.fromEntries(
    TABS.map((t) => [
      t.id,
      t.id === "all" ? orders.length : orders.filter((o) => o.status === t.id).length,
    ]),
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase().replace(/^#/, "");
    return orders.filter(
      (o) =>
        (status === "all" || o.status === status) &&
        (kind === "all" || (o.kind ?? "retail") === kind) &&
        (!q ||
          o.orderNumber.includes(q) ||
          o.trackingNumber.toLowerCase().includes(q) ||
          o.customer.name.toLowerCase().includes(q) ||
          o.customer.email.toLowerCase().includes(q)),
    );
  }, [orders, status, kind, query]);

  const pager = usePagination(results, 10, `${status}|${kind}|${query}`);
  const partners = useCatalog((s) => s.partners);
  const partner = (id: string | null) => partners.find((p) => p.id === id)?.name;
  const date = (iso: string) =>
    new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

  return (
    <>
      <AdminHeader title="Orders" description={`${orders.length} orders in total`} />
      <AdminBody>
        <div className="-mx-4 [scrollbar-width:none] overflow-x-auto px-4 md:mx-0 md:px-0">
          <div
            role="tablist"
            aria-label="Order status"
            className="flex w-max gap-1 border-b border-[#e4e5ea]"
          >
            {TABS.map((t) => (
              <button
                key={t.id}
                role="tab"
                type="button"
                aria-selected={status === t.id}
                onClick={() => setStatus(t.id)}
                className={cn(
                  "-mb-px flex h-10 items-center gap-2 border-b-2 px-3 text-sm whitespace-nowrap transition-colors",
                  status === t.id
                    ? "border-[#121214] font-medium text-[#121214]"
                    : "border-transparent text-[#56565f] hover:text-[#121214]",
                )}
              >
                {t.label}
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[11px] tabular-nums",
                    status === t.id ? "bg-[#121214] text-white" : "bg-[#ececef]",
                  )}
                >
                  {counts[t.id]}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <label className="relative flex-1">
            <span className="sr-only">Search orders</span>
            <Search className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#9a9cab]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by order number, tracking number or customer"
              className="focus:border-brand focus:ring-brand/15 h-11 w-full rounded-xl border border-[#e4e5ea] bg-white pr-3 pl-10 text-sm focus:ring-4 focus:outline-none"
            />
          </label>
          <div className="flex rounded-xl border border-[#e4e5ea] bg-white p-1">
            {(["all", "retail", "wholesale"] as const).map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={kind === k}
                onClick={() => setKind(k)}
                className={cn(
                  "h-9 flex-1 rounded-lg px-3 text-sm capitalize sm:flex-none",
                  kind === k ? "bg-[#f1ebff] font-medium text-[#3f2b85]" : "text-[#56565f]",
                )}
              >
                {k === "all" ? "All types" : k}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 overflow-hidden rounded-2xl border border-[#ececef] bg-white">
          {results.length === 0 ? (
            <p className="py-16 text-center text-sm text-[#56565f]">
              No orders match these filters.
            </p>
          ) : (
            <>
              {/* Desktop table */}
              <table className="hidden w-full text-left text-sm md:table">
                <thead className="bg-[#fafafb] text-xs text-[#9a9cab]">
                  <tr>
                    <th className="px-5 py-3 font-medium">Order</th>
                    <th className="px-3 py-3 font-medium">Customer</th>
                    <th className="px-3 py-3 font-medium">Items</th>
                    <th className="px-3 py-3 font-medium">Total</th>
                    <th className="px-3 py-3 font-medium">Status</th>
                    <th className="px-3 py-3 font-medium">Delivery partner</th>
                    <th className="w-10" />
                  </tr>
                </thead>
                <tbody>
                  {pager.pageItems.map((o) => (
                    <tr
                      key={o.orderNumber}
                      onClick={() => router.push(`/admin/orders/${o.orderNumber}`)}
                      className="group cursor-pointer border-t border-[#f1f1f4] hover:bg-[#fafafb]"
                    >
                      <td className="px-5 py-3.5">
                        <Link
                          href={`/admin/orders/${o.orderNumber}`}
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`Order ${o.orderNumber}`}
                        >
                          <OrderId
                            value={o.orderNumber}
                            className="group-hover:border-brand group-hover:text-brand"
                          />
                        </Link>
                        <p className="mt-1 text-xs text-[#9a9cab]">
                          {date(o.placedAt)}
                          {o.kind === "wholesale" && (
                            <span className="ml-1.5 rounded bg-[#121214] px-1 py-px text-[10px] text-white">
                              Wholesale
                            </span>
                          )}
                        </p>
                      </td>
                      <td className="px-3 py-3.5">
                        <p className="font-medium">{o.customer.name}</p>
                        <p className="text-xs text-[#9a9cab]">
                          {o.customer.city}, {o.customer.state}
                        </p>
                      </td>
                      <td className="px-3 py-3.5 tabular-nums">
                        {o.lines.reduce((n, l) => n + l.quantity, 0)}
                      </td>
                      <td className="px-3 py-3.5 font-medium tabular-nums">
                        {formatNaira(o.total)}
                      </td>
                      <td className="px-3 py-3.5">
                        <StatusPill status={o.status} />
                      </td>
                      <td className="px-3 py-3.5">
                        {partner(o.partnerId) ?? <span className="text-[#c58a00]">Unassigned</span>}
                      </td>
                      <td className="pr-4">
                        <ChevronRight className="size-4 text-[#c9cbd4] group-hover:text-[#121214]" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {/* Phone cards */}
              <ul className="divide-y divide-[#f1f1f4] md:hidden">
                {pager.pageItems.map((o) => (
                  <li key={o.orderNumber}>
                    <Link
                      href={`/admin/orders/${o.orderNumber}`}
                      className="flex items-center gap-3 px-4 py-3.5 active:bg-[#fafafb]"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="truncate text-[15px] font-medium">{o.customer.name}</p>
                          <p className="text-[15px] font-semibold tabular-nums">
                            {formatNaira(o.total)}
                          </p>
                        </div>
                        <div className="mt-1 flex items-center gap-2 text-xs text-[#9a9cab]">
                          <OrderId value={o.orderNumber} />
                          <span className="truncate">{date(o.placedAt)}</span>
                          {o.kind === "wholesale" && (
                            <span className="rounded bg-[#121214] px-1 py-px text-[10px] text-white">
                              Wholesale
                            </span>
                          )}
                        </div>
                        <div className="mt-2 flex items-center gap-2">
                          <StatusPill status={o.status} />
                          <span className="truncate text-xs text-[#9a9cab]">
                            {partner(o.partnerId) ?? "Unassigned"}
                          </span>
                        </div>
                      </div>
                      <ChevronRight className="size-4 shrink-0 text-[#c9cbd4]" />
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
        <Pagination {...pager} noun="orders" />
      </AdminBody>
    </>
  );
}
