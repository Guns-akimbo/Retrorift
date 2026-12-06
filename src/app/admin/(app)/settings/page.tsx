import type { Metadata } from "next";
import { RequirePermission } from "@/components/admin/admin-shell";
import { ComingNext } from "@/components/admin/coming-next";

export const metadata: Metadata = { title: "Settings" };

export default function Page() {
  return (
    <RequirePermission permission="settings:store">
      <ComingNext title="Settings" items={["Store details, delivery fees and team members"]} />
    </RequirePermission>
  );
}
