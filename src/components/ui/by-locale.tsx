"use client";

import type { ReactNode } from "react";
import { useT } from "@/i18n/use-t";

/**
 * Shows the version of a block written for the shopper's language. Server pages pass all three
 * versions; search engines and the first paint get English, then the page swaps after loading.
 * A missing French or Spanish version falls back to English.
 */
export function ByLocale({ en, fr, es }: { en: ReactNode; fr?: ReactNode; es?: ReactNode }) {
  const { locale } = useT();
  if (locale === "fr" && fr !== undefined) return <>{fr}</>;
  if (locale === "es" && es !== undefined) return <>{es}</>;
  return <>{en}</>;
}
