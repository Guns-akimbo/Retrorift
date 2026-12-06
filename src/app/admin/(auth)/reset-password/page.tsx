import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthLayout } from "@/components/admin/auth-layout";
import { ResetPasswordForm } from "@/components/admin/partners/reset-password-form";

export const metadata: Metadata = { title: "Set a new password" };

export default function ResetPasswordPage() {
  return (
    <AuthLayout>
      <Suspense>
        <ResetPasswordForm />
      </Suspense>
    </AuthLayout>
  );
}
