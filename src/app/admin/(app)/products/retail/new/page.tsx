import type { Metadata } from "next";
import { RequirePermission } from "@/components/admin/admin-shell";
import { RetailEditor } from "@/components/admin/products/retail-editor";

export const metadata: Metadata = { title: "New retail product" };

export default function NewRetailProductPage() {
  return (
    <RequirePermission permission="products:manage">
      <RetailEditor />
    </RequirePermission>
  );
}
