"use client";

import Image from "@/components/ui/img";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Check, Copy, Mail, MapPin, Phone, Truck, UserRound } from "lucide-react";
import { toast } from "sonner";
import { formatNaira } from "@/data/catalog";
import { ORDER_STATUSES, statusLabel, type AdminOrder, type OrderStatus } from "@/data/admin";
import { useCatalog } from "@/store/admin-catalog";
import { useAdminOrders } from "@/hooks/use-admin-orders";
import { useAdmin } from "@/store/admin";
import { copyWithToast } from "@/lib/notify";
import { AdminBody, Panel } from "@/components/admin/admin-header";
import { StatusPill } from "@/components/admin/status-pill";
import { OrderId } from "@/components/admin/order-id";
import { ConfirmDialog } from "@/components/admin/confirm-dialog";
import { cn } from "@/lib/utils";

const fmt = (iso?: string, time = false) =>
  iso
    ? new Date(iso).toLocaleString("en-GB", {
        day: "numeric",
        month: "short",
        year: time ? undefined : "numeric",
        ...(time ? { hour: "2-digit", minute: "2-digit" } : {}),
      })
    : undefined;

type Step = { to: OrderStatus; label: string; confirm: string; body: string };
const NEXT_ADMIN: Partial<Record<OrderStatus, Step>> = {
  placed: {
    to: "packed",
    label: "Mark as packed",
    confirm: "Mark this order as packed?",
    body: "Do this once every item is checked and boxed.",
  },
  packed: {
    to: "transit",
    label: "Mark as picked up",
    confirm: "Has the delivery partner collected it?",
    body: "The customer is told their order is on the way.",
  },
  transit: {
    to: "delivered",
    label: "Mark as delivered",
    confirm: "Mark this order as delivered?",
    body: "Only once the customer has the parcel.",
  },
};
const NEXT_PARTNER: Partial<Record<OrderStatus, Step>> = {
  packed: {
    to: "transit",
    label: "Confirm pickup",
    confirm: "Confirm you have collected this parcel?",
    body: "The customer will be told it's on the way.",
  },
  transit: {
    to: "delivered",
    label: "Mark as delivered",
    confirm: "Has the customer received the parcel?",
    body: "This completes the delivery.",
  },
};

/** One order. Admins see everything and run it; a delivery partner sees what they need to deliver. */
export function OrderDetail({
  orderNumber,
  mode,
}: {
  orderNumber: string;
  mode: "admin" | "partner";
}) {
  const orders = useAdminOrders();
  const session = useAdmin((s) => s.session);
  const setStatus = useAdmin((s) => s.setStatus);
  const assignPartner = useAdmin((s) => s.assignPartner);
  const partners = useCatalog((s) => s.partners);
  const [confirming, setConfirming] = useState<Step | null>(null);
  const order = orders.find((o) => o.orderNumber === orderNumber);
  const back =
    mode === "admin"
      ? { href: "/admin/orders", label: "Orders" }
      : { href: "/admin/deliveries", label: "My deliveries" };

  // Partners can only open orders assigned to them
  if (!order || (mode === "partner" && order.partnerId !== session?.partnerId)) {
    return (
      <AdminBody>
        <Link
          href={back.href}
          className="inline-flex items-center gap-1.5 text-sm text-[#56565f] hover:text-[#121214]"
        >
          <ArrowLeft className="size-4" /> {back.label}
        </Link>
        <p className="mt-16 text-center text-lg">We couldn&apos;t find that order.</p>
      </AdminBody>
    );
  }

  const step = (mode === "admin" ? NEXT_ADMIN : NEXT_PARTNER)[order.status];
  const assigned = partners.find((p) => p.id === order.partnerId);
  const assignedUsable = !!assigned && assigned.access && assigned.status === "active";
  // A packed order needs a partner who can still deliver before it can be picked up
  const needsPartner = mode === "admin" && order.status === "packed" && !assignedUsable;
  const partner = partners.find((p) => p.id === order.partnerId);
  const items = order.lines.reduce((n, l) => n + l.quantity, 0);

  const run = (s: Step) => {
    setStatus(order.orderNumber, s.to);
    toast.success(`Order #${order.orderNumber}: ${statusLabel(s.to).toLowerCase()}`);
  };

  return (
    <>
      <div className="px-4 pt-6 md:px-8 md:pt-8">
        <Link
          href={back.href}
          className="inline-flex items-center gap-1.5 text-sm text-[#56565f] hover:text-[#121214]"
        >
          <ArrowLeft className="size-4" /> {back.label}
        </Link>
        <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="flex items-center gap-2">
                <span className="font-display text-[22px] font-bold md:text-[28px]">Order</span>
                <OrderId value={order.orderNumber} size="lg" />
              </h1>
              <StatusPill status={order.status} />
              {order.kind === "wholesale" && (
                <span className="rounded-md bg-[#121214] px-2 py-0.5 text-xs text-white">
                  Wholesale
                </span>
              )}
            </div>
            <p className="mt-1 text-sm text-[#56565f]">
              Placed {fmt(order.placedAt, true)} · {items} {items === 1 ? "item" : "items"} ·{" "}
              {order.customer.name}
            </p>
          </div>
          {step && (
            <div className="flex flex-col items-start gap-1.5 sm:items-end">
              <button
                type="button"
                disabled={needsPartner}
                onClick={() => setConfirming(step)}
                title={needsPartner ? "Assign a delivery partner first" : undefined}
                className="bg-brand flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-medium text-white transition-colors hover:bg-[#6a3ee6] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Check className="size-4" /> {step.label}
              </button>
              {needsPartner && (
                <p className="text-xs text-[#c58a00]">
                  {assigned
                    ? "The assigned partner is no longer active"
                    : "Assign a delivery partner first"}
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      <AdminBody>
        <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_360px]">
          <div className="space-y-4">
            <Panel title="Progress">
              <Timeline order={order} />
            </Panel>

            <Panel title={`Items (${items})`}>
              <ul className="mt-2 divide-y divide-[#f1f1f4] px-5">
                {order.lines.map((l, i) => (
                  <li key={i} className="flex items-center gap-4 py-3.5">
                    <span className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-[#f6f6f8]">
                      <Image src={l.image} alt="" fill sizes="56px" className="object-cover" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{l.name}</p>
                      <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[#56565f]">
                        <span
                          className="size-2.5 rounded-full ring-1 ring-black/10"
                          style={{ backgroundColor: l.colourHex }}
                        />
                        {l.colour} · Size {l.size}
                      </p>
                    </div>
                    <p className="text-sm text-[#56565f] tabular-nums">×{l.quantity}</p>
                    {mode === "admin" && (
                      <p className="w-24 text-right text-sm font-medium tabular-nums">
                        {formatNaira(l.price * l.quantity)}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
              {mode === "admin" && (
                <dl className="mx-5 mt-1 mb-5 space-y-2 border-t border-[#f1f1f4] pt-4 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-[#56565f]">Subtotal</dt>
                    <dd className="tabular-nums">
                      {formatNaira(order.subtotal + (order.promo?.amount ?? 0))}
                    </dd>
                  </div>
                  {order.promo && (
                    <div className="flex justify-between text-[#1f7a3a]">
                      <dt>Discount ({order.promo.code})</dt>
                      <dd className="tabular-nums">−{formatNaira(order.promo.amount)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <dt className="text-[#56565f]">Delivery ({order.deliveryType})</dt>
                    <dd className="tabular-nums">{formatNaira(order.shipping)}</dd>
                  </div>
                  <div className="flex justify-between border-t border-[#f1f1f4] pt-3 text-base font-semibold">
                    <dt>Total paid</dt>
                    <dd className="tabular-nums">{formatNaira(order.total)}</dd>
                  </div>
                </dl>
              )}
            </Panel>
          </div>

          <div className="space-y-4">
            <Panel title="Customer">
              <div className="space-y-2.5 px-5 pt-3 pb-5 text-sm">
                <p className="flex items-center gap-2.5">
                  <UserRound className="size-4 text-[#9a9cab]" /> {order.customer.name}
                </p>
                <a
                  href={`tel:${order.customer.phone.replace(/\s/g, "")}`}
                  className="hover:text-brand flex items-center gap-2.5"
                >
                  <Phone className="size-4 text-[#9a9cab]" /> {order.customer.phone}
                </a>
                {mode === "admin" && (
                  <a
                    href={`mailto:${order.customer.email}`}
                    className="hover:text-brand flex items-center gap-2.5"
                  >
                    <Mail className="size-4 text-[#9a9cab]" /> {order.customer.email}
                  </a>
                )}
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-[#9a9cab]" />
                  <span>
                    {order.customer.address}
                    <br />
                    {order.customer.city}, {order.customer.state}, {order.customer.country}
                  </span>
                </p>
              </div>
            </Panel>

            <Panel title="Delivery">
              <div className="px-5 pt-3 pb-5 text-sm">
                {mode === "admin" && (order.status === "placed" || order.status === "packed") ? (
                  <PartnerPicker
                    order={order}
                    onAssign={(id) => assignPartner(order.orderNumber, id)}
                  />
                ) : (
                  <p className="flex items-center gap-2.5">
                    <Truck className="size-4 text-[#9a9cab]" /> {partner?.name ?? "Unassigned"}
                  </p>
                )}
                <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-[#f1f1f4] pt-4">
                  <Meta label="Delivery type" value={order.deliveryType} />
                  <Meta label="Estimated delivery" value={fmt(order.estimatedDelivery)} />
                  <Meta label="Tracking number" value={order.trackingNumber} copy />
                  {mode === "admin" && (
                    <Meta label="Delivery fee" value={formatNaira(order.shipping)} />
                  )}
                </dl>
              </div>
            </Panel>

            {mode === "admin" && (
              <Panel title="Payment">
                <dl className="grid grid-cols-2 gap-x-4 gap-y-3 px-5 pt-3 pb-5 text-sm">
                  <Meta label="Transaction ID" value={order.transactionId} copy />
                  <Meta label="Status" value="Paid" />
                  <Meta label="Amount" value={formatNaira(order.total)} />
                  <Meta label="Channel" value="Card (test mode)" />
                </dl>
              </Panel>
            )}
          </div>
        </div>
      </AdminBody>

      <ConfirmDialog
        open={!!confirming}
        title={confirming?.confirm ?? ""}
        body={confirming?.body}
        confirmLabel={confirming?.label ?? ""}
        onConfirm={() => confirming && run(confirming)}
        onClose={() => setConfirming(null)}
      />
    </>
  );
}

function Meta({ label, value, copy }: { label: string; value?: string; copy?: boolean }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs text-[#9a9cab]">{label}</dt>
      <dd className="mt-0.5 flex items-center gap-1.5 font-medium">
        <span className="truncate">{value ?? "—"}</span>
        {copy && value && (
          <button
            type="button"
            onClick={() => copyWithToast(value, label)}
            aria-label={`Copy ${label}`}
            className="text-[#9a9cab] hover:text-[#121214]"
          >
            <Copy className="size-3.5" />
          </button>
        )}
      </dd>
    </div>
  );
}

function Timeline({ order }: { order: AdminOrder }) {
  const current = ORDER_STATUSES.findIndex((s) => s.id === order.status);
  return (
    <ol className="grid gap-0 px-5 pt-4 pb-5 md:grid-cols-4">
      {ORDER_STATUSES.map((s, i) => {
        const done = i <= current;
        const at = order.history[s.id];
        return (
          <li
            key={s.id}
            className="relative flex gap-3 pb-5 last:pb-0 md:flex-col md:gap-2 md:pb-0"
          >
            {/* connector */}
            {i < ORDER_STATUSES.length - 1 && (
              <span
                aria-hidden
                className={cn(
                  "absolute top-7 bottom-0 left-[13px] w-0.5 md:top-[13px] md:right-0 md:bottom-auto md:left-7 md:h-0.5 md:w-auto",
                  i < current ? "bg-brand" : "bg-[#ececef]",
                )}
              />
            )}
            <span
              className={cn(
                "relative z-10 grid size-7 shrink-0 place-items-center rounded-full text-xs font-medium",
                done ? "bg-brand text-white" : "border-2 border-[#e4e5ea] bg-white text-[#9a9cab]",
                i === current && "ring-4 ring-[#e5dcfd]",
              )}
            >
              {done ? <Check className="size-3.5" /> : i + 1}
            </span>
            <div>
              <p className={cn("text-sm", done ? "font-medium" : "text-[#9a9cab]")}>{s.label}</p>
              <p className="text-xs text-[#9a9cab]">{at ? fmt(at, true) : "Pending"}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

function PartnerPicker({
  order,
  onAssign,
}: {
  order: AdminOrder;
  onAssign: (id: string | null) => void;
}) {
  // Active partners, plus the one already assigned even if they've since lost access, so it can be removed
  const options = useCatalog((s) => s.partners).filter(
    (p) => (p.status === "active" && p.access) || p.id === order.partnerId,
  );
  return (
    <fieldset>
      <legend className="text-xs text-[#9a9cab]">Delivery partner</legend>
      <div className="mt-2 space-y-2">
        {options.map((p) => {
          const on = order.partnerId === p.id;
          const unavailable = !(p.status === "active" && p.access);
          const covers = p.coverage.includes(order.deliveryType) && !unavailable;
          return (
            <button
              key={p.id}
              type="button"
              disabled={!covers && !on}
              aria-pressed={on}
              onClick={() => {
                onAssign(on ? null : p.id);
                toast.success(on ? "Delivery partner removed" : `Assigned to ${p.name}`);
              }}
              className={cn(
                "flex w-full items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors",
                on ? "border-brand bg-[#faf8ff]" : "border-[#e4e5ea] hover:border-[#c9cbd4]",
                !covers && "cursor-not-allowed opacity-50",
              )}
            >
              <span className="min-w-0">
                <span className="block truncate font-medium">{p.name}</span>
                <span className="text-xs text-[#9a9cab]">
                  {unavailable
                    ? "No longer active · remove and pick another"
                    : covers
                      ? p.coverage.join(" · ")
                      : `Doesn't cover ${order.deliveryType.toLowerCase()}`}
                </span>
              </span>
              <span
                className={cn(
                  "grid size-5 shrink-0 place-items-center rounded-full border",
                  on ? "border-brand bg-brand text-white" : "border-[#c9cbd4]",
                )}
              >
                {on && <Check className="size-3" />}
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
