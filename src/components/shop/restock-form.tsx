"use client";

import { useState } from "react";
import { BellRing, Check } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { useRestock } from "@/store/restock";
import { useHydrated } from "@/hooks/use-hydrated";
import { cn } from "@/lib/utils";

const email = z.email();

/** Shown instead of Add to cart when every size is sold out. */
export function RestockForm({ slug, name }: { slug: string; name: string }) {
  const hydrated = useHydrated();
  const request = useRestock((state) => state.request);
  const saved = useRestock((state) => state.requests.find((r) => r.slug === slug));
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.safeParse(value.trim()).success) {
      setError("Enter a valid email address.");
      return;
    }
    request(slug, value.trim());
    setError("");
    toast.success("You're on the list", {
      description: `We'll email ${value.trim()} when ${name} is back.`,
    });
  };

  return (
    <div className="mt-5 rounded-2xl bg-[#f6f2ff] p-4">
      <p className="flex items-center gap-2 text-sm font-medium">
        <BellRing className="text-brand size-4" /> Sold out in every size
      </p>
      {hydrated && saved ? (
        <p className="mt-2 flex items-start gap-2 text-sm text-[#3b3546]">
          <Check className="mt-0.5 size-4 shrink-0 text-green-700" />
          We&apos;ll email {saved.email} as soon as it&apos;s back.
        </p>
      ) : (
        <form onSubmit={submit} noValidate className="mt-3">
          <p className="text-sm text-[#5c5668]">
            Leave your email and we&apos;ll tell you when it&apos;s back.
          </p>
          <div className="mt-3 flex gap-2">
            <label htmlFor="restock-email" className="sr-only">
              Email address
            </label>
            <input
              id="restock-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              aria-invalid={!!error}
              aria-describedby={error ? "restock-error" : undefined}
              className={cn(
                "focus:border-brand focus:ring-brand/15 h-11 min-w-0 flex-1 rounded-lg border border-[#cdc7d9] bg-white px-3 text-sm transition-shadow placeholder:text-[#b6b0c4] focus:ring-4 focus:outline-none",
                error && "border-red-500",
              )}
            />
            <button
              type="submit"
              className="bg-brand h-11 shrink-0 rounded-lg px-4 text-sm font-medium text-white transition-colors hover:bg-[#6a3ee6]"
            >
              Notify me
            </button>
          </div>
          {error && (
            <p id="restock-error" role="alert" className="mt-2 text-sm text-red-600">
              {error}
            </p>
          )}
        </form>
      )}
    </div>
  );
}
