import type { Metadata } from "next";
import { RequirePermission } from "@/components/admin/admin-shell";
import { WholesaleEditor } from "@/components/admin/products/wholesale-editor";

export const metadata: Metadata = { title: "New wholesale product" };

export default function NewWholesaleProductPage() {
  return (
    <RequirePermission permission="products:manage">
      <WholesaleEditor />
    </RequirePermission>
  );
}
