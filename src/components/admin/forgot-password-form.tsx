"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Loader2, MailCheck } from "lucide-react";
import { z } from "zod";
import { adminField } from "@/components/admin/password-input";
import { cn } from "@/lib/utils";

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!z.email().safeParse(email.trim()).success) return setError("Enter a valid email address");
    setError("");
    setState("sending");
    await new Promise((r) => setTimeout(r, 700)); // CONFIRM: backend sends the reset email
    setState("sent");
  };

  return (
    <>
      <Link
        href="/admin/login"
        className="mt-10 inline-flex items-center gap-1.5 text-sm text-[#5c5668] hover:text-[#16121f]"
      >
        <ArrowLeft className="size-4" /> Back to sign in
      </Link>
      {state === "sent" ? (
        <div className="mt-6" aria-live="polite">
          <span className="text-brand grid size-12 place-items-center rounded-full bg-[#f1ebff]">
            <MailCheck className="size-6" />
          </span>
          <h1 className="font-display mt-5 text-[20px] font-bold">Check your inbox</h1>
          <p className="mt-2 text-[14px] text-[#5c5668]">
            If <span className="font-medium text-[#16121f]">{email}</span> has an account,
            we&apos;ve sent a link to set a new password. It expires in 30 minutes.
          </p>
          <Link
            href="/admin/reset-password?token=demo"
            className="mt-6 flex h-11 items-center justify-center rounded-xl border border-dashed border-[#c3b0fa] bg-[#faf8ff] text-sm text-[#3f2b85]"
          >
            Prototype: open the reset link
          </Link>
          <button
            type="button"
            onClick={() => setState("idle")}
            className="text-brand mt-6 text-sm font-medium hover:underline"
          >
            Use a different email
          </button>
        </div>
      ) : (
        <>
          <h1 className="font-display mt-6 text-[20px] font-bold">Reset your password</h1>
          <p className="mt-1 text-[14px] text-[#5c5668]">
            Enter your work email and we&apos;ll send you a reset link.
          </p>
          <form onSubmit={submit} noValidate className="mt-6 space-y-5">
            <div>
              <label htmlFor="reset-email" className="text-sm font-medium text-[#3b3546]">
                Email
              </label>
              <input
                id="reset-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={!!error}
                className={cn(adminField, "mt-1.5")}
              />
              {error && (
                <p role="alert" className="mt-1.5 text-sm text-red-600">
                  {error}
                </p>
              )}
            </div>
            <button
              type="submit"
              disabled={state === "sending"}
              className="bg-brand flex h-12 w-full items-center justify-center gap-2 rounded-xl text-[14px] font-medium text-white hover:bg-[#6a3ee6] disabled:opacity-70"
            >
              {state === "sending" && <Loader2 className="size-4 animate-spin" />}
              Send reset link
            </button>
          </form>
        </>
      )}
    </>
  );
}
