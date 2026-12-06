"use client";

import Link from "next/link";
import { useState } from "react";
import { CalendarClock, ChevronRight, MapPin, PackageCheck, Phone, Truck } from "lucide-react";
import { type AdminOrder, type OrderStatus } from "@/data/admin";
import { useCatalog } from "@/store/admin-catalog";
import { useAdminOrders } from "@/hooks/use-admin-orders";
import { useAdmin } from "@/store/admin";
import { AdminBody, AdminHeader } from "@/components/admin/admin-header";
import { StatusPill } from "@/components/admin/status-pill";
import { OrderId } from "@/components/admin/order-id";
import { cn } from "@/lib/utils";

const TABS: { id: OrderStatus; label: string; empty: string; icon: typeof Truck }[] = [
  { id: "packed", label: "To collect", empty: "Nothing to collect right now.", icon: PackageCheck },
  { id: "transit", label: "On the way", empty: "No parcels on the road.", icon: Truck },
  {
    id: "delivered",
    label: "Delivered",
    empty: "No deliveries completed yet.",
    icon: CalendarClock,
  },
];

/** Delivery partner home: only the orders assigned to their company. */
export function Deliveries() {
  const session = useAdmin((s) => s.session);
  const orders = useAdminOrders().filter((o) => o.partnerId && o.partnerId === session?.partnerId);
  const [tab, setTab] = useState<OrderStatus>("packed");
  const partner = useCatalog((s) => s.partners).find((p) => p.id === session?.partnerId);
  const list = orders.filter((o) => o.status === tab);
  const count = (id: OrderStatus) => orders.filter((o) => o.status === id).length;

  return (
    <>
      <AdminHeader
        title="My deliveries"
        description={partner ? `${partner.name} · ${partner.coverage.join(", ")}` : undefined}
      />
      <AdminBody>
        <div className="grid grid-cols-3 gap-2 md:max-w-[640px] md:gap-3">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={tab === t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                "rounded-2xl border p-3 text-left transition-colors md:p-4",
                tab === t.id
                  ? "border-brand bg-[#faf8ff]"
                  : "border-[#ececef] bg-white hover:border-[#c9cbd4]",
              )}
            >
              <t.icon className={cn("size-5", tab === t.id ? "text-brand" : "text-[#9a9cab]")} />
              <p className="mt-2 text-2xl font-semibold tabular-nums">{count(t.id)}</p>
              <p className="text-xs text-[#56565f] md:text-sm">{t.label}</p>
            </button>
          ))}
        </div>

        <ul className="mt-5 space-y-3 md:max-w-[880px]">
          {list.length === 0 && (
            <li className="rounded-2xl border border-dashed border-[#d9dae0] bg-white py-14 text-center text-sm text-[#56565f]">
              {TABS.find((t) => t.id === tab)?.empty}
            </li>
          )}
          {list.map((o) => (
            <DeliveryCard key={o.orderNumber} order={o} />
          ))}
        </ul>
      </AdminBody>
    </>
  );
}

function DeliveryCard({ order }: { order: AdminOrder }) {
  const items = order.lines.reduce((n, l) => n + l.quantity, 0);
  const eta = new Date(order.estimatedDelivery).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
  return (
    <li className="rounded-2xl border border-[#ececef] bg-white">
      <Link
        href={`/admin/deliveries/${order.orderNumber}`}
        className="flex items-start gap-3 p-4 md:p-5"
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <OrderId value={order.orderNumber} />
            <StatusPill status={order.status} />
          </div>
          <p className="mt-2 flex items-start gap-2 text-sm">
            <MapPin className="mt-0.5 size-4 shrink-0 text-[#9a9cab]" />
            <span>
              {order.customer.name} · {order.customer.address}, {order.customer.city},{" "}
              {order.customer.state}
            </span>
          </p>
          <p className="mt-1.5 text-xs text-[#56565f]">
            {items} {items === 1 ? "item" : "items"} · {order.deliveryType} · Due {eta}
          </p>
        </div>
        <ChevronRight className="mt-1 size-5 shrink-0 text-[#c9cbd4]" />
      </Link>
      {order.status !== "delivered" && (
        <div className="flex border-t border-[#f1f1f4]">
          <a
            href={`tel:${order.customer.phone.replace(/\s/g, "")}`}
            className="flex h-11 flex-1 items-center justify-center gap-2 text-sm text-[#3a3a40] hover:bg-[#fafafb]"
          >
            <Phone className="size-4" /> Call customer
          </a>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${order.customer.address}, ${order.customer.city}, ${order.customer.state}`)}`}
            target="_blank"
            rel="noreferrer"
            className="flex h-11 flex-1 items-center justify-center gap-2 border-l border-[#f1f1f4] text-sm text-[#3a3a40] hover:bg-[#fafafb]"
          >
            <MapPin className="size-4" /> Directions
          </a>
        </div>
      )}
    </li>
  );
}
