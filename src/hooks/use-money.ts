"use client";

import { useCallback } from "react";
import { formatMoney, type CurrencyCode } from "@/data/currency";
import { resolveCurrency, usePreferences } from "@/store/preferences";
import { useHydrated } from "@/hooks/use-hydrated";

/**
 * The shopper's display currency and a formatter for naira amounts. Shows naira until the page
 * has loaded in the browser, so server and client HTML match.
 */
export function useMoney() {
  const hydrated = useHydrated();
  const chosen = usePreferences((s) => s.currency);
  const code: CurrencyCode = hydrated ? resolveCurrency(chosen) : "NGN";
  const format = useCallback((naira: number) => formatMoney(naira, code), [code]);
  return { code, format, isNaira: code === "NGN" };
}
