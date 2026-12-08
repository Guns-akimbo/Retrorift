import { detectedCountry } from "@/lib/location";

// Display currencies. Prices are set and charged in naira; other currencies are shown as a
// guide. Live rates come from /api/rates (see lib/rates.ts), refreshed daily. The reference rates
// below are used until those load, and as the yardstick the live rates are checked against.
export const CURRENCIES = {
  NGN: { label: "Nigerian naira", symbol: "₦", locale: "en-NG", decimals: 0 },
  GBP: { label: "British pound", symbol: "£", locale: "en-GB", decimals: 2 },
  EUR: { label: "Euro", symbol: "€", locale: "de-DE", decimals: 2 },
  USD: { label: "US dollar", symbol: "$", locale: "en-US", decimals: 2 },
} as const;

export type CurrencyCode = keyof typeof CURRENCIES;
export const CURRENCY_CODES = Object.keys(CURRENCIES) as CurrencyCode[];

/** Naira per pound, euro and dollar */
export type RateTable = Record<Exclude<CurrencyCode, "NGN">, number>;

// Mid-market rates from ExchangeRate-API on 8 Dec 2026
export const BASELINE_RATES: RateTable = { GBP: 1767, EUR: 1477, USD: 1368 };
export const BASELINE_AS_OF = "2026-12-08";

export function formatMoney(naira: number, code: CurrencyCode = "NGN", rates = BASELINE_RATES) {
  if (code === "NGN") return `₦${Math.round(naira).toLocaleString("en-NG")}`;
  const c = CURRENCIES[code];
  return new Intl.NumberFormat(c.locale, {
    style: "currency",
    currency: code,
    minimumFractionDigits: c.decimals,
    maximumFractionDigits: c.decimals,
  }).format(naira / rates[code]);
}

const EURO_ZONE =
  /^Europe\/(Paris|Berlin|Madrid|Rome|Amsterdam|Brussels|Vienna|Dublin|Lisbon|Helsinki|Athens|Luxembourg|Bratislava|Ljubljana|Tallinn|Riga|Vilnius|Valletta|Nicosia|Zagreb|Monaco|Andorra)$/;

// Euro countries by two-letter code
const EURO_COUNTRIES = new Set([
  "AT",
  "BE",
  "HR",
  "CY",
  "EE",
  "FI",
  "FR",
  "DE",
  "GR",
  "IE",
  "IT",
  "LV",
  "LT",
  "LU",
  "MT",
  "NL",
  "PT",
  "SK",
  "SI",
  "ES",
  "MC",
  "AD",
  "SM",
  "VA",
  "ME",
  "XK",
]);

/** Display currency for a visitor's country code (null when the country is unknown). */
export function currencyForCountry(code: string | null): CurrencyCode | null {
  if (!code) return null;
  if (code === "NG") return "NGN";
  if (["GB", "IM", "JE", "GG"].includes(code)) return "GBP";
  if (EURO_COUNTRIES.has(code)) return "EUR";
  // Anywhere else abroad: US dollars are the most familiar reference
  return "USD";
}

/**
 * First-visit currency: from the country the host detects (see lib/location.ts), else the time
 * zone, else naira. The shopper can change it any time.
 */
export function guessCurrency(): CurrencyCode {
  const fromCountry = currencyForCountry(detectedCountry());
  if (fromCountry) return fromCountry;
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
    if (zone === "Africa/Lagos") return "NGN";
    if (zone === "Europe/London" || zone === "Europe/Belfast") return "GBP";
    if (EURO_ZONE.test(zone)) return "EUR";
    if (zone.startsWith("America/")) return "USD";
    if (zone.startsWith("Africa/")) return "NGN";
  } catch {
    // fall through
  }
  return "NGN";
}
