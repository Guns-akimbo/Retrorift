"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { CATEGORIES, formatNaira } from "@/data/catalog";
import { useCatalog, type AdminRetailProduct } from "@/store/admin-catalog";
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
import { LOW_STOCK, StockBadge, SummaryChips, Thumb, categoryLabel, typeLabel } from "./shared";

type StockFilter = "all" | "low" | "out";

export function RetailList() {
  const hydrated = useHydrated();
  const router = useRouter();
  const products = useCatalog((s) => s.retail);
  const saveRetail = useCatalog((s) => s.saveRetail);
  const removeRetail = useCatalog((s) => s.removeRetail);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState<"all" | "published" | "draft">("all");
  const [stock, setStock] = useState<StockFilter>("all");
  const [deleting, setDeleting] = useState<AdminRetailProduct | null>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) =>
        (!q || p.name.toLowerCase().includes(q) || p.slug.includes(q)) &&
        (category === "all" || p.category === category) &&
        (status === "all" || p.status === status) &&
        (stock === "all" || (stock === "out" ? p.stock <= 0 : p.stock > 0 && p.stock <= LOW_STOCK)),
    );
  }, [products, query, category, status, stock]);

  const pager = usePagination(results, 10, `${query}|${category}|${status}|${stock}`);

  if (!hydrated) return <AdminHeader title="Retail products" />;

  const low = products.filter((p) => p.stock > 0 && p.stock <= LOW_STOCK).length;
  const out = products.filter((p) => p.stock <= 0).length;

  const publish = (p: AdminRetailProduct, on: boolean) => {
    saveRetail({ ...p, status: on ? "published" : "draft" });
    toast.success(on ? `${p.name} is live in the shop` : `${p.name} hidden from the shop`);
  };
  const edit = (p: AdminRetailProduct) => router.push(`/admin/products/retail/${p.slug}`);

  return (
    <>
      <AdminHeader
        title="Retail products"
        description={`${products.length} products · ${products.filter((p) => p.status === "published").length} live in the shop`}
        actions={
          <Link
            href="/admin/products/retail/new"
            className="bg-brand inline-flex h-11 items-center gap-2 rounded-xl px-4 text-sm font-medium text-white hover:bg-[#6a3ee6]"
          >
            <Plus className="size-4" /> Add product
          </Link>
        }
      />
      <AdminBody>
        <SummaryChips
          items={[
            {
              label: "All products",
              value: products.length,
              active: stock === "all",
              onClick: () => setStock("all"),
            },
            {
              label: "Low stock",
              value: low,
              tone: "text-[#8a6100]",
              active: stock === "low",
              onClick: () => setStock("low"),
            },
            {
              label: "Out of stock",
              value: out,
              tone: "text-[#b42318]",
              active: stock === "out",
              onClick: () => setStock("out"),
            },
          ]}
        />
        <div className="mt-4 flex flex-col gap-3 lg:flex-row">
          <SearchInput
            value={query}
            onChange={setQuery}
            placeholder="Search products"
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
              title={products.length ? "No products match these filters" : "No retail products yet"}
              body={
                products.length
                  ? "Try a different search or clear the filters."
                  : "Add your first product to start selling."
              }
              action={
                <Link
                  href="/admin/products/retail/new"
                  className="bg-brand inline-flex h-10 items-center gap-2 rounded-xl px-4 text-sm font-medium text-white"
                >
                  <Plus className="size-4" /> Add product
                </Link>
              }
            />
          ) : (
            <div className="overflow-hidden rounded-2xl border border-[#ede9f3] bg-white">
              <table className="hidden w-full text-left text-sm lg:table">
                <thead className="bg-[#fbfafd] text-xs text-[#9b95ab]">
                  <tr>
                    <th className="px-5 py-3 font-medium">Product</th>
                    <th className="px-3 py-3 font-medium">Category</th>
                    <th className="px-3 py-3 font-medium">Price</th>
                    <th className="px-3 py-3 font-medium">Sizes</th>
                    <th className="px-3 py-3 font-medium">Stock</th>
                    <th className="px-3 py-3 font-medium">Live</th>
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
                          <Thumb src={p.images[0] ?? p.colours[0]?.image} />
                          <div className="min-w-0">
                            <p className="group-hover:text-brand truncate font-medium">{p.name}</p>
                            <p className="text-xs text-[#9b95ab]">
                              {typeLabel(p.type)} · {p.colours.length}{" "}
                              {p.colours.length === 1 ? "colour" : "colours"}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3">{categoryLabel(p.category)}</td>
                      <td className="px-3 py-3 font-medium tabular-nums">{formatNaira(p.price)}</td>
                      <td className="px-3 py-3 text-[#5c5668]">{p.sizes.join(", ") || "—"}</td>
                      <td className="px-3 py-3">
                        <StockBadge stock={p.stock} />
                      </td>
                      <td className="px-3 py-3" onClick={(e) => e.stopPropagation()}>
                        <Toggle
                          checked={p.status === "published"}
                          onChange={(on) => publish(p, on)}
                          label={`Show ${p.name} in the shop`}
                        />
                      </td>
                      <td className="px-3 py-3" onClick={(e) => e.stopPropagation()}>
                        <div className="flex justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => edit(p)}
                            aria-label={`Edit ${p.name}`}
                            className="grid size-9 place-items-center rounded-lg text-[#5c5668] hover:bg-[#f3f0f7] hover:text-[#16121f]"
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
                  <li key={p.slug} className="flex items-center gap-3 px-4 py-3">
                    <Link
                      href={`/admin/products/retail/${p.slug}`}
                      className="flex min-w-0 flex-1 items-center gap-3"
                    >
                      <Thumb src={p.images[0] ?? p.colours[0]?.image} size={56} />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">{p.name}</p>
                        <p className="text-xs text-[#5c5668] tabular-nums">
                          {formatNaira(p.price)} · {categoryLabel(p.category)}
                        </p>
                        <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs">
                          {p.status === "draft" && <Badge>Draft</Badge>}
                          <StockBadge stock={p.stock} />
                          {p.stock > LOW_STOCK && <span className="text-[#9b95ab]">in stock</span>}
                        </div>
                      </div>
                    </Link>
                    <div className="flex flex-col items-end gap-2">
                      <Toggle
                        checked={p.status === "published"}
                        onChange={(on) => publish(p, on)}
                        label={`Show ${p.name} in the shop`}
                      />
                      <button
                        type="button"
                        onClick={() => setDeleting(p)}
                        aria-label={`Delete ${p.name}`}
                        className="grid size-8 place-items-center rounded-lg text-[#9b95ab] hover:text-red-600"
                      >
                        <Trash2 className="size-4" />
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

      <ConfirmDialog
        open={!!deleting}
        tone="danger"
        title={`Delete ${deleting?.name ?? "product"}?`}
        body="It's removed from the shop and from any collection. Past orders keep their details. This can't be undone."
        confirmLabel="Delete product"
        onConfirm={() => {
          if (!deleting) return;
          removeRetail(deleting.slug);
          toast.success(`${deleting.name} deleted`);
        }}
        onClose={() => setDeleting(null)}
      />
    </>
  );
}
