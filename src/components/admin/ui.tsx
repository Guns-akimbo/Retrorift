"use client";

import Image from "@/components/ui/img";
import { forwardRef, useId, useRef, useState } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  Loader2,
  Search,
  Star,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Shared form controls and building blocks for the back office.

export const inputClass =
  "h-11 w-full rounded-xl border border-[#d9dae0] bg-white px-3.5 text-[15px] placeholder:text-[#b3b5c2] transition-shadow focus:border-brand focus:ring-4 focus:ring-brand/15 focus:outline-none aria-[invalid=true]:border-red-500 disabled:bg-[#f6f6f8] disabled:text-[#9a9cab]";

export function Field({
  label,
  hint,
  error,
  htmlFor,
  children,
  className,
  optional,
}: {
  label: string;
  hint?: React.ReactNode;
  error?: string;
  htmlFor?: string;
  children: React.ReactNode;
  className?: string;
  optional?: boolean;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="text-sm font-medium text-[#3a3a40]">
        {label}
        {optional && <span className="ml-1 font-normal text-[#9a9cab]">(optional)</span>}
      </label>
      <div className="mt-1.5">{children}</div>
      {error ? (
        <p role="alert" className="mt-1.5 text-sm text-red-600">
          {error}
        </p>
      ) : (
        hint && <p className="mt-1.5 text-xs text-[#9a9cab]">{hint}</p>
      )}
    </div>
  );
}

export const TextInput = forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement> & { prefix?: string }
>(function TextInput({ className, prefix, ...props }, ref) {
  if (!prefix) return <input ref={ref} className={cn(inputClass, className)} {...props} />;
  return (
    <div className="relative">
      <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[15px] text-[#9a9cab]">
        {prefix}
      </span>
      <input ref={ref} className={cn(inputClass, "pl-8", className)} {...props} />
    </div>
  );
});

export const TextArea = forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(function TextArea({ className, ...props }, ref) {
  return (
    <textarea
      ref={ref}
      className={cn(inputClass, "h-auto min-h-[96px] resize-y py-2.5 leading-relaxed", className)}
      {...props}
    />
  );
});

export const Select = forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(
  function Select({ className, children, ...props }, ref) {
    return (
      <div className="relative">
        <select ref={ref} className={cn(inputClass, "appearance-none pr-10", className)} {...props}>
          {children}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-[#56565f]" />
      </div>
    );
  },
);

export function SearchInput({
  value,
  onChange,
  placeholder,
  className,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  className?: string;
}) {
  return (
    <label className={cn("relative block", className)}>
      <span className="sr-only">{placeholder}</span>
      <Search className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#9a9cab]" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="focus:border-brand focus:ring-brand/15 h-11 w-full rounded-xl border border-[#e4e5ea] bg-white pr-3 pl-10 text-sm focus:ring-4 focus:outline-none"
      />
    </label>
  );
}

export function Toggle({
  checked,
  onChange,
  label,
  disabled,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-50",
        checked ? "bg-brand" : "bg-[#d9dae0]",
      )}
    >
      <span
        className={cn(
          "size-5 rounded-full bg-white shadow transition-transform",
          checked ? "translate-x-[22px]" : "translate-x-0.5",
        )}
      />
    </button>
  );
}

export function Segmented<T extends string>({
  value,
  onChange,
  options,
  label,
  className,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { id: T; label: string }[];
  label: string;
  className?: string;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn("flex rounded-xl border border-[#e4e5ea] bg-white p-1", className)}
    >
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          role="radio"
          aria-checked={value === o.id}
          onClick={() => onChange(o.id)}
          className={cn(
            "h-9 flex-1 rounded-lg px-3 text-sm whitespace-nowrap transition-colors",
            value === o.id
              ? "bg-[#f1ebff] font-medium text-[#3f2b85]"
              : "text-[#56565f] hover:text-[#121214]",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/** Pill checkboxes, e.g. sizes or collections */
export function ChipGroup<T extends string>({
  options,
  selected,
  onToggle,
  label,
}: {
  options: { id: T; label: string }[];
  selected: T[];
  onToggle: (id: T) => void;
  label: string;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => {
        const on = selected.includes(o.id);
        return (
          <button
            key={o.id}
            type="button"
            aria-pressed={on}
            onClick={() => onToggle(o.id)}
            className={cn(
              "h-9 rounded-full border px-4 text-sm transition-colors",
              on
                ? "border-[#121214] bg-[#121214] text-white"
                : "border-[#d9dae0] bg-white hover:border-[#121214]",
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md";
  loading?: boolean;
};
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "md", loading, className, children, disabled, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl font-medium whitespace-nowrap transition-colors disabled:cursor-not-allowed disabled:opacity-50",
        size === "sm" ? "h-9 px-3 text-sm" : "h-11 px-5 text-sm",
        variant === "primary" && "bg-brand text-white hover:bg-[#6a3ee6]",
        variant === "secondary" &&
          "border border-[#d9dae0] bg-white text-[#121214] hover:border-[#121214]",
        variant === "ghost" && "text-[#56565f] hover:bg-[#f1f1f4] hover:text-[#121214]",
        variant === "danger" && "bg-red-600 text-white hover:bg-red-700",
        className,
      )}
      {...props}
    >
      {loading && <Loader2 className="size-4 animate-spin" />}
      {children}
    </button>
  );
});

export function Badge({
  tone = "neutral",
  children,
}: {
  tone?: "neutral" | "brand" | "success" | "warning" | "danger";
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium whitespace-nowrap",
        tone === "neutral" && "bg-[#f1f1f4] text-[#56565f]",
        tone === "brand" && "bg-[#f1ebff] text-[#3f2b85]",
        tone === "success" && "bg-[#e8f8ee] text-[#1f7a3a]",
        tone === "warning" && "bg-[#fff6dc] text-[#8a6100]",
        tone === "danger" && "bg-[#fdecec] text-[#b42318]",
      )}
    >
      {children}
    </span>
  );
}

/** Tabs used inside a page (settings sections, partner details). */
export function PageTabs<T extends string>({
  value,
  onChange,
  tabs,
}: {
  value: T;
  onChange: (v: T) => void;
  tabs: { id: T; label: string; count?: number }[];
}) {
  return (
    <div className="-mx-4 [scrollbar-width:none] overflow-x-auto px-4 md:mx-0 md:px-0">
      <div role="tablist" className="flex w-max gap-1 border-b border-[#e4e5ea]">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            type="button"
            aria-selected={value === t.id}
            onClick={() => onChange(t.id)}
            className={cn(
              "-mb-px flex h-10 items-center gap-2 border-b-2 px-3 text-sm whitespace-nowrap transition-colors",
              value === t.id
                ? "border-[#121214] font-medium text-[#121214]"
                : "border-transparent text-[#56565f] hover:text-[#121214]",
            )}
          >
            {t.label}
            {t.count !== undefined && (
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 text-[11px] tabular-nums",
                  value === t.id ? "bg-[#121214] text-white" : "bg-[#ececef]",
                )}
              >
                {t.count}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * Up to `max` images; the first is the main one. New files are shown from memory
 * (CONFIRM: uploads go to storage once the backend exists).
 */
export function ImageUploader({
  images,
  onChange,
  max = 5,
}: {
  images: string[];
  onChange: (images: string[]) => void;
  max?: number;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const id = useId();
  const add = (files: FileList | null) => {
    if (!files) return;
    const urls = Array.from(files)
      .filter((f) => f.type.startsWith("image/"))
      .map((f) => URL.createObjectURL(f));
    onChange([...images, ...urls].slice(0, max));
  };
  const makeMain = (i: number) => onChange([images[i], ...images.filter((_, k) => k !== i)]);

  return (
    <div>
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          add(e.dataTransfer.files);
        }}
        className="grid grid-cols-3 gap-2 sm:grid-cols-5"
      >
        {images.map((src, i) => (
          <div
            key={src + i}
            className="group relative aspect-square overflow-hidden rounded-xl border border-[#ececef] bg-[#f6f6f8]"
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="120px"
              className="object-cover"
              unoptimized={src.startsWith("blob:")}
            />
            {i === 0 && (
              <span className="absolute top-1.5 left-1.5 rounded-md bg-[#121214] px-1.5 py-0.5 text-[10px] text-white">
                Main
              </span>
            )}
            <div className="absolute inset-x-1.5 bottom-1.5 flex justify-end gap-1 opacity-100 transition-opacity sm:opacity-0 sm:group-focus-within:opacity-100 sm:group-hover:opacity-100">
              {i > 0 && (
                <button
                  type="button"
                  onClick={() => makeMain(i)}
                  aria-label="Make main image"
                  title="Make main image"
                  className="grid size-7 place-items-center rounded-lg bg-white/95 shadow-sm"
                >
                  <Star className="size-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => onChange(images.filter((_, k) => k !== i))}
                aria-label="Remove image"
                title="Remove"
                className="grid size-7 place-items-center rounded-lg bg-white/95 text-red-600 shadow-sm"
              >
                <X className="size-3.5" />
              </button>
            </div>
          </div>
        ))}
        {images.length < max && (
          <label
            htmlFor={id}
            className="hover:border-brand hover:text-brand flex aspect-square cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-[#d9dae0] text-[#9a9cab] transition-colors"
          >
            <ImagePlus className="size-5" />
            <span className="text-xs">Add image</span>
          </label>
        )}
      </div>
      <input
        ref={inputRef}
        id={id}
        type="file"
        accept="image/*"
        multiple
        className="sr-only"
        onChange={(e) => {
          add(e.target.files);
          e.target.value = "";
        }}
      />
      <p className="mt-2 text-xs text-[#9a9cab]">
        {images.length}/{max} · The first image is the main one. Drag files here or click to add.
      </p>
    </div>
  );
}

/** Colour or design swatches: name, colour and an optional photo each. */
export function SwatchEditor({
  swatches,
  onChange,
  noun = "colour",
}: {
  swatches: { name: string; hex: string; image: string }[];
  onChange: (s: { name: string; hex: string; image: string }[]) => void;
  noun?: string;
}) {
  const update = (i: number, patch: Partial<{ name: string; hex: string; image: string }>) =>
    onChange(swatches.map((s, k) => (k === i ? { ...s, ...patch } : s)));
  return (
    <div className="space-y-2">
      {swatches.map((s, i) => (
        <div key={i} className="flex items-center gap-2">
          <label
            className="relative size-11 shrink-0 cursor-pointer overflow-hidden rounded-xl border border-[#d9dae0]"
            style={{ backgroundColor: s.hex }}
            title="Pick colour"
          >
            <input
              type="color"
              value={s.hex}
              onChange={(e) => update(i, { hex: e.target.value })}
              className="absolute inset-0 cursor-pointer opacity-0"
              aria-label={`${noun} ${i + 1} colour`}
            />
          </label>
          <input
            value={s.name}
            onChange={(e) => update(i, { name: e.target.value })}
            placeholder={`${noun[0].toUpperCase()}${noun.slice(1)} name`}
            aria-label={`${noun} ${i + 1} name`}
            className={cn(inputClass, "flex-1")}
          />
          <label
            className="hover:border-brand relative grid size-11 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-xl border border-dashed border-[#d9dae0] text-[#9a9cab]"
            title="Photo for this swatch"
          >
            {s.image ? (
              <Image
                src={s.image}
                alt=""
                fill
                sizes="44px"
                className="object-cover"
                unoptimized={s.image.startsWith("blob:")}
              />
            ) : (
              <ImagePlus className="size-4" />
            )}
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              aria-label={`${noun} ${i + 1} photo`}
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) update(i, { image: URL.createObjectURL(f) });
              }}
            />
          </label>
          <button
            type="button"
            onClick={() => onChange(swatches.filter((_, k) => k !== i))}
            aria-label={`Remove ${noun} ${i + 1}`}
            className="grid size-11 shrink-0 place-items-center rounded-xl text-[#9a9cab] hover:bg-[#fdecec] hover:text-red-600"
          >
            <X className="size-4" />
          </button>
        </div>
      ))}
      <Button
        type="button"
        variant="secondary"
        size="sm"
        onClick={() => onChange([...swatches, { name: "", hex: "#7f53f3", image: "" }])}
      >
        + Add {noun}
      </Button>
    </div>
  );
}

export function EmptyState({
  title,
  body,
  action,
}: {
  title: string;
  body?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-[#d9dae0] bg-white px-6 py-14 text-center">
      <p className="text-base font-medium">{title}</p>
      {body && <p className="mx-auto mt-1 max-w-[420px] text-sm text-[#56565f]">{body}</p>}
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  );
}

/** Sticky bar at the bottom of an edit form. */
export function SaveBar({
  dirty,
  saving,
  onCancel,
  saveLabel = "Save changes",
  extra,
}: {
  dirty: boolean;
  saving?: boolean;
  onCancel: () => void;
  saveLabel?: string;
  extra?: React.ReactNode;
}) {
  return (
    <div className="sticky bottom-0 z-20 -mx-4 mt-6 border-t border-[#ececef] bg-white/95 px-4 py-3 backdrop-blur md:-mx-8 md:px-8">
      <div className="flex items-center justify-between gap-3">
        <p className="hidden text-sm text-[#56565f] sm:block">
          {dirty ? "You have unsaved changes" : "All changes saved"}
        </p>
        <div className="flex flex-1 items-center justify-end gap-2 sm:flex-none">
          {extra}
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" loading={saving}>
            {saveLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}

/**
 * Splits a list into pages. `resetKey` changes (e.g. a new search or filter) send you back to
 * page 1.
 */
export function usePagination<T>(items: T[], pageSize: number, resetKey: string) {
  const [state, setState] = useState({ key: resetKey, page: 1 });
  const pageCount = Math.max(1, Math.ceil(items.length / pageSize));
  const page = state.key === resetKey ? Math.min(state.page, pageCount) : 1;
  const setPage = (next: number) =>
    setState({ key: resetKey, page: Math.min(Math.max(1, next), pageCount) });
  const start = (page - 1) * pageSize;
  return {
    page,
    pageCount,
    setPage,
    pageItems: items.slice(start, start + pageSize),
    from: items.length ? start + 1 : 0,
    to: Math.min(start + pageSize, items.length),
    total: items.length,
  };
}

/** Page numbers with gaps, e.g. 1 … 4 5 6 … 12 */
function pageList(page: number, count: number): (number | "gap")[] {
  if (count <= 7) return Array.from({ length: count }, (_, i) => i + 1);
  const pages = new Set([1, count, page - 1, page, page + 1]);
  const sorted = [...pages].filter((n) => n >= 1 && n <= count).sort((a, b) => a - b);
  return sorted.flatMap((n, i) => (i > 0 && n - sorted[i - 1] > 1 ? (["gap", n] as const) : [n]));
}

export function Pagination({
  page,
  pageCount,
  setPage,
  from,
  to,
  total,
  noun = "items",
}: {
  page: number;
  pageCount: number;
  setPage: (n: number) => void;
  from: number;
  to: number;
  total: number;
  noun?: string;
}) {
  if (total === 0) return null;
  const go = (n: number) => {
    setPage(n);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <nav
      aria-label="Pages"
      className="mt-4 flex flex-col items-center justify-between gap-3 sm:flex-row"
    >
      <p className="text-sm text-[#56565f] tabular-nums">
        Showing {from}–{to} of {total} {noun}
      </p>
      {pageCount > 1 && (
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => go(page - 1)}
            disabled={page === 1}
            aria-label="Previous page"
            className="grid size-9 place-items-center rounded-lg border border-[#e4e5ea] bg-white disabled:opacity-40"
          >
            <ChevronLeft className="size-4" />
          </button>
          {pageList(page, pageCount).map((n, i) =>
            n === "gap" ? (
              <span key={`gap-${i}`} className="px-1 text-[#9a9cab]">
                …
              </span>
            ) : (
              <button
                key={n}
                type="button"
                onClick={() => go(n)}
                aria-current={n === page ? "page" : undefined}
                className={cn(
                  "h-9 min-w-9 rounded-lg px-2 text-sm tabular-nums transition-colors",
                  n === page
                    ? "bg-[#121214] font-medium text-white"
                    : "border border-[#e4e5ea] bg-white hover:border-[#121214]",
                )}
              >
                {n}
              </button>
            ),
          )}
          <button
            type="button"
            onClick={() => go(page + 1)}
            disabled={page === pageCount}
            aria-label="Next page"
            className="grid size-9 place-items-center rounded-lg border border-[#e4e5ea] bg-white disabled:opacity-40"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      )}
    </nav>
  );
}
