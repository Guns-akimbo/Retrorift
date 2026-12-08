import type { Locale } from "@/i18n/locales";

const MONTHS = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
];

/**
 * Rewrites an English date from site.ts ("6 December 2026" or "November 14, 2026") in the
 * shopper's language, so the date itself still lives in one place. Unknown shapes pass through.
 */
export function localDate(english: string, locale: Locale): string {
  const match = english.match(/^(?:(\d{1,2}) ([A-Za-z]+)|([A-Za-z]+) (\d{1,2}),) (\d{4})$/);
  if (!match || locale === "en") return english;
  const day = Number(match[1] ?? match[4]);
  const month = MONTHS.indexOf((match[2] ?? match[3]).toLowerCase());
  if (month < 0) return english;
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(Number(match[5]), month, day)));
}
