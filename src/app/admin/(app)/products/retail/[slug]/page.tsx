import type { Metadata } from "next";
import { RequirePermission } from "@/components/admin/admin-shell";
import { RetailEditor } from "@/components/admin/products/retail-editor";

export const metadata: Metadata = { title: "Edit retail product" };

export default async function EditRetailProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <RequirePermission permission="products:manage">
      <RetailEditor slug={slug} />
    </RequirePermission>
  );
}
