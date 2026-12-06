import { PRODUCTS, type Category, type Colour, type ProductType, type Size } from "@/data/catalog";

// Wholesale catalogue. CONFIRM: per-piece prices, minimum order quantities (MOQ) and the
// volume tiers below are placeholders until the team sets real trade terms.

export type WholesaleProduct = {
  slug: string;
  name: string;
  category: Category;
  type: ProductType;
  pricePerPiece: number;
  moq: number;
  designs: Colour[];
  sizes: Size[];
  extraImages?: string[];
  description: string;
  details: string[];
};

/** Volume pricing: the per-piece price drops as the total pieces of a product rise. */
export const TIERS = [
  { min: 0, discount: 0, label: "Base price" },
  { min: 50, discount: 0.05, label: "50+ pieces" },
  { min: 100, discount: 0.1, label: "100+ pieces" },
] as const;

export const tierFor = (pieces: number) =>
  [...TIERS].reverse().find((tier) => pieces >= tier.min) ?? TIERS[0];
export const nextTier = (pieces: number) => TIERS.find((tier) => tier.min > pieces);
export const unitPrice = (product: WholesaleProduct, pieces: number) =>
  Math.round(product.pricePerPiece * (1 - tierFor(pieces).discount));

const img = (path: string) => `/images/${path}`;
const fromRetail = (slug: string, pricePerPiece: number, moq: number): WholesaleProduct | null => {
  const p = PRODUCTS.find((product) => product.slug === slug);
  return p
    ? {
        slug: p.slug,
        name: p.name,
        category: p.category,
        type: p.type,
        pricePerPiece,
        moq,
        designs: p.colours,
        sizes: [...p.inStock],
        description: p.description,
        details: p.details,
      }
    : null;
};

export const WHOLESALE_PRODUCTS: WholesaleProduct[] = [
  {
    // The product in the Figma wholesale design
    slug: "cross-camo-pant",
    name: "Cross Camo Pant",
    category: "unisex",
    type: "baggie-pants",
    pricePerPiece: 35000,
    moq: 10,
    designs: [
      { name: "Monochrome Maze", hex: "#2b2b2b", image: img("wholesale/camo-mono.jpg") },
      { name: "Red Patchwork", hex: "#8c2a1c", image: img("wholesale/camo-red-patchwork.jpg") },
      { name: "Mudcloth Brown", hex: "#4a2c22", image: img("wholesale/camo-mudcloth.jpg") },
      {
        name: "Sunset Patchwork",
        hex: "#d86a1e",
        image: img("wholesale/camo-sunset-patchwork.jpg"),
      },
    ],
    sizes: ["S", "M", "L", "XL", "2XL"],
    extraImages: [
      img("wholesale/camo-mono-front.jpg"),
      img("wholesale/camo-mono-side.jpg"),
      img("wholesale/camo-mono-pocket.jpg"),
    ],
    description:
      "A wide, straight-leg pant in bold printed designs with a contrast cargo pocket. A best-seller for boutiques.",
    details: [
      "Relaxed straight leg",
      "Contrast cargo pocket",
      "Elasticated drawcord waist",
      "Mix designs in one order",
    ],
  },
  ...[
    fromRetail("heavyweight-hoodie", 32000, 20),
    fromRetail("wide-leg-sweatpants", 25000, 20),
    fromRetail("everyday-tracksuit-set", 70000, 10),
    fromRetail("fleece-joggers", 22000, 20),
    fromRetail("boxy-tee", 12000, 30),
    fromRetail("oversized-sweatshirt", 28000, 20),
    fromRetail("lounge-shorts", 15000, 20),
  ].filter((p): p is WholesaleProduct => p !== null),
];

export const getWholesaleProduct = (slug: string) =>
  WHOLESALE_PRODUCTS.find((product) => product.slug === slug);
