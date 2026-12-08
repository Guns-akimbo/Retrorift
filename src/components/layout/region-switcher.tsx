"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { CURRENCIES, CURRENCY_CODES, RATES_AS_OF } from "@/data/currency";
import { LOCALES, LOCALE_LABELS } from "@/i18n/locales";
import { usePreferences } from "@/store/preferences";
import { useMoney } from "@/hooks/use-money";
import { useT } from "@/i18n/use-t";
import { cn } from "@/lib/utils";

/** One pill in the desktop header for both language and display currency. */
export function RegionSwitcher({
  className,
  compact = false,
}: {
  className?: string;
  /** Phone header: shorter pill */
  compact?: boolean;
}) {
  const { t, locale } = useT();
  const { code } = useMoney();
  const setLocale = usePreferences((s) => s.setLocale);
  const setCurrency = usePreferences((s) => s.setCurrency);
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
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={`${t("prefs.region")}: ${LOCALE_LABELS[locale].name}, ${code}`}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "flex h-9 items-center rounded-full border text-[13px] font-medium whitespace-nowrap transition-colors",
          compact ? "gap-1 px-2" : "gap-2 px-3",
          open
            ? "border-[#7f53f3] bg-[#f4f0fb] text-[#3f2b85]"
            : "border-[#e5dcfd] bg-white text-[#16121f] hover:border-[#c9b8f7] hover:bg-[#faf8ff]",
        )}
      >
        <Globe className="size-4 text-[#7f53f3]" strokeWidth={1.75} aria-hidden />
        <span>{LOCALE_LABELS[locale].short}</span>
        <span aria-hidden className="h-3.5 w-px bg-[#ded6ee]" />
        <span suppressHydrationWarning>
          {compact ? CURRENCIES[code].symbol : `${CURRENCIES[code].symbol} ${code}`}
        </span>
        {!compact && (
          <ChevronDown
            className={cn("size-3.5 text-[#9b95ab] transition-transform", open && "rotate-180")}
          />
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={t("prefs.region")}
          className="absolute top-full right-0 z-50 mt-2 w-[min(18rem,calc(100vw-2rem))] rounded-2xl border border-[#ede9f3] bg-white p-3 text-[#16121f] shadow-[0_16px_40px_-12px_rgba(22,18,31,0.3)]"
        >
          <p className="px-1 text-[11px] font-medium tracking-wide text-[#9b95ab] uppercase">
            {t("prefs.language")}
          </p>
          <div
            role="radiogroup"
            className="mt-2 grid grid-cols-3 gap-1 rounded-full bg-[#f4f0fb] p-1"
          >
            {LOCALES.map((l) => (
              <button
                key={l}
                type="button"
                role="radio"
                aria-checked={l === locale}
                lang={LOCALE_LABELS[l].htmlLang}
                onClick={() => setLocale(l)}
                className={cn(
                  "rounded-full py-1.5 text-[13px] font-medium transition",
                  l === locale
                    ? "text-brand bg-white shadow-[0_1px_3px_rgba(22,18,31,0.12)]"
                    : "text-[#5c5668] hover:text-[#16121f]",
                )}
              >
                {LOCALE_LABELS[l].name}
              </button>
            ))}
          </div>

          <p className="mt-4 px-1 text-[11px] font-medium tracking-wide text-[#9b95ab] uppercase">
            {t("prefs.currency")}
          </p>
          <ul role="listbox" aria-label={t("prefs.currency")} className="mt-1">
            {CURRENCY_CODES.map((c) => (
              <li key={c}>
                <button
                  type="button"
                  role="option"
                  aria-selected={c === code}
                  onClick={() => {
                    setCurrency(c);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left text-sm transition-colors hover:bg-[#f4f0fb]",
                    c === code && "bg-[#faf8ff]",
                  )}
                >
                  <span className="grid size-7 place-items-center rounded-full bg-[#f4f0fb] text-xs font-semibold text-[#3f2b85]">
                    {CURRENCIES[c].symbol}
                  </span>
                  <span className="flex-1">
                    {c} <span className="text-[#9b95ab]">· {t(`currency.${c}`)}</span>
                  </span>
                  {c === code && <Check className="text-brand size-4" />}
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-2 border-t border-[#ede9f3] px-1 pt-2 text-[11px] leading-snug text-[#9b95ab]">
            {t("prefs.currencyNote", { date: RATES_AS_OF })}
          </p>
        </div>
      )}
    </div>
  );
}

/** Language and currency as tappable chips, for the phone menu. */
export function RegionChoices() {
  const { t, locale } = useT();
  const { code } = useMoney();
  const setLocale = usePreferences((s) => s.setLocale);
  const setCurrency = usePreferences((s) => s.setCurrency);
  const chip = (on: boolean) =>
    cn(
      "rounded-full py-2 text-sm font-medium transition",
      on
        ? "text-brand bg-white shadow-[0_1px_3px_rgba(22,18,31,0.14)]"
        : "text-[#5c5668] hover:text-[#16121f]",
    );
  return (
    <>
      <div>
        <p className="mb-1.5 text-[11px] font-medium tracking-wide text-[#9b95ab] uppercase">
          {t("prefs.language")}
        </p>
        <div
          role="radiogroup"
          aria-label={t("prefs.language")}
          className="grid grid-cols-3 gap-1 rounded-full bg-[#efe9fb] p-1"
        >
          {LOCALES.map((l) => (
            <button
              key={l}
              type="button"
              role="radio"
              aria-checked={l === locale}
              lang={LOCALE_LABELS[l].htmlLang}
              onClick={() => setLocale(l)}
              className={chip(l === locale)}
            >
              {LOCALE_LABELS[l].name}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-1.5 text-[11px] font-medium tracking-wide text-[#9b95ab] uppercase">
          {t("prefs.currency")}
        </p>
        <div
          role="radiogroup"
          aria-label={t("prefs.currency")}
          className="grid grid-cols-4 gap-1 rounded-full bg-[#efe9fb] p-1"
        >
          {CURRENCY_CODES.map((c) => (
            <button
              key={c}
              type="button"
              role="radio"
              aria-checked={c === code}
              aria-label={t(`currency.${c}`)}
              onClick={() => setCurrency(c)}
              className={chip(c === code)}
              suppressHydrationWarning
            >
              {CURRENCIES[c].symbol} {c}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
