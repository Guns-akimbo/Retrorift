"use client";

import Image from "@/components/ui/img";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { CATEGORIES, PRODUCT_TYPES, SIZES, formatNaira, type Size } from "@/data/catalog";
import { useCatalog, uniqueSlug, type AdminRetailProduct } from "@/store/admin-catalog";
import { useHydrated } from "@/hooks/use-hydrated";
import { AdminBody } from "@/components/admin/admin-header";
import { ConfirmDialog } from "@/components/admin/confirm-dialog";
import {
  Badge,
  Button,
  ChipGroup,
  Field,
  ImageUploader,
  SaveBar,
  Segmented,
  Select,
  SwatchEditor,
  TextArea,
  TextInput,
} from "@/components/admin/ui";
import { EditorTop, NotFound, Section, focusFirstError, numberOnly } from "./editor-parts";
import { LOW_STOCK } from "./shared";

const BLANK: AdminRetailProduct = {
  slug: "",
  name: "",
  category: "unisex",
  type: "t-shirts",
  price: 0,
  sizes: ["S", "M", "L", "XL"],
  stock: 0,
  colours: [{ name: "", hex: "#16121f", image: "" }],
  images: [],
  details: "",
  sizeGuide: "Our fits run oversized; size down for a closer fit.",
  shipping: "Same-day or next-day delivery within Lagos; 3–5 working days elsewhere in Nigeria.",
  collections: [],
  status: "draft",
  updatedAt: "",
};

type Errors = Partial<Record<"name" | "price" | "sizes" | "images" | "colours", string>>;

export function RetailEditor({ slug }: { slug?: string }) {
  const hydrated = useHydrated();
  const products = useCatalog((s) => s.retail);
  if (!hydrated) return null;
  const existing = slug ? products.find((p) => p.slug === slug) : undefined;
  if (slug && !existing)
    return <NotFound back="/admin/products/retail" backLabel="Retail products" noun="product" />;
  return <Form key={slug ?? "new"} initial={existing ?? BLANK} isNew={!slug} />;
}

function Form({ initial, isNew }: { initial: AdminRetailProduct; isNew: boolean }) {
  const router = useRouter();
  const products = useCatalog((s) => s.retail);
  const collections = useCatalog((s) => s.collections);
  const saveRetail = useCatalog((s) => s.saveRetail);
  const removeRetail = useCatalog((s) => s.removeRetail);
  const [p, setP] = useState<AdminRetailProduct>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [saving, setSaving] = useState(false);
  const [discarding, setDiscarding] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const dirty = useMemo(() => JSON.stringify(p) !== JSON.stringify(initial), [p, initial]);
  const set = <K extends keyof AdminRetailProduct>(key: K, value: AdminRetailProduct[K]) => {
    setP((cur) => ({ ...cur, [key]: value }));
    if (key in errors) setErrors((e) => ({ ...e, [key]: undefined }));
  };
  const leave = () => router.push("/admin/products/retail");

  const validate = () => {
    const e: Errors = {};
    if (!p.name.trim()) e.name = "Give the product a name";
    if (!(p.price > 0)) e.price = "Enter a price above ₦0";
    if (p.sizes.length === 0) e.sizes = "Pick at least one size";
    if (p.images.length === 0) e.images = "Add at least one photo";
    if (p.colours.some((c) => !c.name.trim()))
      e.colours = "Name every colour, or remove the empty one";
    setErrors(e);
    const order: (keyof Errors)[] = ["name", "price", "sizes", "colours", "images"];
    const first = order.filter((k) => e[k]).map((k) => `field-${k}`);
    if (first.length) focusFirstError(first);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setSaving(true);
    await new Promise((r) => setTimeout(r, 400));
    const slug = isNew
      ? uniqueSlug(
          p.name,
          products.map((x) => x.slug),
        )
      : p.slug;
    saveRetail({ ...p, slug, name: p.name.trim() });
    toast.success(isNew ? `${p.name.trim()} added` : "Changes saved");
    leave();
  };

  const toggle = <T,>(list: T[], v: T) =>
    list.includes(v) ? list.filter((x) => x !== v) : [...list, v];
  const preview = p.images[0] ?? p.colours.find((c) => c.image)?.image;

  return (
    <form onSubmit={submit} noValidate>
      <EditorTop
        back="/admin/products/retail"
        backLabel="Retail products"
        title={isNew ? "New retail product" : p.name || "Untitled product"}
        subtitle={
          isNew ? (
            "Add a product to the shop."
          ) : (
            <>
              Last updated{" "}
              {new Date(initial.updatedAt).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </>
          )
        }
        actions={
          !isNew && (
            <Button
              type="button"
              variant="secondary"
              onClick={() => setDeleting(true)}
              className="text-red-600 hover:border-red-600"
            >
              <Trash2 className="size-4" /> Delete
            </Button>
          )
        }
      />
      <AdminBody>
        <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_340px]">
          <div className="min-w-0 space-y-4">
            <Section title="Basics">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Product name"
                  htmlFor="field-name"
                  error={errors.name}
                  className="sm:col-span-2"
                >
                  <TextInput
                    id="field-name"
                    value={p.name}
                    onChange={(e) => set("name", e.target.value)}
                    placeholder="e.g. Heavyweight Hoodie"
                    aria-invalid={!!errors.name}
                  />
                </Field>
                <Field label="Category" htmlFor="field-category">
                  <Select
                    id="field-category"
                    value={p.category}
                    onChange={(e) =>
                      set("category", e.target.value as AdminRetailProduct["category"])
                    }
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </Select>
                </Field>
                <Field label="Product type" htmlFor="field-type">
                  <Select
                    id="field-type"
                    value={p.type}
                    onChange={(e) => set("type", e.target.value as AdminRetailProduct["type"])}
                  >
                    {PRODUCT_TYPES.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.label}
                      </option>
                    ))}
                  </Select>
                </Field>
                <Field label="Price" htmlFor="field-price" error={errors.price}>
                  <TextInput
                    id="field-price"
                    prefix="₦"
                    inputMode="numeric"
                    value={p.price ? String(p.price) : ""}
                    onChange={(e) => set("price", Number(numberOnly(e.target.value)))}
                    placeholder="0"
                    aria-invalid={!!errors.price}
                  />
                </Field>
                <Field
                  label="Units in stock"
                  htmlFor="field-stock"
                  hint={
                    p.stock > 0 && p.stock <= LOW_STOCK
                      ? "Low stock: you'll get a reminder."
                      : "Across all sizes and colours."
                  }
                >
                  <TextInput
                    id="field-stock"
                    inputMode="numeric"
                    value={String(p.stock)}
                    onChange={(e) => set("stock", Number(numberOnly(e.target.value)))}
                  />
                </Field>
              </div>
            </Section>

            <Section
              id="field-sizes"
              title="Sizes"
              description="Only the sizes you pick can be bought."
            >
              <ChipGroup
                label="Sizes"
                options={SIZES.map((s) => ({ id: s, label: s }))}
                selected={p.sizes}
                onToggle={(s: Size) =>
                  set(
                    "sizes",
                    SIZES.filter((x) => toggle(p.sizes, s).includes(x)),
                  )
                }
              />
              {errors.sizes && (
                <p role="alert" className="mt-2 text-sm text-red-600">
                  {errors.sizes}
                </p>
              )}
            </Section>

            <Section
              id="field-colours"
              title="Colours"
              description="Each colour gets a dot on the product card. Add a photo so shoppers see it."
            >
              <SwatchEditor swatches={p.colours} onChange={(c) => set("colours", c)} />
              {errors.colours && (
                <p role="alert" className="mt-2 text-sm text-red-600">
                  {errors.colours}
                </p>
              )}
            </Section>

            <Section
              id="field-images"
              title="Photos"
              description="Up to 5. Use the star to choose the main photo."
            >
              <ImageUploader images={p.images} onChange={(imgs) => set("images", imgs)} />
              {errors.images && (
                <p role="alert" className="mt-2 text-sm text-red-600">
                  {errors.images}
                </p>
              )}
            </Section>

            <Section title="Description">
              <div className="space-y-4">
                <Field
                  label="Product details"
                  htmlFor="field-details"
                  hint="Start lines with • to show them as a list."
                >
                  <TextArea
                    id="field-details"
                    rows={5}
                    value={p.details}
                    onChange={(e) => set("details", e.target.value)}
                    placeholder="What it is, how it fits, what it's made of"
                  />
                </Field>
                <Field label="Size guide" htmlFor="field-size-guide">
                  <TextArea
                    id="field-size-guide"
                    rows={3}
                    value={p.sizeGuide}
                    onChange={(e) => set("sizeGuide", e.target.value)}
                  />
                </Field>
                <Field label="Shipping & returns" htmlFor="field-shipping">
                  <TextArea
                    id="field-shipping"
                    rows={3}
                    value={p.shipping}
                    onChange={(e) => set("shipping", e.target.value)}
                  />
                </Field>
              </div>
            </Section>
          </div>

          <div className="space-y-4 xl:sticky xl:top-6 xl:self-start">
            <Section title="Visibility">
              <Segmented
                label="Status"
                value={p.status}
                onChange={(s) => set("status", s)}
                options={[
                  { id: "published", label: "Live in shop" },
                  { id: "draft", label: "Draft" },
                ]}
              />
              <p className="mt-2 text-xs text-[#9b95ab]">
                {p.status === "published"
                  ? "Shoppers can find and buy it."
                  : "Hidden until you make it live."}
              </p>
            </Section>

            <Section title="Collections">
              {collections.length ? (
                <ChipGroup
                  label="Collections"
                  options={collections.map((c) => ({ id: c.id, label: c.label }))}
                  selected={p.collections}
                  onToggle={(id: string) => set("collections", toggle(p.collections, id))}
                />
              ) : (
                <p className="text-sm text-[#9b95ab]">No collections yet.</p>
              )}
            </Section>

            <Section title="Shop preview">
              <div className="mx-auto max-w-[240px]">
                <div className="relative aspect-[280/348] overflow-hidden rounded-xl bg-[#f4efe9]">
                  {preview ? (
                    <Image
                      src={preview}
                      alt=""
                      fill
                      sizes="240px"
                      className="object-cover"
                      unoptimized={preview.startsWith("blob:")}
                    />
                  ) : (
                    <span className="absolute inset-0 grid place-items-center text-xs text-[#9b95ab]">
                      No photo yet
                    </span>
                  )}
                  {p.status === "draft" && (
                    <span className="absolute top-2 left-2">
                      <Badge>Draft</Badge>
                    </span>
                  )}
                  {p.stock <= 0 && (
                    <span className="absolute top-2 right-2 rounded-full bg-[#16121f] px-2 py-0.5 text-[11px] text-white">
                      Sold out
                    </span>
                  )}
                </div>
                <div className="mt-3 flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-[14px] text-[#5c5668]">
                      {p.name || "Product name"}
                    </p>
                    <p className="mt-0.5 text-lg tabular-nums">{formatNaira(p.price || 0)}</p>
                  </div>
                  <div className="flex shrink-0 gap-1 pt-1">
                    {p.colours.slice(0, 5).map((c, i) => (
                      <span
                        key={i}
                        className="size-3.5 rounded-full ring-1 ring-black/10"
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </Section>
          </div>
        </div>

        <SaveBar
          dirty={dirty}
          isNew={isNew}
          saving={saving}
          onCancel={() => (dirty ? setDiscarding(true) : leave())}
          saveLabel={isNew ? "Add product" : "Save changes"}
        />
      </AdminBody>

      <ConfirmDialog
        open={discarding}
        tone="danger"
        title="Discard changes?"
        body="Your edits to this product will be lost."
        confirmLabel="Discard"
        onConfirm={leave}
        onClose={() => setDiscarding(false)}
      />
      <ConfirmDialog
        open={deleting}
        tone="danger"
        title={`Delete ${initial.name}?`}
        body="It's removed from the shop and from any collection. This can't be undone."
        confirmLabel="Delete product"
        onConfirm={() => {
          removeRetail(initial.slug);
          toast.success(`${initial.name} deleted`);
          leave();
        }}
        onClose={() => setDeleting(false)}
      />
    </form>
  );
}
