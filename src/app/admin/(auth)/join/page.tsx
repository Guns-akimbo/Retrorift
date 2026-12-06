import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthLayout } from "@/components/admin/auth-layout";
import { JoinFlow } from "@/components/admin/partners/join-flow";

export const metadata: Metadata = { title: "Set up your account" };

export default function JoinPage() {
  return (
    <AuthLayout>
      <Suspense>
        <JoinFlow />
      </Suspense>
    </AuthLayout>
  );
}
