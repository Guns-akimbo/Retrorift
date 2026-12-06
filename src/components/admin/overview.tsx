"use client";

import Image from "@/components/ui/img";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  PackageOpen,
  Truck,
  Wallet,
  ShoppingBag,
} from "lucide-react";
import { formatNaira } from "@/data/catalog";
import { customerShort, type AdminOrder } from "@/data/admin";
import { useCatalog } from "@/store/admin-catalog";
import { useAdminOrders } from "@/hooks/use-admin-orders";
import { useAdmin } from "@/store/admin";
import { AdminBody, AdminHeader, Panel } from "@/components/admin/admin-header";
import { StatusPill } from "@/components/admin/status-pill";
import { OrderId } from "@/components/admin/order-id";
import { cn } from "@/lib/utils";

const DAY = 864e5;
const RANGES = [
  { id: 7, label: "Last 7 days" },
  { id: 14, label: "Last 14 days" },
  { id: 30, label: "Last 30 days" },
] as const;

export function Overview() {
  const orders = useAdminOrders();
  const name = useAdmin((s) => s.session?.name ?? "");
  const [range, setRange] = useState<(typeof RANGES)[number]["id"]>(7);
  // Mock data is dated around this point; real data uses "now"
  const [loadedAt] = useState(() => Date.now());
  const now = useMemo(
    () => Math.max(loadedAt, ...orders.map((o) => Date.parse(o.placedAt))),
    [orders, loadedAt],
  );

  const within = (o: AdminOrder, from: number, to: number) => {
    const t = Date.parse(o.placedAt);
    return t > from && t <= to;
  };
  const current = orders.filter((o) => within(o, now - range * DAY, now));
  const previous = orders.filter((o) => within(o, now - 2 * range * DAY, now - range * DAY));
  const revenue = current.reduce((n, o) => n + o.total, 0);
  const prevRevenue = previous.reduce((n, o) => n + o.total, 0);
  const change = (a: number, b: number) => (b === 0 ? null : Math.round(((a - b) / b) * 100));

  const toPack = orders.filter((o) => o.status === "placed");
  const unassigned = orders.filter((o) => o.status === "packed" && !o.partnerId);
  const inTransit = orders.filter((o) => o.status === "transit");
  const activePartners = useCatalog((s) => s.partners).filter(
    (p) => p.status === "active" && p.access,
  ).length;

  const tiles = [
    {
      label: "Revenue",
      value: formatNaira(revenue),
      delta: change(revenue, prevRevenue),
      icon: Wallet,
    },
    {
      label: "Orders",
      value: current.length,
      delta: change(current.length, previous.length),
      icon: ShoppingBag,
    },
    { label: "To pack", value: toPack.length, note: "Waiting to be packed", icon: PackageOpen },
    {
      label: "In transit",
      value: inTransit.length,
      note: `${activePartners} active delivery partners`,
      icon: Truck,
    },
  ];

  // Revenue by day for the chart
  const days = Array.from({ length: range }, (_, i) => {
    const end = now - (range - 1 - i) * DAY;
    const start = end - DAY;
    const total = orders.filter((o) => within(o, start, end)).reduce((n, o) => n + o.total, 0);
    return {
      label: new Date(end).toLocaleDateString("en-GB", { day: "numeric", month: "short" }),
      total,
    };
  });
  const peak = Math.max(1, ...days.map((d) => d.total));

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <>
      <AdminHeader
        title="Overview"
        description={`${greeting}, ${name.split(" ")[0]}. Here's how the store is doing.`}
        actions={
          <div
            role="tablist"
            aria-label="Period"
            className="flex rounded-xl border border-[#ececef] bg-white p-1"
          >
            {RANGES.map((r) => (
              <button
                key={r.id}
                role="tab"
                type="button"
                aria-selected={range === r.id}
                onClick={() => setRange(r.id)}
                className={cn(
                  "h-8 rounded-lg px-3 text-sm whitespace-nowrap transition-colors",
                  range === r.id
                    ? "bg-[#121214] text-white"
                    : "text-[#56565f] hover:text-[#121214]",
                )}
              >
                {r.label}
              </button>
            ))}
          </div>
        }
      />
      <AdminBody>
        {(toPack.length > 0 || unassigned.length > 0) && (
          <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-[#f5d48a] bg-[#fffaf0] p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-start gap-3 text-sm">
              <AlertTriangle className="mt-0.5 size-4 shrink-0 text-[#c58a00]" />
              <span>
                <span className="font-medium">Needs attention:</span> {toPack.length}{" "}
                {toPack.length === 1 ? "order" : "orders"} to pack and {unassigned.length} packed{" "}
                {unassigned.length === 1 ? "order has" : "orders have"} no delivery partner.
              </span>
            </p>
            <Link
              href="/admin/orders?status=packed"
              className="flex h-9 shrink-0 items-center gap-1.5 self-start rounded-lg bg-[#121214] px-3 text-sm text-white sm:self-auto"
            >
              Review orders <ArrowRight className="size-4" />
            </Link>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
          {tiles.map((t) => (
            <div key={t.label} className="rounded-2xl border border-[#ececef] bg-white p-4 md:p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-[#56565f]">{t.label}</p>
                <span className="text-brand grid size-8 place-items-center rounded-lg bg-[#f6f2ff]">
                  <t.icon className="size-4" />
                </span>
              </div>
              <p className="mt-3 text-[22px] font-semibold tracking-tight text-[#121214] tabular-nums md:text-[28px]">
                {t.value}
              </p>
              {"delta" in t && t.delta !== undefined ? (
                <p className="mt-1 flex items-center gap-1 text-xs text-[#56565f]">
                  {t.delta === null ? (
                    "No earlier data"
                  ) : (
                    <>
                      <span
                        className={cn(
                          "inline-flex items-center font-medium",
                          t.delta >= 0 ? "text-[#1f7a3a]" : "text-red-600",
                        )}
                      >
                        {t.delta >= 0 ? (
                          <ArrowUpRight className="size-3.5" />
                        ) : (
                          <ArrowDownRight className="size-3.5" />
                        )}
                        {Math.abs(t.delta)}%
                      </span>
                      vs previous {range} days
                    </>
                  )}
                </p>
              ) : (
                <p className="mt-1 text-xs text-[#56565f]">{t.note}</p>
              )}
            </div>
          ))}
        </div>

        <div className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1fr)_360px]">
          <Panel
            title="Revenue"
            action={
              <span className="text-sm text-[#56565f] tabular-nums">{formatNaira(revenue)}</span>
            }
          >
            <div className="px-5 pt-4 pb-5">
              <div
                className="flex h-48 items-end gap-1.5"
                role="img"
                aria-label={`Revenue by day, ${RANGES.find((r) => r.id === range)?.label}`}
              >
                {days.map((d, i) => (
                  <div key={i} className="group relative flex h-full flex-1 flex-col justify-end">
                    <div
                      className={cn(
                        "w-full rounded-t-md transition-colors",
                        d.total ? "group-hover:bg-brand bg-[#c9b8fb]" : "bg-[#f1f1f4]",
                      )}
                      style={{ height: `${Math.max(3, (d.total / peak) * 100)}%` }}
                    />
                    <span className="pointer-events-none absolute -top-8 left-1/2 z-10 hidden -translate-x-1/2 rounded-md bg-[#121214] px-2 py-1 text-[11px] whitespace-nowrap text-white group-hover:block [@media(hover:none)]:!hidden">
                      {d.label}: {formatNaira(d.total)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-2 flex justify-between text-[11px] text-[#9a9cab]">
                <span>{days[0]?.label}</span>
                <span>{days[days.length - 1]?.label}</span>
              </div>
            </div>
          </Panel>
          <TopItems orders={current} />
        </div>

        <Panel
          className="mt-4"
          title="Active orders"
          action={
            <Link
              href="/admin/orders"
              className="text-brand flex items-center gap-1 text-sm font-medium hover:underline"
            >
              View all <ArrowRight className="size-4" />
            </Link>
          }
        >
          <OrdersMiniTable orders={orders.filter((o) => o.status !== "delivered").slice(0, 6)} />
        </Panel>
      </AdminBody>
    </>
  );
}

function TopItems({ orders }: { orders: AdminOrder[] }) {
  const [kind, setKind] = useState<"retail" | "wholesale">("retail");
  const items = Object.values(
    orders
      .filter((o) => (o.kind ?? "retail") === kind)
      .flatMap((o) => o.lines)
      .reduce<Record<string, { name: string; image: string; units: number; revenue: number }>>(
        (acc, l) => {
          const row = (acc[l.slug] ??= { name: l.name, image: l.image, units: 0, revenue: 0 });
          row.units += l.quantity;
          row.revenue += l.quantity * l.price;
          return acc;
        },
        {},
      ),
  )
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5);

  return (
    <Panel
      title="Top items"
      action={
        <div className="flex rounded-lg bg-[#f1f1f4] p-0.5 text-xs">
          {(["retail", "wholesale"] as const).map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={kind === k}
              onClick={() => setKind(k)}
              className={cn(
                "h-7 rounded-md px-2.5 capitalize",
                kind === k ? "bg-white font-medium shadow-sm" : "text-[#56565f]",
              )}
            >
              {k}
            </button>
          ))}
        </div>
      }
    >
      <ul className="px-5 pt-3 pb-4">
        {items.length === 0 && (
          <li className="py-8 text-center text-sm text-[#9a9cab]">
            No {kind} sales in this period.
          </li>
        )}
        {items.map((item, i) => (
          <li
            key={item.name}
            className="flex items-center gap-3 border-b border-[#f1f1f4] py-2.5 last:border-0"
          >
            <span className="w-4 text-xs text-[#9a9cab] tabular-nums">{i + 1}</span>
            <span className="relative size-10 shrink-0 overflow-hidden rounded-lg bg-[#f6f6f8]">
              <Image src={item.image} alt="" fill sizes="40px" className="object-cover" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm">{item.name}</span>
              <span className="text-xs text-[#9a9cab]">{item.units} sold</span>
            </span>
            <span className="text-sm font-medium tabular-nums">{formatNaira(item.revenue)}</span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

export function OrdersMiniTable({ orders }: { orders: AdminOrder[] }) {
  const partners = useCatalog((s) => s.partners);
  const partner = (id: string | null) => partners.find((p) => p.id === id)?.name;
  return (
    <div className="mt-3 overflow-x-auto">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead className="text-xs text-[#9a9cab]">
          <tr className="border-y border-[#f1f1f4]">
            <th className="px-5 py-2.5 font-medium">Order</th>
            <th className="px-3 py-2.5 font-medium">Customer</th>
            <th className="px-3 py-2.5 font-medium">Total</th>
            <th className="px-3 py-2.5 font-medium">Status</th>
            <th className="px-5 py-2.5 font-medium">Delivery partner</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr
              key={o.orderNumber}
              className="group border-b border-[#f1f1f4] last:border-0 hover:bg-[#fafafb]"
            >
              <td className="px-5 py-3">
                <Link href={`/admin/orders/${o.orderNumber}`} aria-label={`Order ${o.orderNumber}`}>
                  <OrderId
                    value={o.orderNumber}
                    className="group-hover:border-brand group-hover:text-brand"
                  />
                </Link>
                <p className="mt-1 flex items-center gap-1 text-xs text-[#9a9cab]">
                  <Clock className="size-3" />{" "}
                  {new Date(o.placedAt).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                  })}
                </p>
              </td>
              <td className="px-3 py-3">{customerShort(o.customer.name)}</td>
              <td className="px-3 py-3 tabular-nums">{formatNaira(o.total)}</td>
              <td className="px-3 py-3">
                <StatusPill status={o.status} />
              </td>
              <td className="px-5 py-3">
                {partner(o.partnerId) ?? <span className="text-[#c58a00]">Unassigned</span>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
