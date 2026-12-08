"use client";

import { useRef, useState } from "react";
import { FileUp, Plus, X } from "lucide-react";
import type { DeliveryType } from "@/data/admin";
import type { AdminPartner, RateRow } from "@/store/admin-catalog";
import { Button, Select, TextInput, Toggle, inputClass } from "@/components/admin/ui";
import { NIGERIAN_STATES } from "@/components/admin/partners/shared";
import { cn } from "@/lib/utils";

export type Rates = AdminPartner["rates"];
export type RatesValue = { rates: Rates; coverage: DeliveryType[] };

let rowSeq = 0;
export const newRow = (state = "", area = "", price = 0): RateRow => ({
  id: `row-${Date.now().toString(36)}-${rowSeq++}`,
  state,
  area,
  price,
});

/** Problems that stop the rates from being saved, or null. */
export function ratesError({ rates, coverage }: RatesValue): string | null {
  if (coverage.length === 0) return "Turn on at least one kind of delivery.";
  if (coverage.includes("Local")) {
    if (rates.local.length === 0) return "Add at least one local price.";
    if (rates.local.some((r) => !r.state)) return "Choose a state for every local price.";
    if (rates.local.some((r) => !(r.price > 0))) return "Every local price must be more than ₦0.";
  }
  if (coverage.includes("Nationwide") && !((rates.nationwide ?? 0) > 0))
    return "Enter your nationwide price.";
  if (coverage.includes("International") && !((rates.international ?? 0) > 0))
    return "Enter your international price.";
  return null;
}

/** Parses "state,area,price" lines; a header row and unknown states are skipped. */
function parseCsv(text: string) {
  const rows: RateRow[] = [];
  let skipped = 0;
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    const [state = "", area = "", price = ""] = line
      .split(",")
      .map((c) => c.trim().replace(/^"|"$/g, ""));
    const match = NIGERIAN_STATES.find((s) => s.toLowerCase() === state.toLowerCase());
    const amount = Number(price.replace(/[^\d.]/g, ""));
    if (!match || !(amount > 0)) {
      if (!/^state$/i.test(state)) skipped++;
      continue;
    }
    rows.push(newRow(match, area, Math.round(amount)));
  }
  return { rows, skipped };
}

const priceValue = (n: number | null) => (n ? String(n) : "");
const toPrice = (v: string) => {
  const n = Number(v.replace(/[^\d]/g, ""));
  return Number.isFinite(n) ? n : 0;
};

/** Coverage and prices a partner charges, shared by onboarding and partner settings. */
export function RateEditor({
  value,
  onChange,
}: {
  value: RatesValue;
  onChange: (v: RatesValue) => void;
}) {
  const { rates, coverage } = value;
  const fileRef = useRef<HTMLInputElement>(null);
  const [imported, setImported] = useState<string | null>(null);

  const setRates = (patch: Partial<Rates>) => onChange({ coverage, rates: { ...rates, ...patch } });
  const toggle = (type: DeliveryType, on: boolean) => {
    const next = on ? [...coverage, type] : coverage.filter((t) => t !== type);
    const patch: Partial<Rates> = {};
    if (on && type === "Local" && rates.local.length === 0) patch.local = [newRow("Lagos")];
    onChange({ coverage: next, rates: { ...rates, ...patch } });
  };
  const updateRow = (id: string, patch: Partial<RateRow>) =>
    setRates({ local: rates.local.map((r) => (r.id === id ? { ...r, ...patch } : r)) });

  const onCsv = async (file?: File) => {
    if (!file) return;
    const { rows, skipped } = parseCsv(await file.text());
    const local = [...rates.local.filter((r) => r.state || r.price), ...rows];
    onChange({
      coverage: rows.length && !coverage.includes("Local") ? [...coverage, "Local"] : coverage,
      rates: { ...rates, local },
    });
    setImported(
      `Imported ${rows.length} ${rows.length === 1 ? "price" : "prices"}${skipped ? `, skipped ${skipped} ${skipped === 1 ? "line" : "lines"} we couldn't read` : ""}.`,
    );
    if (fileRef.current) fileRef.current.value = "";
  };

  const section = (type: DeliveryType, title: string, hint: string, body: React.ReactNode) => {
    const on = coverage.includes(type);
    return (
      <div
        className={cn(
          "rounded-2xl border p-4 transition-colors",
          on ? "border-[#d9cefc] bg-[#fcfbff]" : "border-[#ede9f3] bg-white",
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium">{title}</p>
            <p className="mt-0.5 text-xs text-[#5c5668]">{hint}</p>
          </div>
          <Toggle
            checked={on}
            onChange={(v) => toggle(type, v)}
            label={`Offer ${title.toLowerCase()}`}
          />
        </div>
        {on && <div className="mt-4">{body}</div>}
      </div>
    );
  };

  return (
    <div className="space-y-3">
      {section(
        "Local",
        "Local delivery",
        "Within a state. Set a price per state, and per area if it differs.",
        <div>
          <div className="hidden grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,0.8fr)_40px] gap-2 px-0.5 pb-1.5 text-xs text-[#9b95ab] sm:grid">
            <span>State</span>
            <span>Area (optional)</span>
            <span>Price</span>
            <span />
          </div>
          <ul className="space-y-3 sm:space-y-2">
            {rates.local.map((row, i) => (
              <li
                key={row.id}
                className="grid grid-cols-[minmax(0,1fr)_40px] gap-2 rounded-xl border border-[#ede9f3] bg-white p-2 sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,0.8fr)_40px] sm:border-0 sm:bg-transparent sm:p-0"
              >
                <Select
                  aria-label={`State for price ${i + 1}`}
                  value={row.state}
                  onChange={(e) => updateRow(row.id, { state: e.target.value })}
                  className="col-start-1"
                >
                  <option value="">Select state</option>
                  {NIGERIAN_STATES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </Select>
                <button
                  type="button"
                  onClick={() => setRates({ local: rates.local.filter((r) => r.id !== row.id) })}
                  aria-label={`Remove price ${i + 1}`}
                  className="col-start-2 row-start-1 grid size-11 place-items-center rounded-xl text-[#9b95ab] hover:bg-[#fdecec] hover:text-red-600 sm:col-start-4"
                >
                  <X className="size-4" />
                </button>
                <input
                  aria-label={`Area for price ${i + 1}`}
                  value={row.area}
                  onChange={(e) => updateRow(row.id, { area: e.target.value })}
                  placeholder="e.g. Island"
                  className={cn(
                    inputClass,
                    "col-span-2 sm:col-span-1 sm:col-start-2 sm:row-start-1",
                  )}
                />
                <div className="col-span-2 sm:col-span-1 sm:col-start-3 sm:row-start-1">
                  <TextInput
                    aria-label={`Price for price ${i + 1}`}
                    prefix="₦"
                    inputMode="numeric"
                    value={priceValue(row.price)}
                    onChange={(e) => updateRow(row.id, { price: toPrice(e.target.value) })}
                    placeholder="0"
                  />
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => setRates({ local: [...rates.local, newRow()] })}
            >
              <Plus className="size-4" /> Add price
            </Button>
            <label className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-xl px-3 text-sm font-medium text-[#5c5668] hover:bg-[#f3f0f7] hover:text-[#16121f]">
              <FileUp className="size-4" /> Upload CSV
              <input
                ref={fileRef}
                type="file"
                accept=".csv,text/csv"
                className="sr-only"
                onChange={(e) => onCsv(e.target.files?.[0])}
              />
            </label>
          </div>
          <p className="mt-2 text-xs text-[#9b95ab]">
            CSV columns: state, area, price — e.g. <code>Lagos,Lekki,3500</code>
          </p>
          {imported && (
            <p role="status" className="mt-2 text-xs font-medium text-[#1f7a3a]">
              {imported}
            </p>
          )}
        </div>,
      )}
      {(["Nationwide", "International"] as const).map((type) =>
        section(
          type,
          `${type} delivery`,
          type === "Nationwide"
            ? "Anywhere in Nigeria outside your local states, one flat price."
            : "Outside Nigeria, one flat price.",
          <div className="max-w-[220px]">
            <TextInput
              aria-label={`${type} price`}
              prefix="₦"
              inputMode="numeric"
              value={priceValue(type === "Nationwide" ? rates.nationwide : rates.international)}
              onChange={(e) =>
                setRates(
                  type === "Nationwide"
                    ? { nationwide: toPrice(e.target.value) }
                    : { international: toPrice(e.target.value) },
                )
              }
              placeholder="0"
            />
          </div>,
        ),
      )}
    </div>
  );
}
