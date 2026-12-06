import type { Metadata } from "next";
import { RequirePermission } from "@/components/admin/admin-shell";
import { WholesaleList } from "@/components/admin/products/wholesale-list";

export const metadata: Metadata = { title: "Wholesale products" };

export default function WholesaleProductsPage() {
  return (
    <RequirePermission permission="products:manage">
      <WholesaleList />
    </RequirePermission>
  );
}
