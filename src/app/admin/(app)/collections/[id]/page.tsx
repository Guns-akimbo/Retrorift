import type { Metadata } from "next";
import { RequirePermission } from "@/components/admin/admin-shell";
import { CollectionEditor } from "@/components/admin/collections/collection-editor";

type Params = { params: Promise<{ id: string }> };

export const metadata: Metadata = { title: "Edit collection" };

export default async function EditCollectionPage({ params }: Params) {
  const { id } = await params;
  return (
    <RequirePermission permission="collections:manage">
      <CollectionEditor id={id} />
    </RequirePermission>
  );
}
