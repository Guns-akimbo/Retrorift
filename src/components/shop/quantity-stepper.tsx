import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 10,
  label = "Quantity",
  className,
}: {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  label?: string;
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "flex h-[46px] items-center justify-between border border-[#121214]",
        className,
      )}
    >
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
        className="grid h-full w-10 place-items-center text-[#121214] disabled:text-[#c9cbd4]"
      >
        <Minus className="size-3.5" />
      </button>
      <span aria-live="polite" className="min-w-6 text-center text-base tabular-nums">
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
        className="grid h-full w-10 place-items-center text-[#121214] disabled:text-[#c9cbd4]"
      >
        <Plus className="size-3.5" />
      </button>
    </div>
  );
}
