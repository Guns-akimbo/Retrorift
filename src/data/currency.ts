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

/** A sensible first guess from the visitor's time zone; they can change it any time. */
export function guessCurrency(): CurrencyCode {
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
