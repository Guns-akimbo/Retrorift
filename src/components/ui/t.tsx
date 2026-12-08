"use client";

import { useT } from "@/i18n/use-t";
import type { MessageKey } from "@/i18n/messages/en";

/** Translated text for use inside server components. */
export function T({ k, vars }: { k: MessageKey; vars?: Record<string, string | number> }) {
  const { t } = useT();
  return <>{t(k, vars)}</>;
}
