import type { Metadata } from "next";
import { RequirePermission } from "@/components/admin/admin-shell";
import { BlogEditor } from "@/components/admin/blog/blog-editor";

export const metadata: Metadata = { title: "New post" };

export default function NewBlogPostPage() {
  return (
    <RequirePermission permission="blog:manage">
      <BlogEditor />
    </RequirePermission>
  );
}
