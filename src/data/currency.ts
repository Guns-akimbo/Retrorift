import { detectedCountry } from "@/lib/location";

// Display currencies. Prices are set and charged in naira; other currencies are shown for
// reference. CONFIRM: these rates are fixed placeholders (naira per unit, Dec 2026). Before
// launch, load live rates daily from a provider (e.g. the payment processor or an FX API).
export const CURRENCIES = {
  NGN: { label: "Nigerian naira", symbol: "₦", locale: "en-NG", perUnit: 1, decimals: 0 },
  GBP: { label: "British pound", symbol: "£", locale: "en-GB", perUnit: 2050, decimals: 2 },
  EUR: { label: "Euro", symbol: "€", locale: "de-DE", perUnit: 1750, decimals: 2 },
  USD: { label: "US dollar", symbol: "$", locale: "en-US", perUnit: 1520, decimals: 2 },
} as const;

export type CurrencyCode = keyof typeof CURRENCIES;
export const CURRENCY_CODES = Object.keys(CURRENCIES) as CurrencyCode[];
export const RATES_AS_OF = "8 Dec 2026";

export function formatMoney(naira: number, code: CurrencyCode = "NGN") {
  const c = CURRENCIES[code];
  const value = naira / c.perUnit;
  if (code === "NGN") return `₦${Math.round(value).toLocaleString("en-NG")}`;
  return new Intl.NumberFormat(c.locale, {
    style: "currency",
    currency: code,
    minimumFractionDigits: c.decimals,
    maximumFractionDigits: c.decimals,
  }).format(value);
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

/** Display currency for a country code, or null when we don't show that country's currency. */
export function currencyForCountry(code: string | null): CurrencyCode | null {
  if (!code) return null;
  if (code === "NG") return "NGN";
  if (["GB", "IM", "JE", "GG"].includes(code)) return "GBP";
  if (EURO_COUNTRIES.has(code)) return "EUR";
  if (["US", "PR", "GU", "VI", "EC", "SV", "PA"].includes(code)) return "USD";
  return null;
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
