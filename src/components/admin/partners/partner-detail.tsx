"use client";

import { OrderId } from "@/components/admin/order-id";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  ChevronRight,
  Mail,
  MapPin,
  Phone,
  ShieldAlert,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { toast } from "sonner";
import { formatNaira } from "@/data/catalog";
import { useCatalog } from "@/store/admin-catalog";
import { useAdminOrders } from "@/hooks/use-admin-orders";
import { useHydrated } from "@/hooks/use-hydrated";
import { AdminBody, Panel } from "@/components/admin/admin-header";
import { ConfirmDialog } from "@/components/admin/confirm-dialog";
import { StatusPill } from "@/components/admin/status-pill";
import { Badge, Button, EmptyState } from "@/components/admin/ui";
import { Avatar, PartnerBadge, fmtDate } from "@/components/admin/partners/shared";

type Pending = "revoke" | "restore" | "approve" | "decline" | null;

export function PartnerDetail({ id }: { id: string }) {
  const hydrated = useHydrated();
  const partner = useCatalog((s) => s.partners.find((p) => p.id === id));
  const savePartner = useCatalog((s) => s.savePartner);
  const orders = useAdminOrders().filter((o) => o.partnerId === id);
  const [pending, setPending] = useState<Pending>(null);

  if (!hydrated) return <div className="min-h-[60vh]" />;

  const back = (
    <Link
      href="/admin/partners"
      className="inline-flex items-center gap-1.5 text-sm text-[#5c5668] hover:text-[#16121f]"
    >
      <ArrowLeft className="size-4" /> Delivery partners
    </Link>
  );

  if (!partner) {
    return (
      <AdminBody>
        {back}
        <div className="mt-10">
          <EmptyState
            title="We couldn't find that partner"
            body="They may have been removed."
            action={
              <Link
                href="/admin/partners"
                className="text-brand text-sm font-medium hover:underline"
              >
                Back to partners
              </Link>
            }
          />
        </div>
      </AdminBody>
    );
  }

  const live = orders.filter((o) => o.status === "packed" || o.status === "transit");
  const delivered = orders.filter((o) => o.status === "delivered");
  const onTime = delivered.filter((o) => (o.history.delivered ?? "") <= o.estimatedDelivery).length;

  const dialogs: Record<
    Exclude<Pending, null>,
    { title: string; body: string; label: string; tone?: "danger"; run: () => void }
  > = {
    revoke: {
      title: `Revoke access for ${partner.name}?`,
      body: "They'll be signed out and can't see or update deliveries until you turn access back on.",
      label: "Revoke access",
      tone: "danger",
      run: () => {
        savePartner({ ...partner, access: false });
        toast.success(`${partner.name} can no longer sign in`);
      },
    },
    restore: {
      title: `Restore access for ${partner.name}?`,
      body: "They can sign in and see the deliveries assigned to them again.",
      label: "Restore access",
      run: () => {
        savePartner({
          ...partner,
          access: true,
          status: partner.status === "suspended" ? "active" : partner.status,
        });
        toast.success(`${partner.name} can sign in again`);
      },
    },
    approve: {
      title: "Approve account closure?",
      body: `${partner.name} will lose access and can't be assigned new deliveries.${live.length ? ` Reassign their ${live.length} live ${live.length === 1 ? "delivery" : "deliveries"} first.` : ""}`,
      label: "Approve closure",
      tone: "danger",
      run: () => {
        savePartner({ ...partner, status: "suspended", access: false, closure: null });
        toast.success(`${partner.name}'s account is closed`);
      },
    },
    decline: {
      title: "Decline the closure request?",
      body: "Their account stays open. Let them know why you declined.",
      label: "Decline request",
      run: () => {
        savePartner({ ...partner, closure: null });
        toast.success("Closure request declined");
      },
    },
  };
  const dialog = pending ? dialogs[pending] : null;

  return (
    <>
      <div className="px-4 pt-6 md:px-8 md:pt-8">
        {back}
        <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
          <div className="flex min-w-0 items-center gap-4">
            <Avatar name={partner.name} className="size-14 text-base" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-[22px] leading-tight font-bold md:text-[22px]">
                  {partner.name}
                </h1>
                <PartnerBadge partner={partner} />
              </div>
              <p className="mt-1 text-sm text-[#5c5668]">
                Partner since {fmtDate(partner.joinedAt)}
              </p>
            </div>
          </div>
          {partner.access ? (
            <Button variant="secondary" onClick={() => setPending("revoke")}>
              <ShieldAlert className="size-4" /> Revoke access
            </Button>
          ) : (
            <Button onClick={() => setPending("restore")}>
              <ShieldCheck className="size-4" /> Restore access
            </Button>
          )}
        </div>
      </div>

      <AdminBody>
        {partner.closure && (
          <div className="mb-4 rounded-2xl border border-[#f5d48a] bg-[#fffaf0] p-5">
            <p className="font-medium">Account closure requested</p>
            <p className="mt-1 text-sm text-[#5c5668]">
              Requested {fmtDate(partner.closure.requestedAt)}
            </p>
            <blockquote className="mt-3 rounded-xl bg-white px-4 py-3 text-sm italic">
              “{partner.closure.reason}”
            </blockquote>
            {live.length > 0 && (
              <p className="mt-3 text-sm text-[#8a6100]">
                Reassign their {live.length} live {live.length === 1 ? "delivery" : "deliveries"}{" "}
                before approving.
              </p>
            )}
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <Button
                variant="danger"
                disabled={live.length > 0}
                onClick={() => setPending("approve")}
              >
                Approve closure
              </Button>
              <Button variant="secondary" onClick={() => setPending("decline")}>
                Decline
              </Button>
            </div>
          </div>
        )}

        <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_360px]">
          <div className="min-w-0 space-y-4">
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Completed", value: partner.completedOrders },
                { label: "Live now", value: live.length },
                {
                  label: "On time",
                  value: delivered.length
                    ? `${Math.round((onTime / delivered.length) * 100)}%`
                    : "—",
                },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl border border-[#ede9f3] bg-white p-4">
                  <p className="text-xs text-[#5c5668] sm:text-sm">{s.label}</p>
                  <p className="mt-2 text-xl font-semibold tabular-nums sm:text-2xl">{s.value}</p>
                </div>
              ))}
            </div>

            <Panel title={`Deliveries (${orders.length})`}>
              {orders.length === 0 ? (
                <p className="px-5 pt-3 pb-6 text-sm text-[#5c5668]">
                  No orders assigned to {partner.name} yet.
                </p>
              ) : (
                <ul className="mt-2 divide-y divide-[#f3f0f7]">
                  {orders.map((o) => (
                    <li key={o.orderNumber}>
                      <Link
                        href={`/admin/orders/${o.orderNumber}`}
                        className="flex items-center gap-3 px-5 py-3 hover:bg-[#fbfafd]"
                      >
                        <div className="min-w-0 flex-1">
                          <OrderId value={o.orderNumber} />
                          <p className="truncate text-xs text-[#5c5668]">
                            {o.customer.name} · {o.customer.city}, {o.customer.state} ·{" "}
                            {fmtDate(o.placedAt)}
                          </p>
                        </div>
                        <StatusPill status={o.status} className="hidden sm:inline-flex" />
                        <ChevronRight className="size-4 shrink-0 text-[#cdc7d9]" />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </Panel>
          </div>

          <div className="space-y-4">
            <Panel title="Contact">
              <div className="space-y-2.5 px-5 pt-3 pb-5 text-sm">
                <p className="flex items-center gap-2.5">
                  <UserRound className="size-4 text-[#9b95ab]" /> {partner.contactName}
                </p>
                <a
                  href={`mailto:${partner.email}`}
                  className="hover:text-brand flex items-center gap-2.5 break-all"
                >
                  <Mail className="size-4 shrink-0 text-[#9b95ab]" /> {partner.email}
                </a>
                <a
                  href={`tel:${partner.phone.replace(/\s/g, "")}`}
                  className="hover:text-brand flex items-center gap-2.5"
                >
                  <Phone className="size-4 text-[#9b95ab]" /> {partner.phone}
                </a>
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-[#9b95ab]" />{" "}
                  {partner.address || <span className="text-[#9b95ab]">Not added yet</span>}
                </p>
              </div>
            </Panel>

            <Panel title="Coverage & prices">
              <div className="px-5 pt-3 pb-5 text-sm">
                <div className="flex flex-wrap gap-1.5">
                  {partner.coverage.map((c) => (
                    <Badge key={c} tone="brand">
                      {c}
                    </Badge>
                  ))}
                </div>
                {partner.coverage.includes("Local") && (
                  <div className="mt-4">
                    <p className="text-xs text-[#9b95ab]">Local prices</p>
                    {partner.rates.local.length === 0 ? (
                      <p className="mt-1 text-[#5c5668]">Not set yet</p>
                    ) : (
                      <table className="mt-1.5 w-full">
                        <tbody>
                          {partner.rates.local.map((r) => (
                            <tr key={r.id} className="border-b border-[#f3f0f7] last:border-0">
                              <td className="py-2">
                                {r.state}
                                {r.area && <span className="text-[#9b95ab]"> · {r.area}</span>}
                              </td>
                              <td className="py-2 text-right font-medium tabular-nums">
                                {formatNaira(r.price)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </div>
                )}
                <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-[#f3f0f7] pt-4">
                  <div>
                    <dt className="text-xs text-[#9b95ab]">Nationwide</dt>
                    <dd className="mt-0.5 font-medium">
                      {partner.rates.nationwide ? (
                        formatNaira(partner.rates.nationwide)
                      ) : (
                        <span className="font-normal text-[#9b95ab]">Not offered</span>
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#9b95ab]">International</dt>
                    <dd className="mt-0.5 font-medium">
                      {partner.rates.international ? (
                        formatNaira(partner.rates.international)
                      ) : (
                        <span className="font-normal text-[#9b95ab]">Not offered</span>
                      )}
                    </dd>
                  </div>
                </dl>
              </div>
            </Panel>
          </div>
        </div>
      </AdminBody>

      <ConfirmDialog
        open={!!dialog}
        title={dialog?.title ?? ""}
        body={dialog?.body}
        confirmLabel={dialog?.label ?? ""}
        tone={dialog?.tone}
        onConfirm={() => dialog?.run()}
        onClose={() => setPending(null)}
      />
    </>
  );
}
