import type { Metadata } from "next";
import { RequirePermission } from "@/components/admin/admin-shell";
import { ComingNext } from "@/components/admin/coming-next";

export const metadata: Metadata = { title: "Settings" };

export default function Page() {
  return (
    <RequirePermission permission="settings:partner">
      <ComingNext
        title="Settings"
        items={[
          "Company profile, contact and coverage",
          "Change password",
          "Request account closure",
        ]}
      />
    </RequirePermission>
  );
}
