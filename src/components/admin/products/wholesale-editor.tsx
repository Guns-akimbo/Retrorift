"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Copy, Plus, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { CATEGORIES, PRODUCT_TYPES, SIZES, formatNaira, type Size } from "@/data/catalog";
import { useCatalog, uniqueSlug, type AdminWholesaleProduct } from "@/store/admin-catalog";
import { useHydrated } from "@/hooks/use-hydrated";
import { AdminBody } from "@/components/admin/admin-header";
import { ConfirmDialog } from "@/components/admin/confirm-dialog";
import {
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
  inputClass,
} from "@/components/admin/ui";
import { EditorTop, NotFound, Section, focusFirstError, numberOnly } from "./editor-parts";
import { CopyToRetailDialog } from "./shared";
import { cn } from "@/lib/utils";

const BLANK: AdminWholesaleProduct = {
  slug: "",
  name: "",
  category: "unisex",
  type: "sweatshirts",
  pricePerPiece: 0,
  moq: 10,
  tierDiscounts: [
    { min: 50, discount: 0.05 },
    { min: 100, discount: 0.1 },
  ],
  sizes: ["S", "M", "L", "XL", "2XL"],
  stock: 0,
  designs: [{ name: "", hex: "#16121f", image: "" }],
  images: [],
  description: "",
  details: "",
  status: "draft",
  updatedAt: "",
};

type Errors = Partial<
  Record<"name" | "pricePerPiece" | "moq" | "sizes" | "images" | "designs" | "tiers", string>
>;

export function WholesaleEditor({ slug }: { slug?: string }) {
  const hydrated = useHydrated();
  const products = useCatalog((s) => s.wholesale);
  if (!hydrated) return null;
  const existing = slug ? products.find((p) => p.slug === slug) : undefined;
  if (slug && !existing)
    return (
      <NotFound back="/admin/products/wholesale" backLabel="Wholesale products" noun="product" />
    );
  return <Form key={slug ?? "new"} initial={existing ?? BLANK} isNew={!slug} />;
}

function Form({ initial, isNew }: { initial: AdminWholesaleProduct; isNew: boolean }) {
  const router = useRouter();
  const products = useCatalog((s) => s.wholesale);
  const saveWholesale = useCatalog((s) => s.saveWholesale);
  const removeWholesale = useCatalog((s) => s.removeWholesale);
  const [p, setP] = useState<AdminWholesaleProduct>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [saving, setSaving] = useState(false);
  const [discarding, setDiscarding] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [copying, setCopying] = useState(false);
  const dirty = useMemo(() => JSON.stringify(p) !== JSON.stringify(initial), [p, initial]);
  const set = <K extends keyof AdminWholesaleProduct>(key: K, value: AdminWholesaleProduct[K]) => {
    setP((cur) => ({ ...cur, [key]: value }));
    setErrors((e) => ({
      ...e,
      [key]: undefined,
      ...(key === "tierDiscounts" ? { tiers: undefined } : {}),
    }));
  };
  const leave = () => router.push("/admin/products/wholesale");
  const tiers = [...p.tierDiscounts].sort((a, b) => a.min - b.min);

  const validate = () => {
    const e: Errors = {};
    if (!p.name.trim()) e.name = "Give the product a name";
    if (!(p.pricePerPiece > 0)) e.pricePerPiece = "Enter a price above ₦0";
    if (!(p.moq > 0)) e.moq = "Minimum order must be at least 1 piece";
    if (p.sizes.length === 0) e.sizes = "Pick at least one size";
    if (p.images.length === 0) e.images = "Add at least one photo";
    if (p.designs.some((d) => !d.name.trim()))
      e.designs = "Name every design, or remove the empty one";
    if (tiers.some((t) => t.min <= p.moq || t.discount <= 0 || t.discount >= 1))
      e.tiers =
        "Each tier needs more pieces than the minimum order and a discount between 1% and 99%";
    else if (new Set(tiers.map((t) => t.min)).size !== tiers.length)
      e.tiers = "Two tiers can't start at the same quantity";
    else if (tiers.some((t, i) => i > 0 && t.discount <= tiers[i - 1].discount))
      e.tiers = "Bigger orders need a bigger discount than the tier before";
    setErrors(e);
    const order: (keyof Errors)[] = [
      "name",
      "pricePerPiece",
      "moq",
      "tiers",
      "sizes",
      "designs",
      "images",
    ];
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
    saveWholesale({ ...p, slug, name: p.name.trim(), tierDiscounts: tiers });
    toast.success(isNew ? `${p.name.trim()} added` : "Changes saved");
    leave();
  };

  const setTier = (i: number, patch: Partial<{ min: number; discount: number }>) =>
    set(
      "tierDiscounts",
      p.tierDiscounts.map((t, k) => (k === i ? { ...t, ...patch } : t)),
    );

  return (
    <form onSubmit={submit} noValidate>
      <EditorTop
        back="/admin/products/wholesale"
        backLabel="Wholesale products"
        title={isNew ? "New wholesale product" : p.name || "Untitled product"}
        subtitle={
          isNew ? "Set a minimum order and volume pricing for trade buyers." : "Wholesale product"
        }
        actions={
          !isNew && (
            <>
              <Button type="button" variant="secondary" onClick={() => setCopying(true)}>
                <Copy className="size-4" /> Copy to retail
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={() => setDeleting(true)}
                className="text-red-600 hover:border-red-600"
              >
                <Trash2 className="size-4" /> Delete
              </Button>
            </>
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
                    placeholder="e.g. Cross Camo Pant"
                    aria-invalid={!!errors.name}
                  />
                </Field>
                <Field label="Category" htmlFor="field-category">
                  <Select
                    id="field-category"
                    value={p.category}
                    onChange={(e) =>
                      set("category", e.target.value as AdminWholesaleProduct["category"])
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
                    onChange={(e) => set("type", e.target.value as AdminWholesaleProduct["type"])}
                  >
                    {PRODUCT_TYPES.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.label}
                      </option>
                    ))}
                  </Select>
                </Field>
                <Field
                  label="Price per piece"
                  htmlFor="field-pricePerPiece"
                  error={errors.pricePerPiece}
                >
                  <TextInput
                    id="field-pricePerPiece"
                    prefix="₦"
                    inputMode="numeric"
                    value={p.pricePerPiece ? String(p.pricePerPiece) : ""}
                    onChange={(e) => set("pricePerPiece", Number(numberOnly(e.target.value)))}
                    placeholder="0"
                    aria-invalid={!!errors.pricePerPiece}
                  />
                </Field>
                <Field
                  label="Minimum order (pieces)"
                  htmlFor="field-moq"
                  error={errors.moq}
                  hint="Buyers can mix designs and sizes to reach it."
                >
                  <TextInput
                    id="field-moq"
                    inputMode="numeric"
                    value={p.moq ? String(p.moq) : ""}
                    onChange={(e) => set("moq", Number(numberOnly(e.target.value)))}
                    aria-invalid={!!errors.moq}
                  />
                </Field>
                <Field label="Pieces in stock" htmlFor="field-stock">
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
              id="field-tiers"
              title="Volume pricing"
              description="The price per piece drops when a buyer orders more of this product."
            >
              <div className="space-y-2">
                {p.tierDiscounts.map((t, i) => (
                  <div
                    key={i}
                    className="flex flex-wrap items-center gap-2 rounded-xl bg-[#fbfafd] p-2 sm:flex-nowrap"
                  >
                    <span className="w-full px-1 text-sm text-[#5c5668] sm:w-auto">From</span>
                    <input
                      aria-label={`Tier ${i + 1} minimum pieces`}
                      inputMode="numeric"
                      value={t.min ? String(t.min) : ""}
                      onChange={(e) => setTier(i, { min: Number(numberOnly(e.target.value)) })}
                      className={cn(inputClass, "w-24")}
                    />
                    <span className="text-sm text-[#5c5668]">pieces,</span>
                    <div className="relative w-24">
                      <input
                        aria-label={`Tier ${i + 1} discount percent`}
                        inputMode="numeric"
                        value={t.discount ? String(Math.round(t.discount * 100)) : ""}
                        onChange={(e) =>
                          setTier(i, { discount: Number(numberOnly(e.target.value)) / 100 })
                        }
                        className={cn(inputClass, "pr-8")}
                      />
                      <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-sm text-[#9b95ab]">
                        %
                      </span>
                    </div>
                    <span className="text-sm text-[#5c5668]">off</span>
                    <span className="ml-auto text-sm font-medium tabular-nums">
                      {p.pricePerPiece
                        ? `${formatNaira(Math.round(p.pricePerPiece * (1 - t.discount)))}/pc`
                        : "—"}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        set(
                          "tierDiscounts",
                          p.tierDiscounts.filter((_, k) => k !== i),
                        )
                      }
                      aria-label={`Remove tier ${i + 1}`}
                      className="grid size-9 place-items-center rounded-lg text-[#9b95ab] hover:bg-[#fdecec] hover:text-red-600"
                    >
                      <X className="size-4" />
                    </button>
                  </div>
                ))}
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    const last = tiers[tiers.length - 1];
                    set("tierDiscounts", [
                      ...p.tierDiscounts,
                      {
                        min: last ? last.min * 2 : Math.max(50, p.moq * 5),
                        discount: last ? Math.min(0.5, last.discount + 0.05) : 0.05,
                      },
                    ]);
                  }}
                >
                  <Plus className="size-4" /> Add tier
                </Button>
              </div>
              {errors.tiers && (
                <p role="alert" className="mt-2 text-sm text-red-600">
                  {errors.tiers}
                </p>
              )}
            </Section>

            <Section id="field-sizes" title="Sizes">
              <ChipGroup
                label="Sizes"
                options={SIZES.map((s) => ({ id: s, label: s }))}
                selected={p.sizes}
                onToggle={(s: Size) =>
                  set(
                    "sizes",
                    SIZES.filter((x) =>
                      (p.sizes.includes(s)
                        ? p.sizes.filter((y) => y !== s)
                        : [...p.sizes, s]
                      ).includes(x),
                    ),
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
              id="field-designs"
              title="Designs"
              description="Buyers can split one order across these designs."
            >
              <SwatchEditor
                swatches={p.designs}
                onChange={(d) => set("designs", d)}
                noun="design"
              />
              {errors.designs && (
                <p role="alert" className="mt-2 text-sm text-red-600">
                  {errors.designs}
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
                <Field label="Short description" htmlFor="field-description">
                  <TextArea
                    id="field-description"
                    rows={3}
                    value={p.description}
                    onChange={(e) => set("description", e.target.value)}
                    placeholder="Why boutiques should stock it"
                  />
                </Field>
                <Field
                  label="Details"
                  htmlFor="field-details"
                  hint="Start lines with • to show them as a list."
                >
                  <TextArea
                    id="field-details"
                    rows={4}
                    value={p.details}
                    onChange={(e) => set("details", e.target.value)}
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
                  { id: "published", label: "Live" },
                  { id: "draft", label: "Draft" },
                ]}
              />
              <p className="mt-2 text-xs text-[#9b95ab]">
                {p.status === "published"
                  ? "Wholesale buyers can order it."
                  : "Hidden until you make it live."}
              </p>
            </Section>
            <Section title="Pricing preview">
              <ul className="space-y-2 text-sm">
                <li className="flex justify-between gap-3 rounded-xl bg-[#fbfafd] px-3 py-2.5">
                  <span>
                    {p.moq || "—"}+ pieces <span className="text-[#9b95ab]">(minimum)</span>
                  </span>
                  <span className="font-medium tabular-nums">
                    {p.pricePerPiece ? formatNaira(p.pricePerPiece) : "—"}
                  </span>
                </li>
                {tiers.map((t, i) => (
                  <li
                    key={i}
                    className="flex justify-between gap-3 rounded-xl bg-[#faf8ff] px-3 py-2.5"
                  >
                    <span>
                      {t.min || "—"}+ pieces{" "}
                      <span className="text-brand">−{Math.round(t.discount * 100)}%</span>
                    </span>
                    <span className="font-medium tabular-nums">
                      {p.pricePerPiece
                        ? formatNaira(Math.round(p.pricePerPiece * (1 - t.discount)))
                        : "—"}
                    </span>
                  </li>
                ))}
              </ul>
              {p.pricePerPiece > 0 && p.moq > 0 && (
                <p className="mt-3 text-xs text-[#5c5668]">
                  Smallest order:{" "}
                  <span className="font-medium text-[#16121f] tabular-nums">
                    {formatNaira(p.pricePerPiece * p.moq)}
                  </span>
                </p>
              )}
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
        body="Wholesale buyers won't see it any more. Retail copies stay. This can't be undone."
        confirmLabel="Delete product"
        onConfirm={() => {
          removeWholesale(initial.slug);
          toast.success(`${initial.name} deleted`);
          leave();
        }}
        onClose={() => setDeleting(false)}
      />
      <CopyToRetailDialog product={copying ? initial : null} onClose={() => setCopying(false)} />
    </form>
  );
}
