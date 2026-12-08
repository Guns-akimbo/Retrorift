"use client";

import { Languages } from "lucide-react";
import { useT } from "@/i18n/use-t";
import { cn } from "@/lib/utils";

/** Shown on long-form pages (policies, articles) when the shopper reads in French or Spanish. */
export function EnglishOnlyNote({ className }: { className?: string }) {
  const { t, locale } = useT();
  if (locale === "en") return null;
  return (
    <p
      role="note"
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs text-[#3b3546]",
        className,
      )}
    >
      <Languages className="size-3.5" aria-hidden />
      {t("prefs.englishOnly")}
    </p>
  );
}
