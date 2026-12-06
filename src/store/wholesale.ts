import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Size } from "@/data/catalog";
import { getWholesaleProduct, unitPrice, type WholesaleProduct } from "@/data/wholesale";

// The wholesale order is kept apart from the retail bag: it has minimum quantities,
// volume pricing and its own checkout.

/** pieces[design][size] = quantity */
export type Breakdown = Record<string, Partial<Record<Size, number>>>;

type WholesaleState = {
  items: Record<string, Breakdown>; // by product slug
  setItem: (slug: string, breakdown: Breakdown) => void;
  remove: (slug: string) => void;
  clear: () => void;
};

export const useWholesale = create<WholesaleState>()(
  persist(
    (set) => ({
      items: {},
      setItem: (slug, breakdown) =>
        set(({ items }) => ({ items: { ...items, [slug]: breakdown } })),
      remove: (slug) =>
        set(({ items }) => {
          const next = { ...items };
          delete next[slug];
          return { items: next };
        }),
      clear: () => set({ items: {} }),
    }),
    { name: "retrorift-wholesale" },
  ),
);

export const piecesIn = (breakdown: Breakdown) =>
  Object.values(breakdown).reduce(
    (sum, sizes) => sum + Object.values(sizes).reduce((s, n) => s + (n ?? 0), 0),
    0,
  );

export type WholesaleLine = {
  product: WholesaleProduct;
  breakdown: Breakdown;
  pieces: number;
  unit: number;
  total: number;
  baseTotal: number;
};

/** Order lines joined with their product, priced at the volume tier each one reaches. */
export function resolveWholesale(items: Record<string, Breakdown>): WholesaleLine[] {
  return Object.entries(items).flatMap(([slug, breakdown]) => {
    const product = getWholesaleProduct(slug);
    const pieces = piecesIn(breakdown);
    if (!product || pieces === 0) return [];
    const unit = unitPrice(product, pieces);
    return [
      {
        product,
        breakdown,
        pieces,
        unit,
        total: unit * pieces,
        baseTotal: product.pricePerPiece * pieces,
      },
    ];
  });
}
