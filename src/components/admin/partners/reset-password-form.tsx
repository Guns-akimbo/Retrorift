"use client";

import Link from "next/link";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { CircleCheck } from "lucide-react";
import { PasswordInput } from "@/components/admin/password-input";
import { Button, Field } from "@/components/admin/ui";

/** Lands from the reset email; sets a new password for an admin or a delivery partner. */
export function ResetPasswordForm() {
  const token = useSearchParams().get("token");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<{ password?: string; confirm?: string }>({});
  const [state, setState] = useState<"idle" | "saving" | "done">("idle");

  const strength = [
    password.length >= 8,
    /[A-Z]/.test(password) && /[a-z]/.test(password),
    /\d/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ].filter(Boolean).length;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (password.length < 8) next.password = "Use at least 8 characters";
    else if (confirm !== password) next.confirm = "The passwords don't match";
    setErrors(next);
    if (Object.keys(next).length) return;
    setState("saving");
    await new Promise((r) => setTimeout(r, 700)); // CONFIRM: backend checks the token and saves
    setState("done");
  };

  if (state === "done") {
    return (
      <div className="mt-10" aria-live="polite">
        <span className="grid size-12 place-items-center rounded-full bg-[#e8f8ee] text-[#1f7a3a]">
          <CircleCheck className="size-6" />
        </span>
        <h1 className="font-display mt-5 text-[20px] font-bold">Password updated</h1>
        <p className="mt-2 text-[14px] text-[#5c5668]">Sign in with your new password.</p>
        <Link
          href="/admin/login"
          className="bg-brand mt-6 flex h-12 w-full items-center justify-center rounded-xl text-[14px] font-medium text-white hover:bg-[#6a3ee6]"
        >
          Go to sign in
        </Link>
      </div>
    );
  }

  return (
    <>
      <h1 className="font-display mt-10 text-[20px] font-bold">Set a new password</h1>
      <p className="mt-1 text-[14px] text-[#5c5668]">
        Choose something you haven&apos;t used here before.
      </p>
      {!token && (
        <p className="mt-4 rounded-xl bg-[#fffaf0] px-3 py-2 text-xs text-[#8a6100]">
          Prototype: no reset token in the link, so any new password is accepted.
        </p>
      )}
      <form onSubmit={submit} noValidate className="mt-6 space-y-5">
        <Field label="New password" htmlFor="reset-new" error={errors.password}>
          <PasswordInput
            id="reset-new"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-invalid={!!errors.password}
          />
          <div className="mt-2 flex gap-1" aria-hidden>
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className={`h-1 flex-1 rounded-full ${i < strength ? (strength < 2 ? "bg-red-500" : strength < 4 ? "bg-[#f0b400]" : "bg-[#2fb160]") : "bg-[#ede9f3]"}`}
              />
            ))}
          </div>
          <p className="mt-1 text-xs text-[#9b95ab]">
            {password
              ? ["Too weak", "Weak", "Okay", "Good", "Strong"][strength]
              : "Mix letters, numbers and a symbol for a strong password."}
          </p>
        </Field>
        <Field label="Confirm new password" htmlFor="reset-confirm" error={errors.confirm}>
          <PasswordInput
            id="reset-confirm"
            autoComplete="new-password"
            placeholder="Type it again"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            aria-invalid={!!errors.confirm}
          />
        </Field>
        <Button type="submit" loading={state === "saving"} className="h-12 w-full text-[14px]">
          Update password
        </Button>
      </form>
    </>
  );
}
