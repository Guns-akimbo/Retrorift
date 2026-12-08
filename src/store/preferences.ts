import { create } from "zustand";
import { persist } from "zustand/middleware";
import { guessCurrency, type CurrencyCode } from "@/data/currency";
import type { Locale } from "@/i18n/locales";

// Shopper preferences kept in the browser: display currency and language.
type Preferences = {
  currency: CurrencyCode | null; // null until chosen or guessed
  locale: Locale | null;
  setCurrency: (code: CurrencyCode) => void;
  setLocale: (locale: Locale) => void;
};

export const usePreferences = create<Preferences>()(
  persist(
    (set) => ({
      currency: null,
      locale: null,
      setCurrency: (currency) => set({ currency }),
      setLocale: (locale) => set({ locale }),
    }),
    { name: "retrorift-preferences" },
  ),
);

/** The currency to show: the shopper's choice, else a guess from their time zone. */
export const resolveCurrency = (chosen: CurrencyCode | null) => chosen ?? guessCurrency();
