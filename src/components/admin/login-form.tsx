"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2 } from "lucide-react";
import { PARTNERS } from "@/data/admin";
import { useAdmin } from "@/store/admin";
import { useCatalog } from "@/store/admin-catalog";
import { HOME_FOR, type Role } from "@/lib/permissions";
import { PasswordInput, adminField } from "@/components/admin/password-input";
import { cn } from "@/lib/utils";

const schema = z.object({
  email: z.email("Enter a valid email address"),
  password: z.string().min(8, "Passwords are at least 8 characters"),
});
type Values = z.infer<typeof schema>;

const DEMO: Record<Role, { email: string; name: string; partnerId?: string }> = {
  admin: { email: "admin@retrorift.ng", name: "Amara Johnson" },
  partner: { email: PARTNERS[0].email, name: PARTNERS[0].name, partnerId: PARTNERS[0].id },
};

export function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next");
  const signIn = useAdmin((s) => s.signIn);
  const [role, setRole] = useState<Role>("admin");
  const [blocked, setBlocked] = useState(
    params.get("reason") === "revoked"
      ? "You've been signed out because this partner account no longer has access."
      : "",
  );
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { email: DEMO.admin.email, password: "retrorift" },
  });

  const onSubmit = async ({ email }: Values) => {
    // Prototype: any password of 8+ characters works. The backend replaces this.
    await new Promise((r) => setTimeout(r, 600));
    const demo = DEMO[role];
    if (role === "partner") {
      // Partners sign in with the email on their partner account
      const partner = useCatalog
        .getState()
        .partners.find((p) => p.email.toLowerCase() === email.toLowerCase());
      if (!partner) return setBlocked("No delivery partner account uses that email.");
      if (!partner.access || partner.status === "suspended")
        return setBlocked(
          "This partner account no longer has access. Contact Retrorift if this is a mistake.",
        );
      if (partner.status === "invited")
        return setBlocked("Finish setting up your account from your invite link first.");
      setBlocked("");
      signIn({ email, role, name: partner.name, partnerId: partner.id });
      router.replace(HOME_FOR.partner);
      return;
    }
    signIn({ email, role, name: demo.name, partnerId: demo.partnerId });
    router.replace(next && next.startsWith("/admin") && role === "admin" ? next : HOME_FOR[role]);
  };

  return (
    <>
      <h1 className="font-display mt-10 text-[26px] font-bold">Welcome back</h1>
      <p className="mt-1 text-[14px] text-[#5c5668]">Sign in to the Retrorift back office.</p>

      <div className="mt-6 rounded-xl border border-dashed border-[#c3b0fa] bg-[#faf8ff] p-3">
        <p className="text-xs text-[#5c5668]">Prototype: choose who to sign in as</p>
        <div
          role="radiogroup"
          aria-label="Sign in as"
          className="mt-2 grid grid-cols-2 gap-1 rounded-lg bg-white p-1"
        >
          {(["admin", "partner"] as const).map((r) => (
            <button
              key={r}
              type="button"
              role="radio"
              aria-checked={role === r}
              onClick={() => {
                setRole(r);
                setBlocked("");
                setValue("email", DEMO[r].email);
              }}
              className={cn(
                "h-9 rounded-md text-sm transition-colors",
                role === r
                  ? "bg-brand font-medium text-white"
                  : "text-[#5c5668] hover:bg-[#f7f5fa]",
              )}
            >
              {r === "admin" ? "Admin" : "Delivery partner"}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-5">
        <div>
          <label htmlFor="login-email" className="text-sm font-medium text-[#3b3546]">
            Email
          </label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            className={cn(adminField, "mt-1.5")}
            {...register("email")}
          />
          {errors.email && (
            <p role="alert" className="mt-1.5 text-sm text-red-600">
              {errors.email.message}
            </p>
          )}
        </div>
        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="login-password" className="text-sm font-medium text-[#3b3546]">
              Password
            </label>
            <Link href="/admin/forgot-password" className="text-brand text-sm hover:underline">
              Forgot password?
            </Link>
          </div>
          <PasswordInput
            id="login-password"
            autoComplete="current-password"
            placeholder="At least 8 characters"
            aria-invalid={!!errors.password}
            className="mt-1.5"
            {...register("password")}
          />
          {errors.password && (
            <p role="alert" className="mt-1.5 text-sm text-red-600">
              {errors.password.message}
            </p>
          )}
        </div>
        {blocked && (
          <p role="alert" className="rounded-xl bg-[#fdecec] px-3.5 py-2.5 text-sm text-[#b42318]">
            {blocked}
          </p>
        )}
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-brand flex h-12 w-full items-center justify-center gap-2 rounded-xl text-[14px] font-medium text-white transition-colors hover:bg-[#6a3ee6] disabled:opacity-70"
        >
          {isSubmitting && <Loader2 className="size-4 animate-spin" />}
          Sign in
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-[#5c5668]">
        Delivery partner with an invite?{" "}
        <Link href="/admin/join" className="text-brand font-medium hover:underline">
          Set up your account
        </Link>
      </p>
    </>
  );
}
