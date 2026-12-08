"use client";

import { T } from "@/components/ui/t";

import Link from "next/link";
import { RotateCw } from "lucide-react";

/** Friendly message with a retry when a page fails to load. */
export function ErrorState({ reset, homeHref = "/" }: { reset: () => void; homeHref?: string }) {
  return (
    <div role="alert" className="grid min-h-[60vh] place-items-center px-4 py-16 text-center">
      <div className="max-w-[440px]">
        <p className="font-display text-2xl font-bold md:text-3xl">
          <T k="error.title" />
        </p>
        <p className="mt-2 text-[#5c5668]">
          <T k="error.body" />
        </p>
        <div className="mt-6 flex flex-col justify-center gap-2 sm:flex-row">
          <button
            type="button"
            onClick={reset}
            className="bg-brand inline-flex h-11 items-center justify-center gap-2 rounded-lg px-6 text-white hover:bg-[#6a3ee6]"
          >
            <RotateCw className="size-4" /> <T k="error.retry" />
          </button>
          <Link
            href={homeHref}
            className="inline-flex h-11 items-center justify-center rounded-lg border border-[#16121f] px-6"
          >
            <T k="error.home" />
          </Link>
        </div>
      </div>
    </div>
  );
}
