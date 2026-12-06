import { create } from "zustand";
import { persist } from "zustand/middleware";
import { COLLECTIONS, PRODUCTS, type Category, type ProductType, type Size } from "@/data/catalog";
import { TIERS, WHOLESALE_PRODUCTS } from "@/data/wholesale";
import { PARTNERS, type DeliveryType, type Partner } from "@/data/admin";
import { SHIPPING_FEES, STORE } from "@/data/site";

// Back-office copies of the catalogue, collections, partners and settings that the admin
// screens edit. CONFIRM: prototype only; each list becomes an API resource in the custom
// backend, and the storefront will read from the same source.

export type Swatch = { name: string; hex: string; image: string };
export type PublishStatus = "published" | "draft";

export type AdminRetailProduct = {
  slug: string;
  name: string;
  category: Category;
  type: ProductType;
  price: number;
  sizes: Size[];
  stock: number;
  colours: Swatch[];
  images: string[];
  details: string;
  sizeGuide: string;
  shipping: string;
  collections: string[];
  status: PublishStatus;
  updatedAt: string;
};

export type AdminWholesaleProduct = {
  slug: string;
  name: string;
  category: Category;
  type: ProductType;
  pricePerPiece: number;
  moq: number;
  tierDiscounts: { min: number; discount: number }[];
  sizes: Size[];
  stock: number;
  designs: Swatch[];
  images: string[];
  description: string;
  details: string;
  status: PublishStatus;
  updatedAt: string;
};

export type AdminCollection = {
  id: string;
  label: string;
  blurb: string;
  image: string;
  productSlugs: string[];
  status: PublishStatus;
};

export type RateRow = { id: string; state: string; area: string; price: number };
export type AdminPartner = Partner & {
  access: boolean;
  completedOrders: number;
  address: string;
  rates: { local: RateRow[]; nationwide: number | null; international: number | null };
  closure: { requestedAt: string; reason: string } | null;
};

export type TeamMember = {
  id: string;
  name: string;
  email: string;
  role: "Owner" | "Admin" | "Staff";
  status: "active" | "invited";
};

export type StoreSettings = {
  storeName: string;
  supportEmail: string;
  phone: string;
  address: string;
  fees: { lagos: number; nigeria: number; international: number };
  freeShippingOver: number | null;
  notifyNewOrder: boolean;
  notifyLowStock: boolean;
  lowStockAt: number;
  team: TeamMember[];
  defaultPartner: Record<DeliveryType, string | null>;
};

const now = () => new Date().toISOString();
const STOCK = [140, 86, 42, 0, 12, 230, 64, 18, 95, 7, 51, 120, 33, 76, 9, 150];

const seedRetail = (): AdminRetailProduct[] =>
  PRODUCTS.map((p, i) => ({
    slug: p.slug,
    name: p.name,
    category: p.category,
    type: p.type,
    price: p.price,
    sizes: [...p.inStock],
    stock: p.inStock.length ? STOCK[i % STOCK.length] || 24 : 0,
    colours: p.colours.map((c) => ({ name: c.name, hex: c.hex, image: c.image })),
    images: [...p.colours.map((c) => c.image), ...(p.extraImages ?? [])].slice(0, 5),
    details: [p.description, ...p.details.map((d) => `• ${d}`)].join("\n"),
    sizeGuide: "Our fits run oversized; size down for a closer fit.",
    shipping: "Same-day or next-day delivery within Lagos; 3–5 working days elsewhere in Nigeria.",
    collections: [p.collection, ...(p.limited ? ["limited-edition"] : [])],
    status: i % 7 === 6 ? "draft" : "published",
    updatedAt: p.addedAt,
  }));

const seedWholesale = (): AdminWholesaleProduct[] =>
  WHOLESALE_PRODUCTS.map((p, i) => ({
    slug: p.slug,
    name: p.name,
    category: p.category,
    type: p.type,
    pricePerPiece: p.pricePerPiece,
    moq: p.moq,
    tierDiscounts: TIERS.filter((t) => t.min > 0).map((t) => ({
      min: t.min,
      discount: t.discount,
    })),
    sizes: [...p.sizes],
    stock: [600, 420, 0, 260, 380, 900, 150, 310][i % 8],
    designs: p.designs.map((d) => ({ name: d.name, hex: d.hex, image: d.image })),
    images: [...p.designs.map((d) => d.image), ...(p.extraImages ?? [])].slice(0, 5),
    description: p.description,
    details: p.details.map((d) => `• ${d}`).join("\n"),
    status: "published",
    updatedAt: "2026-11-20",
  }));

const seedCollections = (): AdminCollection[] => [
  ...COLLECTIONS.map((c) => ({
    id: c.id,
    label: c.label,
    blurb: c.blurb,
    image: c.image,
    productSlugs: PRODUCTS.filter((p) => p.collection === c.id).map((p) => p.slug),
    status: "published" as const,
  })),
  {
    id: "limited-edition",
    label: "Limited Edition",
    blurb: "No basic fits. No playing safe.",
    image: "/images/limited/hero.png",
    productSlugs: PRODUCTS.filter((p) => p.limited).map((p) => p.slug),
    status: "published",
  },
];

const seedPartners = (): AdminPartner[] =>
  PARTNERS.map((p, i) => ({
    ...p,
    access: p.status !== "suspended",
    completedOrders: [48, 31, 0][i] ?? 0,
    address:
      [
        "14 Akin Adesola St, Victoria Island, Lagos",
        "3 Ogunlana Drive, Surulere, Lagos",
        "22 Ahmadu Bello Way, Kaduna",
      ][i] ?? "",
    rates: {
      local: [
        { id: "r1", state: "Lagos", area: "Island", price: 3500 },
        { id: "r2", state: "Lagos", area: "Mainland", price: 3000 },
        ...(i === 0 ? [{ id: "r3", state: "Ogun", area: "", price: 5000 }] : []),
      ],
      nationwide: p.coverage.includes("Nationwide") ? 9000 : null,
      international: p.coverage.includes("International") ? 24000 : null,
    },
    closure:
      i === 1
        ? {
            requestedAt: "2026-12-04T09:30:00Z",
            reason: "We're pausing operations in January to restructure.",
          }
        : null,
  }));

const seedSettings = (): StoreSettings => ({
  storeName: STORE.name,
  supportEmail: "hello@retrorift.ng",
  phone: "+234 812 000 0000",
  address: STORE.addressLines.join(" "),
  fees: { ...SHIPPING_FEES },
  freeShippingOver: null,
  notifyNewOrder: true,
  notifyLowStock: true,
  lowStockAt: 10,
  team: [
    {
      id: "t1",
      name: "Amara Johnson",
      email: "admin@retrorift.ng",
      role: "Owner",
      status: "active",
    },
    { id: "t2", name: "David Okon", email: "david@retrorift.ng", role: "Staff", status: "active" },
    { id: "t3", name: "Grace Ali", email: "grace@retrorift.ng", role: "Admin", status: "invited" },
  ],
  defaultPartner: { Local: "catena", Nationwide: "swiftdrop", International: null },
});

type CatalogState = {
  retail: AdminRetailProduct[];
  wholesale: AdminWholesaleProduct[];
  collections: AdminCollection[];
  partners: AdminPartner[];
  settings: StoreSettings;
  saveRetail: (p: AdminRetailProduct) => void;
  removeRetail: (slug: string) => void;
  saveWholesale: (p: AdminWholesaleProduct) => void;
  removeWholesale: (slug: string) => void;
  saveCollection: (c: AdminCollection) => void;
  removeCollection: (id: string) => void;
  savePartner: (p: AdminPartner) => void;
  saveSettings: (s: Partial<StoreSettings>) => void;
  reset: () => void;
};

const upsert = <T>(list: T[], item: T, key: (t: T) => string) =>
  list.some((x) => key(x) === key(item))
    ? list.map((x) => (key(x) === key(item) ? item : x))
    : [item, ...list];

const seed = () => ({
  retail: seedRetail(),
  wholesale: seedWholesale(),
  collections: seedCollections(),
  partners: seedPartners(),
  settings: seedSettings(),
});

export const useCatalog = create<CatalogState>()(
  persist(
    (set) => ({
      ...seed(),
      // A product's collections and a collection's products are kept in step both ways
      saveRetail: (p) =>
        set(({ retail, collections }) => ({
          retail: upsert(retail, { ...p, updatedAt: now() }, (x) => x.slug),
          collections: collections.map((c) => {
            const has = c.productSlugs.includes(p.slug);
            const wants = p.collections.includes(c.id);
            if (has === wants) return c;
            return {
              ...c,
              productSlugs: wants
                ? [...c.productSlugs, p.slug]
                : c.productSlugs.filter((s) => s !== p.slug),
            };
          }),
        })),
      removeRetail: (slug) =>
        set(({ retail, collections }) => ({
          retail: retail.filter((p) => p.slug !== slug),
          collections: collections.map((c) =>
            c.productSlugs.includes(slug)
              ? { ...c, productSlugs: c.productSlugs.filter((s) => s !== slug) }
              : c,
          ),
        })),
      saveWholesale: (p) =>
        set(({ wholesale }) => ({
          wholesale: upsert(wholesale, { ...p, updatedAt: now() }, (x) => x.slug),
        })),
      removeWholesale: (slug) =>
        set(({ wholesale }) => ({ wholesale: wholesale.filter((p) => p.slug !== slug) })),
      saveCollection: (c) =>
        set(({ collections, retail }) => {
          const live = new Set(retail.map((p) => p.slug));
          const clean = { ...c, productSlugs: c.productSlugs.filter((s) => live.has(s)) };
          return {
            collections: upsert(collections, clean, (x) => x.id),
            retail: retail.map((p) => {
              const has = p.collections.includes(c.id);
              const wants = clean.productSlugs.includes(p.slug);
              if (has === wants) return p;
              return {
                ...p,
                collections: wants
                  ? [...p.collections, c.id]
                  : p.collections.filter((x) => x !== c.id),
              };
            }),
          };
        }),
      removeCollection: (id) =>
        set(({ collections, retail }) => ({
          collections: collections.filter((c) => c.id !== id),
          retail: retail.map((p) =>
            p.collections.includes(id)
              ? { ...p, collections: p.collections.filter((x) => x !== id) }
              : p,
          ),
        })),
      savePartner: (p) => set(({ partners }) => ({ partners: upsert(partners, p, (x) => x.id) })),
      saveSettings: (s) => set(({ settings }) => ({ settings: { ...settings, ...s } })),
      reset: () => set(seed()),
    }),
    { name: "retrorift-admin-catalog", version: 1 },
  ),
);

export const slugify = (text: string) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** A slug not already used in the list */
export const uniqueSlug = (name: string, taken: string[]) => {
  // "new" is the create page's address, so nothing may use it
  taken = [...taken, "new"];
  const base = slugify(name) || "item";
  let slug = base;
  for (let n = 2; taken.includes(slug); n++) slug = `${base}-${n}`;
  return slug;
};
