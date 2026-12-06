import type { Metadata } from "next";
import { RequirePermission } from "@/components/admin/admin-shell";
import { ComingNext } from "@/components/admin/coming-next";

export const metadata: Metadata = { title: "Collections" };

export default function Page() {
  return (
    <RequirePermission permission="collections:manage">
      <ComingNext
        title="Collections"
        items={[
          "Collections with cover image and product count",
          "Create a collection and pick its products",
        ]}
      />
    </RequirePermission>
  );
}
