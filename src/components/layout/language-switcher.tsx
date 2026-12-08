"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { LOCALES, LOCALE_LABELS } from "@/i18n/locales";
import { useT } from "@/i18n/use-t";
import { usePreferences } from "@/store/preferences";
import { cn } from "@/lib/utils";

/** Small menu to switch the site language (English, French, Spanish). */
export function LanguageSwitcher({
  align = "right",
  placement = "bottom",
  className,
}: {
  align?: "left" | "right";
  /** "top" opens the menu upwards, e.g. at the bottom of the phone menu */
  placement?: "bottom" | "top";
  className?: string;
}) {
  const { t, locale } = useT();
  const setLocale = usePreferences((s) => s.setLocale);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) =>
      !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className={cn("relative", className)}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t("prefs.language")}: ${LOCALE_LABELS[locale].name}`}
        onClick={() => setOpen((v) => !v)}
        className="flex h-9 items-center gap-1 rounded-full px-2.5 text-sm font-medium hover:bg-[#f4f0fb]"
      >
        <Globe className="size-4" strokeWidth={1.75} aria-hidden />
        {LOCALE_LABELS[locale].short}
        <ChevronDown className={cn("size-3.5 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div
          className={cn(
            "absolute z-50 w-48 rounded-2xl border border-[#ede9f3] bg-white p-1.5 text-[#16121f] shadow-[0_16px_40px_-12px_rgba(22,18,31,0.3)]",
            align === "right" ? "right-0" : "left-0",
            placement === "top" ? "bottom-full mb-2" : "top-full mt-2",
          )}
        >
          <ul role="listbox" aria-label={t("prefs.language")}>
            {LOCALES.map((l) => (
              <li key={l}>
                <button
                  type="button"
                  role="option"
                  aria-selected={l === locale}
                  lang={LOCALE_LABELS[l].htmlLang}
                  onClick={() => {
                    setLocale(l);
                    setOpen(false);
                  }}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm hover:bg-[#f4f0fb]"
                >
                  <span className="w-6 text-xs font-medium text-[#5c5668]">
                    {LOCALE_LABELS[l].short}
                  </span>
                  <span className="flex-1">{LOCALE_LABELS[l].name}</span>
                  {l === locale && <Check className="text-brand size-4" />}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
