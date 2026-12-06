import type { Metadata } from "next";
import { RequirePermission } from "@/components/admin/admin-shell";
import { ComingNext } from "@/components/admin/coming-next";

export const metadata: Metadata = { title: "Wholesale products" };

export default function Page() {
  return (
    <RequirePermission permission="products:manage">
      <ComingNext
        title="Wholesale products"
        items={[
          "Wholesale list with MOQ and tier prices",
          "Add, edit, and copy a product to retail",
        ]}
      />
    </RequirePermission>
  );
}
