import { create } from "zustand";
import { persist } from "zustand/middleware";
import { BASELINE_AS_OF, BASELINE_RATES, type RateTable } from "@/data/currency";

// Display rates in the browser: the reference rates until /api/rates answers, then the day's
// live rates, remembered so repeat visits show them straight away.
type RatesState = {
  rates: RateTable;
  asOf: string; // ISO date the rates are from
  fetchedAt: number;
  set: (rates: RateTable, asOf: string) => void;
};

export const useRates = create<RatesState>()(
  persist(
    (set) => ({
      rates: BASELINE_RATES,
      asOf: BASELINE_AS_OF,
      fetchedAt: 0,
      set: (rates, asOf) => set({ rates, asOf, fetchedAt: Date.now() }),
    }),
    { name: "retrorift-rates" },
  ),
);

const REFRESH_AFTER = 6 * 60 * 60 * 1000;
let inFlight: Promise<void> | null = null;

const valid = (r: unknown): r is RateTable =>
  !!r &&
  typeof r === "object" &&
  (["GBP", "EUR", "USD"] as const).every((c) => {
    const v = (r as Record<string, unknown>)[c];
    return typeof v === "number" && Number.isFinite(v) && v > 0;
  });

/** Fetch today's rates once per page load when what we have is older than six hours. */
export function refreshRates() {
  if (inFlight || Date.now() - useRates.getState().fetchedAt < REFRESH_AFTER) return;
  inFlight = fetch("/api/rates")
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (data && valid(data.rates) && typeof data.asOf === "string") {
        useRates.getState().set(data.rates, data.asOf);
      }
    })
    .catch(() => {
      // Keep the rates we have; try again on the next page load
    })
    .finally(() => {
      inFlight = null;
    });
}
