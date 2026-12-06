import type { Metadata } from "next";
import { RequirePermission } from "@/components/admin/admin-shell";
import { RetailList } from "@/components/admin/products/retail-list";

export const metadata: Metadata = { title: "Retail products" };

export default function RetailProductsPage() {
  return (
    <RequirePermission permission="products:manage">
      <RetailList />
    </RequirePermission>
  );
}
