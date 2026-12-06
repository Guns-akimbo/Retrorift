import type { Metadata } from "next";
import { RequirePermission } from "@/components/admin/admin-shell";
import { CollectionsList } from "@/components/admin/collections/collections-list";

export const metadata: Metadata = { title: "Collections" };

export default function CollectionsPage() {
  return (
    <RequirePermission permission="collections:manage">
      <CollectionsList />
    </RequirePermission>
  );
}
