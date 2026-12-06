import type { Metadata } from "next";
import { RequirePermission } from "@/components/admin/admin-shell";
import { CollectionEditor } from "@/components/admin/collections/collection-editor";

export const metadata: Metadata = { title: "New collection" };

export default function NewCollectionPage() {
  return (
    <RequirePermission permission="collections:manage">
      <CollectionEditor />
    </RequirePermission>
  );
}
