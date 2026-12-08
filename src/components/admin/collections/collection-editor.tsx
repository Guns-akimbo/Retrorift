"use client";

import Image from "@/components/ui/img";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowLeft, ArrowUp, Check, X } from "lucide-react";
import { toast } from "sonner";
import { CATEGORIES } from "@/data/catalog";
import { formatNaira } from "@/data/catalog";
import { uniqueSlug, useCatalog, type AdminCollection } from "@/store/admin-catalog";
import { useHydrated } from "@/hooks/use-hydrated";
import { AdminBody, Panel } from "@/components/admin/admin-header";
import { ConfirmDialog } from "@/components/admin/confirm-dialog";
import {
  Badge,
  Field,
  ImageUploader,
  SaveBar,
  SearchInput,
  Segmented,
  TextArea,
  TextInput,
} from "@/components/admin/ui";
import { cn } from "@/lib/utils";

const EMPTY: AdminCollection = {
  id: "",
  label: "",
  blurb: "",
  image: "",
  productSlugs: [],
  status: "draft",
};

/** Create or edit a collection. `id` undefined = new collection. */
export function CollectionEditor({ id }: { id?: string }) {
  const hydrated = useHydrated();
  const collections = useCatalog((s) => s.collections);
  if (!hydrated) return <div className="min-h-[60vh]" />;
  const existing = id ? collections.find((c) => c.id === id) : undefined;
  if (id && !existing) {
    return (
      <AdminBody>
        <BackLink />
        <div className="mt-16 text-center">
          <p className="text-lg">We couldn&apos;t find that collection.</p>
          <p className="mt-1 text-sm text-[#5c5668]">It may have been deleted.</p>
        </div>
      </AdminBody>
    );
  }
  return <EditorForm key={id ?? "new"} initial={existing ?? EMPTY} isNew={!existing} />;
}

function BackLink() {
  return (
    <Link
      href="/admin/collections"
      className="inline-flex items-center gap-1.5 text-sm text-[#5c5668] hover:text-[#16121f]"
    >
      <ArrowLeft className="size-4" /> Collections
    </Link>
  );
}

function EditorForm({ initial, isNew }: { initial: AdminCollection; isNew: boolean }) {
  const router = useRouter();
  const retail = useCatalog((s) => s.retail);
  const collections = useCatalog((s) => s.collections);
  const saveCollection = useCatalog((s) => s.saveCollection);
  // Drop products that were deleted since, so counts, checks and reordering only see real ones
  const [base] = useState<AdminCollection>(() => ({
    ...initial,
    productSlugs: initial.productSlugs.filter((slug) => retail.some((p) => p.slug === slug)),
  }));
  const [draft, setDraft] = useState<AdminCollection>(base);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");
  const [errors, setErrors] = useState<{ label?: string; products?: string }>({});
  const [saving, setSaving] = useState(false);
  const [discarding, setDiscarding] = useState(false);

  const dirty = JSON.stringify(draft) !== JSON.stringify(base);
  const set = (patch: Partial<AdminCollection>) => setDraft((d) => ({ ...d, ...patch }));
  const selected = draft.productSlugs
    .map((slug) => retail.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => !!p);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return retail.filter(
      (p) =>
        (category === "all" || p.category === category) && (!q || p.name.toLowerCase().includes(q)),
    );
  }, [retail, query, category]);

  const toggle = (slug: string) =>
    set({
      productSlugs: draft.productSlugs.includes(slug)
        ? draft.productSlugs.filter((s) => s !== slug)
        : [...draft.productSlugs, slug],
    });
  const move = (index: number, by: -1 | 1) => {
    const next = [...draft.productSlugs];
    const target = index + by;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    set({ productSlugs: next });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = {
      label: draft.label.trim() ? undefined : "Give the collection a name",
      products: draft.productSlugs.length ? undefined : "Pick at least one product",
    };
    setErrors(nextErrors);
    if (nextErrors.label || nextErrors.products) {
      toast.error("Check the highlighted fields");
      return;
    }
    setSaving(true);
    await new Promise((r) => setTimeout(r, 400));
    const id = isNew
      ? uniqueSlug(
          draft.label,
          collections.map((c) => c.id),
        )
      : draft.id;
    saveCollection({ ...draft, id, label: draft.label.trim(), blurb: draft.blurb.trim() });
    toast.success(isNew ? `"${draft.label.trim()}" created` : "Collection saved");
    router.push("/admin/collections");
  };

  const cancel = () => (dirty ? setDiscarding(true) : router.push("/admin/collections"));

  return (
    <form onSubmit={submit} noValidate className="px-4 pt-6 md:px-8 md:pt-8">
      <BackLink />
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <h1 className="font-display text-[20px] leading-tight font-bold md:text-[26px]">
          {isNew ? "New collection" : initial.label}
        </h1>
        {!isNew && (
          <Badge tone={initial.status === "published" ? "success" : "neutral"}>
            {initial.status === "published" ? "Published" : "Draft"}
          </Badge>
        )}
      </div>

      <div className="mt-6 grid gap-4 pb-2 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 space-y-4">
          <Panel title="Details">
            <div className="space-y-4 px-5 pt-4 pb-5">
              <Field label="Name" htmlFor="col-name" error={errors.label}>
                <TextInput
                  id="col-name"
                  value={draft.label}
                  onChange={(e) => set({ label: e.target.value })}
                  placeholder="e.g. December Collection"
                  aria-invalid={!!errors.label}
                />
              </Field>
              <Field
                label="Description"
                htmlFor="col-blurb"
                optional
                hint="One or two lines shown under the name in the shop menu."
              >
                <TextArea
                  id="col-blurb"
                  value={draft.blurb}
                  onChange={(e) => set({ blurb: e.target.value })}
                  placeholder="What ties these pieces together?"
                  className="min-h-[80px]"
                />
              </Field>
              <Field label="Cover image" hint="Wide images (16:9) look best.">
                <ImageUploader
                  images={draft.image ? [draft.image] : []}
                  onChange={(imgs) => set({ image: imgs[0] ?? "" })}
                  max={1}
                />
              </Field>
              <Field label="Visibility">
                <Segmented
                  label="Visibility"
                  value={draft.status}
                  onChange={(status) => set({ status })}
                  options={[
                    { id: "published", label: "Published" },
                    { id: "draft", label: "Draft" },
                  ]}
                  className="max-w-[320px]"
                />
              </Field>
            </div>
          </Panel>

          <Panel
            title="Products"
            action={
              <span className="text-sm text-[#5c5668]">{draft.productSlugs.length} selected</span>
            }
          >
            <div className="px-5 pt-4 pb-5">
              {errors.products && (
                <p role="alert" className="mb-3 text-sm text-red-600">
                  {errors.products}
                </p>
              )}
              <div className="flex flex-col gap-2 sm:flex-row">
                <SearchInput
                  value={query}
                  onChange={setQuery}
                  placeholder="Search products"
                  className="flex-1"
                />
                <Segmented
                  label="Category"
                  value={category}
                  onChange={setCategory}
                  options={[
                    { id: "all", label: "All" },
                    ...CATEGORIES.map((c) => ({ id: c.id as string, label: c.label })),
                  ]}
                />
              </div>
              <ul className="mt-3 max-h-[380px] divide-y divide-[#f3f0f7] overflow-y-auto rounded-xl border border-[#ede9f3]">
                {results.length === 0 && (
                  <li className="py-10 text-center text-sm text-[#9b95ab]">No products match.</li>
                )}
                {results.map((p) => {
                  const on = draft.productSlugs.includes(p.slug);
                  return (
                    <li key={p.slug}>
                      <button
                        type="button"
                        aria-pressed={on}
                        onClick={() => toggle(p.slug)}
                        className={cn(
                          "flex w-full items-center gap-3 px-3 py-2.5 text-left transition-colors",
                          on ? "bg-[#faf8ff]" : "hover:bg-[#fbfafd]",
                        )}
                      >
                        <span
                          className={cn(
                            "grid size-5 shrink-0 place-items-center rounded-md border",
                            on ? "border-brand bg-brand text-white" : "border-[#cdc7d9] bg-white",
                          )}
                        >
                          {on && <Check className="size-3.5" />}
                        </span>
                        <span className="relative size-10 shrink-0 overflow-hidden rounded-lg bg-[#f7f5fa]">
                          {p.images[0] && (
                            <Image
                              src={p.images[0]}
                              alt=""
                              fill
                              sizes="40px"
                              className="object-cover"
                              unoptimized={p.images[0].startsWith("blob:")}
                            />
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm">{p.name}</span>
                          <span className="text-xs text-[#9b95ab] capitalize">
                            {p.category} · {formatNaira(p.price)}
                          </span>
                        </span>
                        {p.status === "draft" && <Badge>Draft</Badge>}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Panel>
        </div>

        <div className="min-w-0 space-y-4 xl:sticky xl:top-6 xl:self-start">
          <Panel title="Preview">
            <div className="px-5 pt-4 pb-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#f1ebff]">
                {draft.image ? (
                  <Image
                    src={draft.image}
                    alt=""
                    fill
                    sizes="300px"
                    className="object-cover"
                    unoptimized={draft.image.startsWith("blob:")}
                  />
                ) : (
                  <span className="absolute inset-0 grid place-items-center text-sm text-[#9b95ab]">
                    Add a cover image
                  </span>
                )}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 pt-12 text-white">
                  <p className="font-display text-lg leading-tight font-bold">
                    {draft.label || "Collection name"}
                  </p>
                  {draft.blurb && (
                    <p className="mt-1 line-clamp-2 text-xs text-white/80">{draft.blurb}</p>
                  )}
                  <p className="mt-2 text-xs text-white/80">
                    Shop {draft.productSlugs.length} pieces →
                  </p>
                </div>
              </div>
              <p className="mt-2 text-xs text-[#9b95ab]">How the tile appears in the Shop menu.</p>
            </div>
          </Panel>

          <Panel title={`Selected (${selected.length})`}>
            <div className="px-5 pt-3 pb-5">
              {selected.length === 0 ? (
                <p className="py-6 text-center text-sm text-[#9b95ab]">
                  Pick products from the list.
                </p>
              ) : (
                <ol className="space-y-1.5">
                  {selected.map((p, i) => (
                    <li
                      key={p.slug}
                      className="flex items-center gap-2 rounded-lg border border-[#f3f0f7] p-1.5"
                    >
                      <span className="w-5 text-center text-xs text-[#9b95ab] tabular-nums">
                        {i + 1}
                      </span>
                      <span className="relative size-8 shrink-0 overflow-hidden rounded-md bg-[#f7f5fa]">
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
                      <span className="min-w-0 flex-1 truncate text-sm">{p.name}</span>
                      <button
                        type="button"
                        onClick={() => move(i, -1)}
                        disabled={i === 0}
                        aria-label={`Move ${p.name} up`}
                        className="grid size-7 place-items-center rounded-md text-[#5c5668] hover:bg-[#f3f0f7] disabled:opacity-30"
                      >
                        <ArrowUp className="size-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => move(i, 1)}
                        disabled={i === selected.length - 1}
                        aria-label={`Move ${p.name} down`}
                        className="grid size-7 place-items-center rounded-md text-[#5c5668] hover:bg-[#f3f0f7] disabled:opacity-30"
                      >
                        <ArrowDown className="size-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggle(p.slug)}
                        aria-label={`Remove ${p.name}`}
                        className="grid size-7 place-items-center rounded-md text-[#9b95ab] hover:bg-[#fdecec] hover:text-red-600"
                      >
                        <X className="size-3.5" />
                      </button>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </Panel>
        </div>
      </div>

      <SaveBar
        dirty={dirty}
        isNew={isNew}
        saving={saving}
        onCancel={cancel}
        saveLabel={isNew ? "Create collection" : "Save changes"}
      />

      <ConfirmDialog
        open={discarding}
        tone="danger"
        title="Discard changes?"
        body="Your edits to this collection will be lost."
        confirmLabel="Discard"
        onConfirm={() => router.push("/admin/collections")}
        onClose={() => setDiscarding(false)}
      />
    </form>
  );
}
