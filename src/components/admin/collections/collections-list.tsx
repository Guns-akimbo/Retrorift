"use client";

import Image from "@/components/ui/img";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useCatalog, type AdminCollection } from "@/store/admin-catalog";
import { useHydrated } from "@/hooks/use-hydrated";
import { AdminBody, AdminHeader } from "@/components/admin/admin-header";
import { Badge, EmptyState, SearchInput } from "@/components/admin/ui";
import { ConfirmDialog } from "@/components/admin/confirm-dialog";

/** All collections as cards; each opens its editor. */
export function CollectionsList() {
  const hydrated = useHydrated();
  const collections = useCatalog((s) => s.collections);
  const retail = useCatalog((s) => s.retail);
  const removeCollection = useCatalog((s) => s.removeCollection);
  const [query, setQuery] = useState("");
  const [deleting, setDeleting] = useState<AdminCollection | null>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return collections.filter(
      (c) => !q || c.label.toLowerCase().includes(q) || c.blurb.toLowerCase().includes(q),
    );
  }, [collections, query]);

  const newButton = (
    <Link
      href="/admin/collections/new"
      className="bg-brand inline-flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-medium text-white hover:bg-[#6a3ee6]"
    >
      <Plus className="size-4" /> New collection
    </Link>
  );

  if (!hydrated) return <AdminHeader title="Collections" />;

  return (
    <>
      <AdminHeader
        title="Collections"
        description={`${collections.length} collections · group products for the shop menu and landing pages`}
        actions={newButton}
      />
      <AdminBody>
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search collections"
          className="max-w-[420px]"
        />

        {results.length === 0 ? (
          <div className="mt-5">
            <EmptyState
              title={query ? "No collections match that search" : "No collections yet"}
              body={
                query
                  ? "Try a different name."
                  : "Create one to group products together in the shop."
              }
              action={!query && newButton}
            />
          </div>
        ) : (
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((c) => {
              const products = c.productSlugs
                .map((slug) => retail.find((p) => p.slug === slug))
                .filter((p): p is NonNullable<typeof p> => !!p);
              return (
                <li
                  key={c.id}
                  className="group relative overflow-hidden rounded-2xl border border-[#ececef] bg-white transition-shadow hover:shadow-[0_12px_32px_-16px_rgba(18,18,20,0.25)]"
                >
                  <Link href={`/admin/collections/${c.id}`} className="block">
                    <div className="relative aspect-[16/9] bg-[#f1ebff]">
                      {c.image && (
                        <Image
                          src={c.image}
                          alt=""
                          fill
                          sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 100vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          unoptimized={c.image.startsWith("blob:")}
                        />
                      )}
                      <span className="absolute top-3 left-3">
                        <Badge tone={c.status === "published" ? "success" : "neutral"}>
                          {c.status === "published" ? "Published" : "Draft"}
                        </Badge>
                      </span>
                    </div>
                    <div className="p-4 pr-14">
                      <h2 className="truncate text-base font-medium">{c.label}</h2>
                      <p className="mt-0.5 line-clamp-2 min-h-10 text-sm text-[#56565f]">
                        {c.blurb || "No description"}
                      </p>
                      <div className="mt-3 flex items-center gap-3">
                        <div className="flex -space-x-2">
                          {products.slice(0, 4).map((p) => (
                            <span
                              key={p.slug}
                              className="relative size-8 overflow-hidden rounded-full bg-[#f6f6f8] ring-2 ring-white"
                            >
                              {p.images[0] && (
                                <Image
                                  src={p.images[0]}
                                  alt=""
                                  fill
                                  sizes="32px"
                                  className="object-cover"
                                  unoptimized={p.images[0].startsWith("blob:")}
                                />
                              )}
                            </span>
                          ))}
                        </div>
                        <span className="text-xs text-[#56565f]">
                          {products.length} {products.length === 1 ? "product" : "products"}
                        </span>
                      </div>
                    </div>
                  </Link>
                  <button
                    type="button"
                    onClick={() => setDeleting(c)}
                    aria-label={`Delete ${c.label}`}
                    title="Delete collection"
                    className="absolute right-3 bottom-4 grid size-9 place-items-center rounded-lg text-[#9a9cab] hover:bg-[#fdecec] hover:text-red-600"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </AdminBody>

      <ConfirmDialog
        open={!!deleting}
        tone="danger"
        title={`Delete "${deleting?.label ?? ""}"?`}
        body="The collection disappears from the shop menu. Its products stay in the catalogue."
        confirmLabel="Delete collection"
        onConfirm={() => {
          if (!deleting) return;
          removeCollection(deleting.id);
          toast.success(`"${deleting.label}" deleted`);
        }}
        onClose={() => setDeleting(null)}
      />
    </>
  );
}
