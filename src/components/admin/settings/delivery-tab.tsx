"use client";

import Link from "next/link";
import { Info } from "lucide-react";
import { formatNaira } from "@/data/catalog";
import type { DeliveryType } from "@/data/admin";
import { useCatalog } from "@/store/admin-catalog";
import { Field, SaveBar, Select, TextInput, Toggle } from "@/components/admin/ui";
import { Section } from "@/components/admin/settings/section";
import { useTabForm } from "@/components/admin/settings/use-tab-form";
import type { TabProps } from "@/components/admin/settings/settings-page";

const ZONES: { key: "lagos" | "nigeria" | "international"; label: string; hint: string }[] = [
  { key: "lagos", label: "Lagos", hint: "Same-day or next-day" },
  { key: "nigeria", label: "Rest of Nigeria", hint: "3–5 working days" },
  { key: "international", label: "International", hint: "Outside Nigeria" },
];
const TYPES: DeliveryType[] = ["Local", "Nationwide", "International"];

const toNumber = (v: string) => Number(v.replace(/[^\d]/g, "")) || 0;

export function DeliveryTab({ onDirtyChange }: TabProps) {
  const settings = useCatalog((s) => s.settings);
  const partners = useCatalog((s) => s.partners);
  const saveSettings = useCatalog((s) => s.saveSettings);
  const form = useTabForm(
    {
      fees: settings.fees,
      freeShippingOver: settings.freeShippingOver,
      defaultPartner: settings.defaultPartner,
    },
    onDirtyChange,
    saveSettings,
  );
  const { draft, set } = form;
  const usable = partners.filter((p) => p.status === "active" && p.access);
  const example = 45000;
  const exampleFee =
    draft.freeShippingOver !== null && example >= draft.freeShippingOver ? 0 : draft.fees.lagos;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        form.save("Delivery settings saved");
      }}
      noValidate
      className="space-y-4"
    >
      <Section
        title="Delivery fees"
        description="What customers pay for delivery, by where the order is going."
      >
        <div className="grid gap-4 sm:grid-cols-3">
          {ZONES.map((z) => (
            <Field key={z.key} label={z.label} htmlFor={`fee-${z.key}`} hint={z.hint}>
              <TextInput
                id={`fee-${z.key}`}
                prefix="₦"
                inputMode="numeric"
                value={draft.fees[z.key].toLocaleString("en-NG")}
                onChange={(e) =>
                  set({ fees: { ...draft.fees, [z.key]: toNumber(e.target.value) } })
                }
              />
            </Field>
          ))}
        </div>
        <div className="rounded-xl border border-[#ececef] p-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium">Free delivery over a set amount</p>
              <p className="mt-0.5 text-xs text-[#56565f]">
                Orders above the threshold ship free within Nigeria.
              </p>
            </div>
            <Toggle
              label="Free delivery over a set amount"
              checked={draft.freeShippingOver !== null}
              onChange={(on) => set({ freeShippingOver: on ? 100000 : null })}
            />
          </div>
          {draft.freeShippingOver !== null && (
            <Field label="Threshold" htmlFor="fee-free" className="mt-4 max-w-[240px]">
              <TextInput
                id="fee-free"
                prefix="₦"
                inputMode="numeric"
                value={draft.freeShippingOver.toLocaleString("en-NG")}
                onChange={(e) => set({ freeShippingOver: toNumber(e.target.value) })}
              />
            </Field>
          )}
        </div>
        <p className="flex items-start gap-2 rounded-xl bg-[#f6f2ff] p-3 text-sm text-[#3a3a40]">
          <Info className="text-brand mt-0.5 size-4 shrink-0" />
          <span>
            At checkout the fee appears once the customer picks their state. Example: a{" "}
            {formatNaira(example)} order to Lagos pays{" "}
            {exampleFee === 0 ? "no delivery fee" : `${formatNaira(exampleFee)} delivery`}.
          </span>
        </p>
      </Section>

      <Section
        title="Default delivery partner"
        description="New paid orders are offered to this partner first. You can still change it on any order."
      >
        {usable.length === 0 ? (
          <p className="text-sm text-[#56565f]">
            No active partners yet.{" "}
            <Link href="/admin/partners" className="text-brand font-medium hover:underline">
              Invite one
            </Link>
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-3">
            {TYPES.map((t) => {
              const options = usable.filter((p) => p.coverage.includes(t));
              return (
                <Field
                  key={t}
                  label={t}
                  htmlFor={`dp-${t}`}
                  hint={options.length ? undefined : "No partner covers this yet"}
                >
                  <Select
                    id={`dp-${t}`}
                    value={draft.defaultPartner[t] ?? ""}
                    onChange={(e) =>
                      set({
                        defaultPartner: { ...draft.defaultPartner, [t]: e.target.value || null },
                      })
                    }
                    disabled={!options.length}
                  >
                    <option value="">Assign by hand</option>
                    {options.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </Select>
                </Field>
              );
            })}
          </div>
        )}
      </Section>
      {form.dirty && <SaveBar dirty saving={form.saving} onCancel={form.reset} />}
    </form>
  );
}
