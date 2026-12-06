import type { Metadata } from "next";
import Link from "next/link";
import { AuthLayout } from "@/components/admin/auth-layout";

export const metadata: Metadata = { title: "Set up your account" };

// CONFIRM: the full invite flow (create password, company details, coverage) is the next pass.
export default function JoinPage() {
  return (
    <AuthLayout>
      <h1 className="font-display mt-10 text-[28px] font-bold">Partner account set-up</h1>
      <p className="mt-2 text-[15px] text-[#56565f]">
        The invite flow (create a password, add company details and delivery coverage) is coming in
        the next build pass.
      </p>
      <Link
        href="/admin/login"
        className="text-brand mt-6 inline-block text-sm font-medium hover:underline"
      >
        Back to sign in
      </Link>
    </AuthLayout>
  );
}
