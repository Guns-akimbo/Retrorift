"use client";

import { useCallback, useEffect } from "react";
import { usePreferences } from "@/store/preferences";
import { detectedCountry } from "@/lib/location";
import { useHydrated } from "@/hooks/use-hydrated";
import { LOCALES, LOCALE_LABELS, type Locale } from "@/i18n/locales";
import { en, type MessageKey } from "@/i18n/messages/en";
import { fr } from "@/i18n/messages/fr";
import { es } from "@/i18n/messages/es";

const DICTIONARIES: Record<Locale, Record<MessageKey, string>> = { en, fr, es };

export type TFunction = (key: MessageKey, vars?: Record<string, string | number>) => string;

// Countries where French or Spanish is the main language. Mixed countries (Belgium, Switzerland,
// Canada, Cameroon…) are left to the browser's language setting.
const FRENCH = new Set([
  "FR",
  "MC",
  "SN",
  "CI",
  "ML",
  "BF",
  "NE",
  "TG",
  "BJ",
  "GA",
  "CG",
  "CD",
  "GN",
  "MG",
  "HT",
  "CF",
  "TD",
  "DJ",
  "KM",
  "PF",
  "NC",
  "RE",
  "GP",
  "MQ",
  "GF",
  "YT",
  "PM",
  "WF",
  "BL",
  "MF",
]);
const SPANISH = new Set([
  "ES",
  "MX",
  "AR",
  "CO",
  "CL",
  "PE",
  "VE",
  "EC",
  "GT",
  "CU",
  "BO",
  "DO",
  "HN",
  "PY",
  "SV",
  "NI",
  "CR",
  "PA",
  "UY",
  "GQ",
  "PR",
]);

/**
 * First visit: French in French-speaking countries, Spanish in Spanish-speaking ones (country
 * from the host, see lib/location.ts). Elsewhere, French or Spanish browsers get that language;
 * everyone else gets English. The shopper's own choice always wins.
 */
function guessLocale(): Locale {
  const country = detectedCountry();
  if (country && FRENCH.has(country)) return "fr";
  if (country && SPANISH.has(country)) return "es";
  if (typeof navigator === "undefined") return "en";
  const lang = (navigator.language || "en").slice(0, 2).toLowerCase();
  return (LOCALES as readonly string[]).includes(lang) ? (lang as Locale) : "en";
}

export const translate = (
  locale: Locale,
  key: MessageKey,
  vars?: Record<string, string | number>,
) => {
  const text = DICTIONARIES[locale][key] ?? en[key] ?? key;
  return vars ? text.replace(/\{(\w+)\}/g, (_, name) => String(vars[name] ?? `{${name}}`)) : text;
};

/**
 * The shopper's language and a translator for UI text. English until the page has loaded in
 * the browser, so server and client HTML match.
 */
export function useT() {
  const hydrated = useHydrated();
  const chosen = usePreferences((s) => s.locale);
  const locale: Locale = hydrated ? (chosen ?? guessLocale()) : "en";

  useEffect(() => {
    if (hydrated) document.documentElement.lang = LOCALE_LABELS[locale].htmlLang;
  }, [hydrated, locale]);

  const t: TFunction = useCallback((key, vars) => translate(locale, key, vars), [locale]);
  return { t, locale };
}

/** Translate outside React (toasts, event handlers) using the shopper's current language. */
export const tNow: TFunction = (key, vars) =>
  translate(usePreferences.getState().locale ?? guessLocale(), key, vars);
