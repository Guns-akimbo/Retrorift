"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpDown, Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export type Option = { id: string; label: string };

/** Rounded pill that opens a small menu of options (single or multi select). */
export function FilterPopover({
  label,
  options,
  selected,
  onToggle,
  multiple = true,
  align = "left",
  valueLabel,
  compact = false,
}: {
  label: string;
  options: readonly Option[];
  selected: string[];
  onToggle: (id: string) => void;
  multiple?: boolean;
  /** "end-phone": opens leftwards on phones (pill near the right edge), rightwards from tablet up */
  align?: "left" | "right" | "end-phone";
  /** Shown instead of the count, e.g. the chosen sort */
  valueLabel?: string;
  /** Icon-only round button that opens to the left, for tight phone rows */
  compact?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();
  const active = selected.length > 0 && !valueLabel;

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative shrink-0">
      {compact ? (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          aria-label={valueLabel ? `${label}: ${valueLabel}` : label}
          onClick={() => setOpen((value) => !value)}
          className={cn(
            "grid size-10 place-items-center rounded-full border transition-colors",
            open
              ? "border-[#121214] bg-[#121214] text-white"
              : "border-[#d9dae0] bg-white hover:border-[#121214]",
          )}
        >
          <ArrowUpDown className="size-4" />
        </button>
      ) : (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((value) => !value)}
          className={cn(
            "flex h-10 items-center gap-1.5 rounded-full border px-3 text-sm whitespace-nowrap transition-colors sm:gap-2 sm:px-4",
            active || open
              ? "border-[#121214] bg-[#121214] text-white"
              : "border-[#d9dae0] bg-white hover:border-[#121214]",
          )}
        >
          {valueLabel ? (
            <>
              <span className={cn(open ? "text-white/70" : "text-[#9a9cab]")}>{label}:</span>
              {valueLabel}
            </>
          ) : (
            <>
              {label}
              {active && (
                <span className="text-ink grid size-5 place-items-center rounded-full bg-white text-[11px] font-semibold">
                  {selected.length}
                </span>
              )}
            </>
          )}
          <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} />
        </button>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            id={id}
            role={multiple ? "group" : "listbox"}
            aria-label={label}
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className={cn(
              "absolute top-full z-30 mt-2 min-w-[220px] rounded-2xl border border-[#ececef] bg-white p-2 shadow-[0_16px_40px_-12px_rgba(18,18,20,0.25)]",
              // "right" only from tablet up: on phones the pill wraps to the left edge
              compact
                ? "right-0"
                : align === "right"
                  ? "left-0 sm:right-0 sm:left-auto"
                  : align === "end-phone"
                    ? "right-0 sm:right-auto sm:left-0"
                    : "left-0",
            )}
          >
            {options.map((option) => {
              const on = selected.includes(option.id);
              return (
                <button
                  key={option.id}
                  type="button"
                  role={multiple ? "menuitemcheckbox" : "option"}
                  aria-checked={multiple ? on : undefined}
                  aria-selected={multiple ? undefined : on}
                  onClick={() => {
                    onToggle(option.id);
                    if (!multiple) setOpen(false);
                  }}
                  className="flex w-full items-center justify-between gap-6 rounded-xl px-3 py-2.5 text-left text-sm hover:bg-[#f2f0f6]"
                >
                  {option.label}
                  <span
                    className={cn(
                      "grid size-5 shrink-0 place-items-center rounded-full border transition-colors",
                      on ? "border-brand bg-brand text-white" : "border-[#d9dae0]",
                    )}
                  >
                    {on && <Check className="size-3" strokeWidth={3} />}
                  </span>
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
