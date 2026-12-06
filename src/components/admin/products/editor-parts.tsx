"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AdminBody } from "@/components/admin/admin-header";

/** Section card inside an editor form. */
export function Section({
  id,
  title,
  description,
  children,
}: {
  id?: string;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-24 rounded-2xl border border-[#ececef] bg-white p-5 md:p-6"
    >
      <h2 className="text-base font-medium">{title}</h2>
      {description && <p className="mt-0.5 text-sm text-[#56565f]">{description}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}

export function EditorTop({
  back,
  backLabel,
  title,
  subtitle,
  actions,
}: {
  back: string;
  backLabel: string;
  title: string;
  subtitle?: React.ReactNode;
  actions?: React.ReactNode;
}) {
  return (
    <div className="px-4 pt-6 md:px-8 md:pt-8">
      <Link
        href={back}
        className="inline-flex items-center gap-1.5 text-sm text-[#56565f] hover:text-[#121214]"
      >
        <ArrowLeft className="size-4" /> {backLabel}
      </Link>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0">
          <h1 className="font-display truncate text-[24px] font-bold md:text-[30px]">{title}</h1>
          {subtitle && <p className="mt-1 text-sm text-[#56565f]">{subtitle}</p>}
        </div>
        {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
      </div>
    </div>
  );
}

export function NotFound({
  back,
  backLabel,
  noun,
}: {
  back: string;
  backLabel: string;
  noun: string;
}) {
  return (
    <AdminBody>
      <Link
        href={back}
        className="inline-flex items-center gap-1.5 text-sm text-[#56565f] hover:text-[#121214]"
      >
        <ArrowLeft className="size-4" /> {backLabel}
      </Link>
      <div className="mt-16 text-center">
        <p className="text-lg font-medium">We couldn&apos;t find that {noun}.</p>
        <p className="mt-1 text-sm text-[#56565f]">It may have been deleted.</p>
      </div>
    </AdminBody>
  );
}

export const numberOnly = (v: string) => v.replace(/[^\d]/g, "");

/** Scrolls to and focuses the first field with an error. */
export function focusFirstError(ids: string[]) {
  const el = ids.map((id) => document.getElementById(id)).find(Boolean);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "center" });
  const input = el.matches("input,textarea,select")
    ? el
    : el.querySelector<HTMLElement>("input,textarea,select,button");
  setTimeout(() => (input as HTMLElement | null)?.focus({ preventScroll: true }), 300);
}
