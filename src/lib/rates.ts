import { BASELINE_RATES, BASELINE_AS_OF, type RateTable } from "@/data/currency";

// Live display rates (naira per pound, euro and dollar), refreshed once a day on the server.
// Shoppers' browsers never call these services; they read /api/rates from our own site.
//
// Sources, both free with no key:
// - ExchangeRate-API open access (open.er-api.com). Its terms ask for an attribution link,
//   which is in the footer.
// - fawazahmed0/currency-api on jsDelivr, as a cross-check and backup.
//
// Safety checks before a rate is used:
// - it must be a positive number within 40% of the reference rates in data/currency.ts
//   (catches broken or tampered data; move the reference if the naira really shifts that far);
// - when both sources answer, they must agree within 3%, or neither is trusted.
// If no source passes, the previous day's cached answer keeps being served (see the route).

const CODES = ["GBP", "EUR", "USD"] as const;
const MAX_SPREAD = 0.03;
const MAX_DRIFT = 0.4;
const DAY = 60 * 60 * 24;

export type RatesResult = { rates: RateTable; asOf: string; source: string };

async function getJson(url: string) {
  const res = await fetch(url, { next: { revalidate: DAY }, signal: AbortSignal.timeout(5000) });
  if (!res.ok) throw new Error(`${url} answered ${res.status}`);
  return res.json();
}

/** Naira per unit from "units per naira", or null when the number is unusable. */
function perUnit(unitsPerNaira: unknown, code: (typeof CODES)[number]): number | null {
  if (typeof unitsPerNaira !== "number" || !Number.isFinite(unitsPerNaira) || unitsPerNaira <= 0)
    return null;
  const value = 1 / unitsPerNaira;
  const reference = BASELINE_RATES[code];
  return Math.abs(value - reference) / reference <= MAX_DRIFT ? value : null;
}

function table(read: (code: (typeof CODES)[number]) => unknown): RateTable | null {
  const out = {} as RateTable;
  for (const code of CODES) {
    const value = perUnit(read(code), code);
    if (value === null) return null;
    out[code] = Math.round(value * 100) / 100;
  }
  return out;
}

async function primary() {
  const data = await getJson("https://open.er-api.com/v6/latest/NGN");
  if (data?.result !== "success") throw new Error("open.er-api.com did not return rates");
  const rates = table((code) => data.rates?.[code]);
  if (!rates) throw new Error("open.er-api.com rates failed the checks");
  const asOf = new Date(data.time_last_update_utc).toISOString().slice(0, 10);
  return { rates, asOf };
}

async function backup() {
  const data = await getJson(
    "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/ngn.json",
  );
  const rates = table((code) => data?.ngn?.[code.toLowerCase()]);
  if (!rates) throw new Error("currency-api rates failed the checks");
  return { rates, asOf: String(data.date) };
}

const agree = (a: RateTable, b: RateTable) =>
  CODES.every((code) => Math.abs(a[code] - b[code]) / b[code] <= MAX_SPREAD);

/**
 * Today's rates, or throws when no source can be trusted (the caller keeps yesterday's).
 * While the site is being built there's no yesterday, so the reference rates are used instead.
 */
export async function loadRates(): Promise<RatesResult> {
  const [a, b] = await Promise.allSettled([primary(), backup()]);
  if (a.status === "fulfilled" && b.status === "fulfilled") {
    if (agree(a.value.rates, b.value.rates)) return { ...a.value, source: "exchangerate-api" };
    throw new Error("Rate sources disagree by more than 3%");
  }
  if (a.status === "fulfilled") return { ...a.value, source: "exchangerate-api" };
  if (b.status === "fulfilled") return { ...b.value, source: "currency-api" };
  throw new Error("No rate source available");
}

export async function loadRatesOrReference(): Promise<RatesResult> {
  try {
    return await loadRates();
  } catch (error) {
    if (process.env.NEXT_PHASE === "phase-production-build") {
      return { rates: BASELINE_RATES, asOf: BASELINE_AS_OF, source: "reference" };
    }
    throw error;
  }
}
