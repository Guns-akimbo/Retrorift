"use client";

import type { DeliveryType } from "@/data/admin";
import type { AdminPartner } from "@/store/admin-catalog";
import { Badge } from "@/components/admin/ui";

export const NIGERIAN_STATES = [
  "Abia",
  "Adamawa",
  "Akwa Ibom",
  "Anambra",
  "Bauchi",
  "Bayelsa",
  "Benue",
  "Borno",
  "Cross River",
  "Delta",
  "Ebonyi",
  "Edo",
  "Ekiti",
  "Enugu",
  "FCT (Abuja)",
  "Gombe",
  "Imo",
  "Jigawa",
  "Kaduna",
  "Kano",
  "Katsina",
  "Kebbi",
  "Kogi",
  "Kwara",
  "Lagos",
  "Nasarawa",
  "Niger",
  "Ogun",
  "Ondo",
  "Osun",
  "Oyo",
  "Plateau",
  "Rivers",
  "Sokoto",
  "Taraba",
  "Yobe",
  "Zamfara",
];

export const DELIVERY_TYPES: { id: DeliveryType; label: string; hint: string }[] = [
  { id: "Local", label: "Local", hint: "Within a state, priced by state and area" },
  { id: "Nationwide", label: "Nationwide", hint: "Across Nigeria, one flat price" },
  { id: "International", label: "International", hint: "Outside Nigeria, one flat price" },
];

export type PartnerState = "active" | "invited" | "revoked" | "closure";

/** One status per partner for badges and filters; a closure request wins over everything. */
export function partnerState(p: AdminPartner): PartnerState {
  if (p.closure) return "closure";
  if (!p.access || p.status === "suspended") return "revoked";
  if (p.status === "invited") return "invited";
  return "active";
}

export const STATE_LABEL: Record<PartnerState, string> = {
  active: "Active",
  invited: "Invited",
  revoked: "Access revoked",
  closure: "Closure requested",
};

export function PartnerBadge({ partner }: { partner: AdminPartner }) {
  const state = partnerState(partner);
  const tone = {
    active: "success",
    invited: "brand",
    revoked: "danger",
    closure: "warning",
  } as const;
  return <Badge tone={tone[state]}>{STATE_LABEL[state]}</Badge>;
}

export const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export function Avatar({ name, className = "" }: { name: string; className?: string }) {
  return (
    <span
      className={`grid size-10 shrink-0 place-items-center rounded-xl bg-[#f1ebff] text-sm font-semibold text-[#3f2b85] ${className}`}
    >
      {initialsOf(name)}
    </span>
  );
}
