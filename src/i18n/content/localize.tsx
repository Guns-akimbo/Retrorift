import type { ReactNode } from "react";
import { ByLocale } from "@/components/ui/by-locale";
import type { Locale } from "@/i18n/locales";

/**
 * Turns a set of page copy written in all three languages into a lookup that renders the
 * shopper's version. Server pages call `const tr = localize(COPY)` then `{tr("title")}`.
 */
export function localize<C extends Record<string, ReactNode>>(copy: Record<Locale, C>) {
  return function tr(key: keyof C) {
    return <ByLocale en={copy.en[key]} fr={copy.fr[key]} es={copy.es[key]} />;
  };
}
