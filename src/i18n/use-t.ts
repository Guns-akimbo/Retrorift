"use client";

import { useCallback, useEffect } from "react";
import { usePreferences } from "@/store/preferences";
import { useHydrated } from "@/hooks/use-hydrated";
import { LOCALES, LOCALE_LABELS, type Locale } from "@/i18n/locales";
import { en, type MessageKey } from "@/i18n/messages/en";
import { fr } from "@/i18n/messages/fr";
import { es } from "@/i18n/messages/es";

const DICTIONARIES: Record<Locale, Record<MessageKey, string>> = { en, fr, es };

export type TFunction = (key: MessageKey, vars?: Record<string, string | number>) => string;

/** First visit: French or Spanish browsers start in that language, everyone else in English. */
function guessLocale(): Locale {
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
