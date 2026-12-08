"use client";

import { T } from "@/components/ui/t";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, Search } from "lucide-react";
import { fieldStyles } from "@/components/pages/field";
import { cn } from "@/lib/utils";

/**
 * Searchable select: type to filter, arrow keys to move, Enter to pick, Esc to close.
 * Follows the ARIA combobox pattern so screen readers announce it as a list.
 */
export function Combobox({
  id,
  value,
  onChange,
  options,
  placeholder = "Select",
  invalid,
  describedBy,
  labelOf = (option) => option,
  searchPlaceholder,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder?: string;
  invalid?: boolean;
  describedBy?: string;
  /** Text shown for an option (e.g. a translated country name); the value stays the same */
  labelOf?: (option: string) => string;
  searchPlaceholder?: string;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const wrapper = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const listId = useId();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    // Names starting with the query first, then ones containing it
    const text = (o: string) => labelOf(o).toLowerCase();
    const starts = options.filter((o) => text(o).startsWith(q));
    const contains = options.filter((o) => !text(o).startsWith(q) && text(o).includes(q));
    return [...starts, ...contains];
  }, [options, query, labelOf]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!wrapper.current?.contains(event.target as Node)) {
        setOpen(false);
        setQuery("");
      }
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open]);

  useEffect(() => {
    list.current
      ?.querySelector<HTMLElement>(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const openList = () => {
    setOpen(true);
    setQuery("");
    setActive(Math.max(0, options.indexOf(value)));
  };
  const close = () => {
    setOpen(false);
    setQuery("");
  };
  const pick = (option: string) => {
    onChange(option);
    close();
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!open) return openList();
      setActive((i) => Math.min(filtered.length - 1, i + 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((i) => Math.max(0, i - 1));
    } else if (event.key === "Enter") {
      if (open && filtered[active]) {
        event.preventDefault();
        pick(filtered[active]);
      }
    } else if (event.key === "Escape") {
      if (open) {
        event.preventDefault();
        close();
      }
    } else if (event.key === "Tab") {
      close();
    }
  };

  return (
    <div ref={wrapper} className="relative">
      <div className="relative">
        {open && (
          <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-[#9b95ab]" />
        )}
        <input
          ref={input}
          id={id}
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={open && filtered[active] ? `${listId}-${active}` : undefined}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          autoComplete="off"
          value={open ? query : value ? labelOf(value) : ""}
          placeholder={
            open
              ? (searchPlaceholder ?? `Search ${placeholder.toLowerCase().replace(/^select /, "")}…`)
              : placeholder
          }
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
            if (!open) setOpen(true);
          }}
          onFocus={openList}
          onClick={() => !open && openList()}
          onKeyDown={onKeyDown}
          className={cn(fieldStyles, "cursor-pointer pr-10", open && "cursor-text pl-10")}
        />
        <button
          type="button"
          tabIndex={-1}
          aria-hidden
          onClick={() => (open ? close() : input.current?.focus())}
          className="absolute top-1/2 right-3 -translate-y-1/2 p-1"
        >
          <ChevronDown className={cn("size-5 transition-transform", open && "rotate-180")} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.ul
            ref={list}
            id={listId}
            role="listbox"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.12 }}
            className="absolute inset-x-0 top-full z-30 mt-1.5 max-h-64 overflow-y-auto rounded-xl border border-[#ede9f3] bg-white p-1.5 shadow-[0_16px_40px_-12px_rgba(18,18,20,0.25)]"
          >
            {filtered.length === 0 ? (
              <li className="px-3 py-2.5 text-sm text-[#9b95ab]">
                <T k="combobox.noMatch" vars={{ query }} />
              </li>
            ) : (
              filtered.map((option, i) => (
                <li
                  key={option}
                  id={`${listId}-${i}`}
                  data-index={i}
                  role="option"
                  aria-selected={option === value}
                  onPointerDown={(event) => event.preventDefault()}
                  onClick={() => pick(option)}
                  onMouseEnter={() => setActive(i)}
                  className={cn(
                    "flex cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-[14px]",
                    i === active && "bg-[#f4f0fb]",
                    option === value && "font-medium text-[#3f2b85]",
                  )}
                >
                  {labelOf(option)}
                  {option === value && <Check className="text-brand size-4" />}
                </li>
              ))
            )}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
