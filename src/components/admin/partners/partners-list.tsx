"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, ArrowRight, ChevronRight, Plus, Truck } from "lucide-react";
import { toast } from "sonner";
import type { DeliveryType } from "@/data/admin";
import { useCatalog, type AdminPartner } from "@/store/admin-catalog";
import { useAdminOrders } from "@/hooks/use-admin-orders";
import { useHydrated } from "@/hooks/use-hydrated";
import { AdminBody, AdminHeader } from "@/components/admin/admin-header";
import { ConfirmDialog } from "@/components/admin/confirm-dialog";
import { Badge, Button, EmptyState, SearchInput, Select, Toggle } from "@/components/admin/ui";
import {
  Avatar,
  DELIVERY_TYPES,
  PartnerBadge,
  STATE_LABEL,
  partnerState,
  type PartnerState,
} from "@/components/admin/partners/shared";
import { InvitePartnerDialog } from "@/components/admin/partners/invite-partner-dialog";
import { cn } from "@/lib/utils";

const FILTERS: { id: PartnerState | "all"; label: string }[] = [
  { id: "all", label: "All statuses" },
  ...(Object.keys(STATE_LABEL) as PartnerState[]).map((id) => ({ id, label: STATE_LABEL[id] })),
];

export function PartnersList() {
  const hydrated = useHydrated();
  const router = useRouter();
  const partners = useCatalog((s) => s.partners);
  const settings = useCatalog((s) => s.settings);
  const savePartner = useCatalog((s) => s.savePartner);
  const saveSettings = useCatalog((s) => s.saveSettings);
  const orders = useAdminOrders();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<PartnerState | "all">("all");
  const [inviting, setInviting] = useState(false);
  const [revoking, setRevoking] = useState<AdminPartner | null>(null);
  const [changing, setChanging] = useState<DeliveryType | null>(null);
  const [choice, setChoice] = useState("");

  const live = (id: string) =>
    orders.filter((o) => o.partnerId === id && (o.status === "packed" || o.status === "transit"))
      .length;
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return partners.filter(
      (p) =>
        (filter === "all" || partnerState(p) === filter) &&
        (!q || [p.name, p.contactName, p.email].some((v) => v.toLowerCase().includes(q))),
    );
  }, [partners, query, filter]);

  if (!hydrated) return <div className="min-h-[60vh]" />;

  const closures = partners.filter((p) => p.closure);
  const usable = (type: DeliveryType) =>
    partners.filter((p) => partnerState(p) === "active" && p.coverage.includes(type));
  const nameOf = (id: string | null) => partners.find((p) => p.id === id)?.name;

  const setAccess = (p: AdminPartner, access: boolean) => {
    savePartner({ ...p, access, status: access && p.status === "suspended" ? "active" : p.status });
    toast.success(access ? `${p.name} can sign in again` : `${p.name} can no longer sign in`);
  };

  return (
    <>
      <AdminHeader
        title="Delivery partners"
        description={`${partners.length} partners · ${partners.filter((p) => partnerState(p) === "active").length} active`}
        actions={
          <Button onClick={() => setInviting(true)}>
            <Plus className="size-4" /> Invite partner
          </Button>
        }
      />
      <AdminBody>
        {closures.length > 0 && (
          <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-[#f5d48a] bg-[#fffaf0] p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-start gap-3 text-sm">
              <AlertTriangle className="mt-0.5 size-4 shrink-0 text-[#c58a00]" />
              <span>
                <span className="font-medium">{closures.map((p) => p.name).join(", ")}</span>{" "}
                {closures.length === 1 ? "has" : "have"} asked to close{" "}
                {closures.length === 1 ? "their account" : "their accounts"}.
              </span>
            </p>
            <Link
              href={`/admin/partners/${closures[0].id}`}
              className="flex h-9 shrink-0 items-center gap-1.5 self-start rounded-lg bg-[#16121f] px-3 text-sm text-white sm:self-auto"
            >
              Review request <ArrowRight className="size-4" />
            </Link>
          </div>
        )}

        <div className="grid gap-3 sm:grid-cols-3">
          {DELIVERY_TYPES.map((t) => {
            const name = nameOf(settings.defaultPartner[t.id]);
            return (
              <div key={t.id} className="rounded-2xl border border-[#ede9f3] bg-white p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs text-[#9b95ab]">Default for {t.label.toLowerCase()}</p>
                    <p className={cn("mt-1 truncate font-medium", !name && "text-[#c58a00]")}>
                      {name ?? "Not set"}
                    </p>
                  </div>
                  <span className="text-brand grid size-8 shrink-0 place-items-center rounded-lg bg-[#f6f2ff]">
                    <Truck className="size-4" />
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setChoice(settings.defaultPartner[t.id] ?? "");
                    setChanging(t.id);
                  }}
                  className="text-brand mt-3 text-sm font-medium hover:underline"
                >
                  {name ? "Change" : "Choose a partner"}
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <SearchInput
            value={query}
            onChange={setQuery}
            placeholder="Search by company, contact or email"
            className="flex-1"
          />
          <div className="sm:w-52">
            <Select
              aria-label="Filter by status"
              value={filter}
              onChange={(e) => setFilter(e.target.value as PartnerState | "all")}
              className="rounded-xl border-[#e7e2ef] text-sm"
            >
              {FILTERS.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <div className="mt-4">
          {results.length === 0 ? (
            <EmptyState
              title={partners.length ? "No partners match" : "No delivery partners yet"}
              body={
                partners.length
                  ? "Try another search or status."
                  : "Invite your first partner to start assigning deliveries."
              }
              action={
                !partners.length && (
                  <Button onClick={() => setInviting(true)}>Invite partner</Button>
                )
              }
            />
          ) : (
            <div className="overflow-hidden rounded-2xl border border-[#ede9f3] bg-white">
              <table className="hidden w-full text-left text-sm lg:table">
                <thead className="bg-[#fbfafd] text-xs text-[#9b95ab]">
                  <tr>
                    <th className="px-5 py-3 font-medium">Partner</th>
                    <th className="px-3 py-3 font-medium">Coverage</th>
                    <th className="px-3 py-3 font-medium">Completed</th>
                    <th className="px-3 py-3 font-medium">Live</th>
                    <th className="px-3 py-3 font-medium">Status</th>
                    <th className="px-3 py-3 font-medium">Access</th>
                    <th className="w-10" />
                  </tr>
                </thead>
                <tbody>
                  {results.map((p) => (
                    <tr
                      key={p.id}
                      onClick={() => router.push(`/admin/partners/${p.id}`)}
                      className="group cursor-pointer border-t border-[#f3f0f7] hover:bg-[#fbfafd]"
                    >
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <Avatar name={p.name} />
                          <div className="min-w-0">
                            <Link
                              href={`/admin/partners/${p.id}`}
                              onClick={(e) => e.stopPropagation()}
                              className="group-hover:text-brand font-medium"
                            >
                              {p.name}
                            </Link>
                            <p className="truncate text-xs text-[#9b95ab]">
                              {p.contactName} · {p.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3.5">
                        <div className="flex flex-wrap gap-1">
                          {p.coverage.map((c) => (
                            <Badge key={c}>{c}</Badge>
                          ))}
                        </div>
                      </td>
                      <td className="px-3 py-3.5 tabular-nums">{p.completedOrders}</td>
                      <td className="px-3 py-3.5 tabular-nums">{live(p.id)}</td>
                      <td className="px-3 py-3.5">
                        <PartnerBadge partner={p} />
                      </td>
                      <td className="px-3 py-3.5" onClick={(e) => e.stopPropagation()}>
                        <Toggle
                          checked={p.access}
                          onChange={(v) => (v ? setAccess(p, true) : setRevoking(p))}
                          label={`Sign-in access for ${p.name}`}
                        />
                      </td>
                      <td className="pr-4">
                        <ChevronRight className="size-4 text-[#cdc7d9] group-hover:text-[#16121f]" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <ul className="divide-y divide-[#f3f0f7] lg:hidden">
                {results.map((p) => (
                  <li key={p.id} className="flex items-center gap-3 px-4 py-3.5">
                    <Link
                      href={`/admin/partners/${p.id}`}
                      className="flex min-w-0 flex-1 items-center gap-3"
                    >
                      <Avatar name={p.name} />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">{p.name}</p>
                        <p className="truncate text-xs text-[#5c5668]">
                          {p.coverage.join(" · ")} · {live(p.id)} live
                        </p>
                        <div className="mt-1.5">
                          <PartnerBadge partner={p} />
                        </div>
                      </div>
                    </Link>
                    <Toggle
                      checked={p.access}
                      onChange={(v) => (v ? setAccess(p, true) : setRevoking(p))}
                      label={`Sign-in access for ${p.name}`}
                    />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </AdminBody>

      <InvitePartnerDialog open={inviting} onClose={() => setInviting(false)} />
      <ConfirmDialog
        open={!!revoking}
        title={`Revoke access for ${revoking?.name ?? ""}?`}
        body="They'll be signed out and can't see or update deliveries until you turn access back on. Orders already assigned to them stay assigned."
        confirmLabel="Revoke access"
        tone="danger"
        onConfirm={() => revoking && setAccess(revoking, false)}
        onClose={() => setRevoking(null)}
      />
      <ConfirmDialog
        open={!!changing}
        title={`Default ${changing?.toLowerCase() ?? ""} partner`}
        body="New orders of this type are suggested to this partner. You can still pick another on each order."
        confirmLabel="Save"
        onConfirm={() => {
          if (!changing) return;
          saveSettings({
            defaultPartner: { ...settings.defaultPartner, [changing]: choice || null },
          });
          toast.success(
            choice ? `${nameOf(choice)} is now the default` : "Default partner cleared",
          );
        }}
        onClose={() => setChanging(null)}
      >
        {changing && (
          <div className="mt-4">
            <Select aria-label="Partner" value={choice} onChange={(e) => setChoice(e.target.value)}>
              <option value="">No default</option>
              {usable(changing).map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </Select>
            {usable(changing).length === 0 && (
              <p className="mt-2 text-xs text-[#c58a00]">No active partner covers this yet.</p>
            )}
          </div>
        )}
      </ConfirmDialog>
    </>
  );
}
