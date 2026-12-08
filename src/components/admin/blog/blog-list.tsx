"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { formatPostDate } from "@/data/blog";
import {
  BLOG_LANGS,
  LANG_NAMES,
  translationState,
  useAdminBlog,
  type AdminPost,
} from "@/store/admin-blog";
import { useHydrated } from "@/hooks/use-hydrated";
import { AdminBody, AdminHeader } from "@/components/admin/admin-header";
import { ConfirmDialog } from "@/components/admin/confirm-dialog";
import {
  Badge,
  EmptyState,
  Pagination,
  SearchInput,
  Segmented,
  usePagination,
} from "@/components/admin/ui";
import { SummaryChips, Thumb } from "@/components/admin/products/shared";

type TranslationFilter = "all" | "missing" | "review";

const needs = (p: AdminPost, filter: TranslationFilter) =>
  filter === "all" ||
  BLOG_LANGS.some((lang) => {
    const s = translationState(p, p.translations[lang]);
    return filter === "missing"
      ? s.status === "missing"
      : s.status !== "missing" && s.tone !== "success";
  });

/** Every blog post with its publish state and how far each translation has got. */
export function BlogList() {
  const hydrated = useHydrated();
  const router = useRouter();
  const posts = useAdminBlog((s) => s.posts);
  const removePost = useAdminBlog((s) => s.removePost);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"all" | "published" | "draft">("all");
  const [translations, setTranslations] = useState<TranslationFilter>("all");
  const [deleting, setDeleting] = useState<AdminPost | null>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...posts]
      .sort((a, b) => b.date.localeCompare(a.date))
      .filter(
        (p) =>
          (!q || p.title.toLowerCase().includes(q) || p.slug.includes(q)) &&
          (status === "all" || p.status === status) &&
          needs(p, translations),
      );
  }, [posts, query, status, translations]);

  const pager = usePagination(results, 10, `${query}|${status}|${translations}`);

  if (!hydrated) return <AdminHeader title="Blog" />;

  const newButton = (
    <Link
      href="/admin/blog/new"
      className="bg-brand inline-flex h-11 items-center gap-2 rounded-xl px-4 text-sm font-medium text-white hover:bg-[#6a3ee6]"
    >
      <Plus className="size-4" /> New post
    </Link>
  );
  const edit = (p: AdminPost) => router.push(`/admin/blog/${p.slug}`);
  const filtered = !!query || status !== "all" || translations !== "all";

  const translationBadges = (p: AdminPost) =>
    BLOG_LANGS.map((lang) => {
      const s = translationState(p, p.translations[lang]);
      return (
        <span key={lang} className="inline-flex items-center gap-1.5" title={s.label}>
          <span className="w-6 text-xs font-medium text-[#9b95ab] uppercase">{lang}</span>
          <Badge tone={s.tone}>{s.englishChanged ? "English changed" : s.label}</Badge>
        </span>
      );
    });

  return (
    <>
      <AdminHeader
        title="Blog"
        description={`${posts.length} posts · ${posts.filter((p) => p.status === "published").length} published`}
        actions={newButton}
      />
      <AdminBody>
        <SummaryChips
          items={[
            {
              label: "All posts",
              value: posts.length,
              active: translations === "all",
              onClick: () => setTranslations("all"),
            },
            {
              label: "Missing a translation",
              value: posts.filter((p) => needs(p, "missing")).length,
              tone: "text-[#b42318]",
              active: translations === "missing",
              onClick: () => setTranslations("missing"),
            },
            {
              label: "Needs review",
              value: posts.filter((p) => needs(p, "review")).length,
              tone: "text-[#8a6100]",
              active: translations === "review",
              onClick: () => setTranslations("review"),
            },
          ]}
        />
        <div className="mt-4 flex flex-col gap-3 lg:flex-row">
          <SearchInput
            value={query}
            onChange={setQuery}
            placeholder="Search posts"
            className="flex-1"
          />
          <Segmented
            label="Status"
            value={status}
            onChange={setStatus}
            className="lg:w-[300px]"
            options={[
              { id: "all", label: "All" },
              { id: "published", label: "Published" },
              { id: "draft", label: "Draft" },
            ]}
          />
        </div>

        <div className="mt-4">
          {results.length === 0 ? (
            <EmptyState
              title={filtered ? "No posts match these filters" : "No blog posts yet"}
              body={
                filtered
                  ? "Try a different search or clear the filters."
                  : "Write your first post. You can add French and Spanish versions afterwards."
              }
              action={!filtered && newButton}
            />
          ) : (
            <div className="overflow-hidden rounded-2xl border border-[#ede9f3] bg-white">
              <table className="hidden w-full text-left text-sm lg:table">
                <thead className="bg-[#fbfafd] text-xs text-[#9b95ab]">
                  <tr>
                    <th className="px-5 py-3 font-medium">Post</th>
                    <th className="px-3 py-3 font-medium">Status</th>
                    <th className="px-3 py-3 font-medium">Date</th>
                    <th className="px-3 py-3 font-medium">Translations</th>
                    <th className="w-24 px-3 py-3" />
                  </tr>
                </thead>
                <tbody>
                  {pager.pageItems.map((p) => (
                    <tr
                      key={p.slug}
                      onClick={() => edit(p)}
                      className="group cursor-pointer border-t border-[#f3f0f7] hover:bg-[#fbfafd]"
                    >
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <Thumb src={p.image} />
                          <div className="min-w-0">
                            <p className="group-hover:text-brand line-clamp-1 font-medium">
                              {p.title || "Untitled post"}
                            </p>
                            <p className="truncate text-xs text-[#9b95ab]">/blog/{p.slug}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3">
                        <Badge tone={p.status === "published" ? "success" : "neutral"}>
                          {p.status === "published" ? "Published" : "Draft"}
                        </Badge>
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap text-[#5c5668]">
                        {formatPostDate(p.date)}
                      </td>
                      <td className="px-3 py-3">
                        <div className="flex flex-col gap-1.5">{translationBadges(p)}</div>
                      </td>
                      <td className="px-3 py-3" onClick={(e) => e.stopPropagation()}>
                        <div className="flex justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => edit(p)}
                            aria-label={`Edit ${p.title}`}
                            className="grid size-9 place-items-center rounded-lg text-[#5c5668] hover:bg-[#f3f0f7] hover:text-[#16121f]"
                          >
                            <Pencil className="size-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleting(p)}
                            aria-label={`Delete ${p.title}`}
                            className="grid size-9 place-items-center rounded-lg text-[#5c5668] hover:bg-[#fdecec] hover:text-red-600"
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <ul className="divide-y divide-[#f3f0f7] lg:hidden">
                {pager.pageItems.map((p) => (
                  <li key={p.slug} className="flex items-start gap-3 px-4 py-3">
                    <Link
                      href={`/admin/blog/${p.slug}`}
                      className="flex min-w-0 flex-1 items-start gap-3"
                    >
                      <Thumb src={p.image} size={56} />
                      <div className="min-w-0">
                        <p className="line-clamp-2 text-sm font-medium">
                          {p.title || "Untitled post"}
                        </p>
                        <p className="mt-0.5 text-xs text-[#5c5668]">
                          {formatPostDate(p.date)}
                          {p.status === "draft" && " · Draft"}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1.5">
                          {translationBadges(p)}
                        </div>
                      </div>
                    </Link>
                    <button
                      type="button"
                      onClick={() => setDeleting(p)}
                      aria-label={`Delete ${p.title}`}
                      className="grid size-8 shrink-0 place-items-center rounded-lg text-[#9b95ab] hover:text-red-600"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <Pagination {...pager} noun="posts" />
        <p className="mt-6 text-xs text-[#9b95ab]">
          {BLOG_LANGS.map((l) => LANG_NAMES[l]).join(" and ")} readers see the English version, with
          a short note, until a translation is marked Reviewed.
        </p>
      </AdminBody>

      <ConfirmDialog
        open={!!deleting}
        tone="danger"
        title={`Delete "${deleting?.title ?? "post"}"?`}
        body="The post and its translations are removed from the blog. This can't be undone."
        confirmLabel="Delete post"
        onConfirm={() => {
          if (!deleting) return;
          removePost(deleting.slug);
          toast.success(`"${deleting.title}" deleted`);
        }}
        onClose={() => setDeleting(null)}
      />
    </>
  );
}
