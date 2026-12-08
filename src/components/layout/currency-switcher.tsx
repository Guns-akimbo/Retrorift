"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { CURRENCIES, CURRENCY_CODES, RATES_AS_OF } from "@/data/currency";
import { usePreferences } from "@/store/preferences";
import { useMoney } from "@/hooks/use-money";
import { useT } from "@/i18n/use-t";
import { cn } from "@/lib/utils";

/** Small menu to choose the display currency (prices are charged in naira). */
export function CurrencySwitcher({
  align = "right",
  placement = "bottom",
  className,
}: {
  align?: "left" | "right";
  /** "top" opens the menu upwards, e.g. at the bottom of the phone menu */
  placement?: "bottom" | "top";
  className?: string;
}) {
  const { code } = useMoney();
  const { t } = useT();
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
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t("prefs.currency")}: ${t(`currency.${code}`)}`}
        onClick={() => setOpen((v) => !v)}
        className="flex h-9 items-center gap-1 rounded-full px-2.5 text-sm font-medium hover:bg-[#f4f0fb]"
      >
        <span aria-hidden>{CURRENCIES[code].symbol}</span>
        {code}
        <ChevronDown className={cn("size-3.5 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div
          className={cn(
            "absolute z-50 w-60 rounded-2xl border border-[#ede9f3] bg-white p-1.5 text-[#16121f] shadow-[0_16px_40px_-12px_rgba(22,18,31,0.3)]",
            align === "right" ? "right-0" : "left-0",
            placement === "top" ? "bottom-full mb-2" : "top-full mt-2",
          )}
        >
          <ul role="listbox" aria-label={t("prefs.currency")}>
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
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm hover:bg-[#f4f0fb]"
                >
                  <span className="w-5 text-center font-medium text-[#5c5668]">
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
          <p className="border-t border-[#ede9f3] px-3 pt-2 pb-1 text-[11px] leading-snug text-[#9b95ab]">
            {t("prefs.currencyNote", { date: RATES_AS_OF })}
          </p>
        </div>
      )}
    </div>
  );
}
