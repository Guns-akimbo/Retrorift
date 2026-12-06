import type { Metadata } from "next";
import { RequirePermission } from "@/components/admin/admin-shell";
import { Overview } from "@/components/admin/overview";

export const metadata: Metadata = { title: "Overview" };

export default function AdminOverviewPage() {
  return (
    <RequirePermission permission="overview:view">
      <Overview />
    </RequirePermission>
  );
}
