"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { useT } from "@/i18n/use-t";

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 10,
  label,
  className,
}: {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  label?: string;
  className?: string;
}) {
  const { t } = useT();
  return (
    <div
      role="group"
      aria-label={label ?? t("qty.label")}
      className={cn(
        "flex h-[46px] items-center justify-between border border-[#16121f]",
        className,
      )}
    >
      <button
        type="button"
        aria-label={t("qty.decrease")}
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
        className="grid h-full w-10 place-items-center text-[#16121f] disabled:text-[#cdc7d9]"
      >
        <Minus className="size-3.5" />
      </button>
      <span aria-live="polite" className="min-w-6 text-center text-base tabular-nums">
        {value}
      </span>
      <button
        type="button"
        aria-label={t("qty.increase")}
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
        className="grid h-full w-10 place-items-center text-[#16121f] disabled:text-[#cdc7d9]"
      >
        <Plus className="size-3.5" />
      </button>
    </div>
  );
}
