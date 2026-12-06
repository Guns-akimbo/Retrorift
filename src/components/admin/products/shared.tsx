"use client";

import Image from "@/components/ui/img";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { CATEGORIES, PRODUCT_TYPES, formatNaira } from "@/data/catalog";
import { useCatalog, uniqueSlug, type AdminWholesaleProduct } from "@/store/admin-catalog";
import { ConfirmDialog } from "@/components/admin/confirm-dialog";
import { Badge, Field, TextInput } from "@/components/admin/ui";

export const LOW_STOCK = 10;

export const categoryLabel = (id: string) => CATEGORIES.find((c) => c.id === id)?.label ?? id;
export const typeLabel = (id: string) => PRODUCT_TYPES.find((t) => t.id === id)?.label ?? id;

export function StockBadge({ stock }: { stock: number }) {
  if (stock <= 0) return <Badge tone="danger">Out of stock</Badge>;
  if (stock <= LOW_STOCK) return <Badge tone="warning">{stock} left</Badge>;
  return <span className="tabular-nums">{stock}</span>;
}

export function Thumb({ src, size = 44 }: { src?: string; size?: number }) {
  return (
    <span
      className="relative block shrink-0 overflow-hidden rounded-lg bg-[#f1f1f4]"
      style={{ width: size, height: size }}
    >
      {src && (
        <Image
          src={src}
          alt=""
          fill
          sizes={`${size}px`}
          className="object-cover"
          unoptimized={src.startsWith("blob:")}
        />
      )}
    </span>
  );
}

/** Copies a wholesale product into the retail catalogue as a draft at a chosen price. */
export function CopyToRetailDialog({
  product,
  onClose,
}: {
  product: AdminWholesaleProduct | null;
  onClose: () => void;
}) {
  const router = useRouter();
  const retail = useCatalog((s) => s.retail);
  const saveRetail = useCatalog((s) => s.saveRetail);
  const suggested = product ? Math.round((product.pricePerPiece * 1.6) / 500) * 500 : 0;
  const [price, setPrice] = useState("");
  const value = price === "" ? suggested : Number(price);

  const copy = () => {
    if (!product || !(value > 0)) return;
    const slug = uniqueSlug(
      product.name,
      retail.map((p) => p.slug),
    );
    saveRetail({
      slug,
      name: product.name,
      category: product.category,
      type: product.type,
      price: value,
      sizes: [...product.sizes],
      stock: 0,
      colours: product.designs.map((d) => ({ ...d })),
      images: [...product.images],
      details: [product.description, product.details].filter(Boolean).join("\n"),
      sizeGuide: "Our fits run oversized; size down for a closer fit.",
      shipping:
        "Same-day or next-day delivery within Lagos; 3–5 working days elsewhere in Nigeria.",
      collections: [],
      status: "draft",
      updatedAt: new Date().toISOString(),
    });
    toast.success(`${product.name} copied to retail as a draft`, {
      action: { label: "Open", onClick: () => router.push(`/admin/products/retail/${slug}`) },
    });
    setPrice("");
  };

  return (
    <ConfirmDialog
      open={!!product}
      title="Copy to retail"
      body={
        product && (
          <>
            Creates a <span className="font-medium text-[#121214]">draft</span> retail product from{" "}
            <span className="font-medium text-[#121214]">{product.name}</span> with its designs,
            sizes and photos. Stock starts at 0.
          </>
        )
      }
      confirmLabel="Copy as draft"
      onConfirm={copy}
      onClose={() => {
        setPrice("");
        onClose();
      }}
    >
      {product && (
        <Field
          label="Retail price"
          htmlFor="copy-price"
          className="mt-4"
          hint={`Wholesale is ${formatNaira(product.pricePerPiece)} per piece. Suggested: ${formatNaira(suggested)}.`}
        >
          <TextInput
            id="copy-price"
            prefix="₦"
            inputMode="numeric"
            value={price === "" ? String(suggested) : price}
            onChange={(e) => setPrice(e.target.value.replace(/[^\d]/g, ""))}
          />
        </Field>
      )}
    </ConfirmDialog>
  );
}

export function SummaryChips({
  items,
}: {
  items: { label: string; value: number; tone?: string; onClick?: () => void; active?: boolean }[];
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((i) => (
        <button
          key={i.label}
          type="button"
          onClick={i.onClick}
          aria-pressed={i.active}
          className={`flex h-9 items-center gap-2 rounded-full border px-3.5 text-sm transition-colors ${
            i.active
              ? "border-[#121214] bg-[#121214] text-white"
              : "border-[#e4e5ea] bg-white hover:border-[#c9cbd4]"
          }`}
        >
          <span className={i.active ? "" : i.tone}>{i.label}</span>
          <span className="font-semibold tabular-nums">{i.value}</span>
        </button>
      ))}
    </div>
  );
}
