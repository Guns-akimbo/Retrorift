import type { Metadata } from "next";
import { RequirePermission } from "@/components/admin/admin-shell";
import { ComingNext } from "@/components/admin/coming-next";

export const metadata: Metadata = { title: "Retail products" };

export default function Page() {
  return (
    <RequirePermission permission="products:manage">
      <ComingNext
        title="Retail products"
        items={[
          "Product list with stock, price and status",
          "Add a product and edit an existing one",
          "Delete with confirmation",
        ]}
      />
    </RequirePermission>
  );
}
