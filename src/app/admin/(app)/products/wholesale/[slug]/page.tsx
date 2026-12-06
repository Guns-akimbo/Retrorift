import type { Metadata } from "next";
import { RequirePermission } from "@/components/admin/admin-shell";
import { WholesaleEditor } from "@/components/admin/products/wholesale-editor";

export const metadata: Metadata = { title: "Edit wholesale product" };

export default async function EditWholesaleProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <RequirePermission permission="products:manage">
      <WholesaleEditor slug={slug} />
    </RequirePermission>
  );
}
