import type { Metadata } from "next";
import { RequirePermission } from "@/components/admin/admin-shell";
import { BlogEditor } from "@/components/admin/blog/blog-editor";

type Params = { params: Promise<{ slug: string }> };

export const metadata: Metadata = { title: "Edit post" };

export default async function EditBlogPostPage({ params }: Params) {
  const { slug } = await params;
  return (
    <RequirePermission permission="blog:manage">
      <BlogEditor slug={slug} />
    </RequirePermission>
  );
}
