import type { Metadata } from "next";
import { RequirePermission } from "@/components/admin/admin-shell";
import { BlogList } from "@/components/admin/blog/blog-list";

export const metadata: Metadata = { title: "Blog" };

export default function AdminBlogPage() {
  return (
    <RequirePermission permission="blog:manage">
      <BlogList />
    </RequirePermission>
  );
}
