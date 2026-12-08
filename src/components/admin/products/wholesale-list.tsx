"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Copy, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { CATEGORIES, formatNaira } from "@/data/catalog";
import { useCatalog, type AdminWholesaleProduct } from "@/store/admin-catalog";
import { useHydrated } from "@/hooks/use-hydrated";
import { AdminBody, AdminHeader } from "@/components/admin/admin-header";
import { ConfirmDialog } from "@/components/admin/confirm-dialog";
import {
  Badge,
  EmptyState,
  SearchInput,
  Segmented,
  Select,
  Toggle,
  Pagination,
  usePagination,
} from "@/components/admin/ui";
import { CopyToRetailDialog, StockBadge, Thumb, categoryLabel, typeLabel } from "./shared";

export const tierSummary = (p: AdminWholesaleProduct) =>
  p.tierDiscounts.length
    ? p.tierDiscounts.map((t) => `${Math.round(t.discount * 100)}% at ${t.min}+`).join(" · ")
    : "No volume tiers";

export function WholesaleList() {
  const hydrated = useHydrated();
  const router = useRouter();
  const products = useCatalog((s) => s.wholesale);
  const saveWholesale = useCatalog((s) => s.saveWholesale);
  const removeWholesale = useCatalog((s) => s.removeWholesale);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState<"all" | "published" | "draft">("all");
  const [deleting, setDeleting] = useState<AdminWholesaleProduct | null>(null);
  const [copying, setCopying] = useState<AdminWholesaleProduct | null>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) =>
        (!q || p.name.toLowerCase().includes(q)) &&
        (category === "all" || p.category === category) &&
        (status === "all" || p.status === status),
    );
  }, [products, query, category, status]);

  const pager = usePagination(results, 10, `${query}|${category}|${status}`);

  if (!hydrated) return <AdminHeader title="Wholesale products" />;

  const publish = (p: AdminWholesaleProduct, on: boolean) => {
    saveWholesale({ ...p, status: on ? "published" : "draft" });
    toast.success(
      on ? `${p.name} is live for wholesale buyers` : `${p.name} hidden from wholesale`,
    );
  };
  const edit = (p: AdminWholesaleProduct) => router.push(`/admin/products/wholesale/${p.slug}`);
  const iconBtn =
    "grid size-9 place-items-center rounded-lg text-[#5c5668] hover:bg-[#f3f0f7] hover:text-[#16121f]";

  return (
    <>
      <AdminHeader
        title="Wholesale products"
        description={`${products.length} products · minimum order quantities and volume pricing`}
        actions={
          <Link
            href="/admin/products/wholesale/new"
            className="bg-brand inline-flex h-11 items-center gap-2 rounded-xl px-4 text-sm font-medium text-white hover:bg-[#6a3ee6]"
          >
            <Plus className="size-4" /> Add product
          </Link>
        }
      />
      <AdminBody>
        <div className="flex flex-col gap-3 lg:flex-row">
          <SearchInput
            value={query}
            onChange={setQuery}
            placeholder="Search wholesale products"
            className="flex-1"
          />
          <div className="flex gap-3">
            <div className="w-40 shrink-0">
              <Select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                aria-label="Category"
              >
                <option value="all">All categories</option>
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </Select>
            </div>
            <Segmented
              label="Status"
              value={status}
              onChange={setStatus}
              className="flex-1 lg:flex-none"
              options={[
                { id: "all", label: "All" },
                { id: "published", label: "Live" },
                { id: "draft", label: "Draft" },
              ]}
            />
          </div>
        </div>

        <div className="mt-4">
          {results.length === 0 ? (
            <EmptyState
              title={
                products.length ? "No products match these filters" : "No wholesale products yet"
              }
              body={
                products.length
                  ? "Try a different search or clear the filters."
                  : "Add a product with a minimum order and volume pricing."
              }
            />
          ) : (
            <div className="overflow-hidden rounded-2xl border border-[#ede9f3] bg-white">
              <table className="hidden w-full text-left text-sm lg:table">
                <thead className="bg-[#fbfafd] text-xs text-[#9b95ab]">
                  <tr>
                    <th className="px-5 py-3 font-medium">Product</th>
                    <th className="px-3 py-3 font-medium">Price / piece</th>
                    <th className="px-3 py-3 font-medium">MOQ</th>
                    <th className="px-3 py-3 font-medium">Volume pricing</th>
                    <th className="px-3 py-3 font-medium">Stock</th>
                    <th className="px-3 py-3 font-medium">Live</th>
                    <th className="w-32 px-3 py-3" />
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
                          <Thumb src={p.images[0] ?? p.designs[0]?.image} />
                          <div className="min-w-0">
                            <p className="group-hover:text-brand truncate font-medium">{p.name}</p>
                            <p className="text-xs text-[#9b95ab]">
                              {categoryLabel(p.category)} · {typeLabel(p.type)} · {p.designs.length}{" "}
                              {p.designs.length === 1 ? "design" : "designs"}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3 font-medium tabular-nums">
                        {formatNaira(p.pricePerPiece)}
                      </td>
                      <td className="px-3 py-3 tabular-nums">{p.moq} pcs</td>
                      <td className="px-3 py-3 text-xs text-[#5c5668]">{tierSummary(p)}</td>
                      <td className="px-3 py-3">
                        <StockBadge stock={p.stock} />
                      </td>
                      <td className="px-3 py-3" onClick={(e) => e.stopPropagation()}>
                        <Toggle
                          checked={p.status === "published"}
                          onChange={(on) => publish(p, on)}
                          label={`Show ${p.name} to wholesale buyers`}
                        />
                      </td>
                      <td className="px-3 py-3" onClick={(e) => e.stopPropagation()}>
                        <div className="flex justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => setCopying(p)}
                            aria-label={`Copy ${p.name} to retail`}
                            title="Copy to retail"
                            className={iconBtn}
                          >
                            <Copy className="size-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => edit(p)}
                            aria-label={`Edit ${p.name}`}
                            className={iconBtn}
                          >
                            <Pencil className="size-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleting(p)}
                            aria-label={`Delete ${p.name}`}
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
                  <li key={p.slug} className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Link
                        href={`/admin/products/wholesale/${p.slug}`}
                        className="flex min-w-0 flex-1 items-center gap-3"
                      >
                        <Thumb src={p.images[0] ?? p.designs[0]?.image} size={56} />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium">{p.name}</p>
                          <p className="text-xs text-[#5c5668] tabular-nums">
                            {formatNaira(p.pricePerPiece)}/pc · MOQ {p.moq}
                          </p>
                          <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs">
                            {p.status === "draft" && <Badge>Draft</Badge>}
                            <StockBadge stock={p.stock} />
                          </div>
                        </div>
                      </Link>
                      <Toggle
                        checked={p.status === "published"}
                        onChange={(on) => publish(p, on)}
                        label={`Show ${p.name} to wholesale buyers`}
                      />
                    </div>
                    <div className="mt-2 flex gap-2 pl-[68px]">
                      <button
                        type="button"
                        onClick={() => setCopying(p)}
                        className="flex h-8 items-center gap-1.5 rounded-lg border border-[#e7e2ef] px-2.5 text-xs"
                      >
                        <Copy className="size-3.5" /> Copy to retail
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleting(p)}
                        className="flex h-8 items-center gap-1.5 rounded-lg border border-[#e7e2ef] px-2.5 text-xs text-red-600"
                      >
                        <Trash2 className="size-3.5" /> Delete
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <Pagination {...pager} noun="products" />
      </AdminBody>

      <CopyToRetailDialog product={copying} onClose={() => setCopying(null)} />
      <ConfirmDialog
        open={!!deleting}
        tone="danger"
        title={`Delete ${deleting?.name ?? "product"}?`}
        body="Wholesale buyers won't see it any more. Retail copies stay. This can't be undone."
        confirmLabel="Delete product"
        onConfirm={() => {
          if (!deleting) return;
          removeWholesale(deleting.slug);
          toast.success(`${deleting.name} deleted`);
        }}
        onClose={() => setDeleting(null)}
      />
    </>
  );
}
