"use client";

import { useCallback, useEffect } from "react";
import { formatMoney, type CurrencyCode } from "@/data/currency";
import { resolveCurrency, usePreferences } from "@/store/preferences";
import { refreshRates, useRates } from "@/store/rates";
import { useHydrated } from "@/hooks/use-hydrated";

/**
 * The shopper's display currency and a formatter for naira amounts. Shows naira until the page
 * has loaded in the browser, so server and client HTML match.
 */
export function useMoney() {
  const hydrated = useHydrated();
  const chosen = usePreferences((s) => s.currency);
  const rates = useRates((s) => s.rates);
  const code: CurrencyCode = hydrated ? resolveCurrency(chosen) : "NGN";

  // Live rates only matter when showing something other than naira
  useEffect(() => {
    if (code !== "NGN") refreshRates();
  }, [code]);

  const format = useCallback((naira: number) => formatMoney(naira, code, rates), [code, rates]);
  return { code, format, isNaira: code === "NGN" };
}
