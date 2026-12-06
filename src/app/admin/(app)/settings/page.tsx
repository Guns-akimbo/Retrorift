import type { Metadata } from "next";
import { RequirePermission } from "@/components/admin/admin-shell";
import { SettingsPage } from "@/components/admin/settings/settings-page";

export const metadata: Metadata = { title: "Settings" };

export default function Page() {
  return (
    <RequirePermission permission="settings:store">
      <SettingsPage />
    </RequirePermission>
  );
}
