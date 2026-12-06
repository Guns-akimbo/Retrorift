import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getProduct, type Size } from "@/data/catalog";

export type BagLine = {
  key: string;
  slug: string;
  colour: string;
  size: Size;
  quantity: number;
};

type BagState = {
  lines: BagLine[];
  isOpen: boolean;
  add: (line: Omit<BagLine, "key" | "quantity">, quantity?: number) => void;
  setQuantity: (key: string, quantity: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
};

const MAX_PER_LINE = 10;
const lineKey = (slug: string, colour: string, size: string) => `${slug}|${colour}|${size}`;

export const useBag = create<BagState>()(
  persist(
    (set) => ({
      lines: [],
      isOpen: false,
      add: ({ slug, colour, size }, quantity = 1) =>
        set(({ lines }) => {
          const key = lineKey(slug, colour, size);
          const existing = lines.find((line) => line.key === key);
          return {
            isOpen: true,
            lines: existing
              ? lines.map((line) =>
                  line.key === key
                    ? { ...line, quantity: Math.min(MAX_PER_LINE, line.quantity + quantity) }
                    : line,
                )
              : [...lines, { key, slug, colour, size, quantity: Math.min(MAX_PER_LINE, quantity) }],
          };
        }),
      setQuantity: (key, quantity) =>
        set(({ lines }) => ({
          lines: lines.map((line) =>
            line.key === key
              ? { ...line, quantity: Math.max(1, Math.min(MAX_PER_LINE, quantity)) }
              : line,
          ),
        })),
      remove: (key) => set(({ lines }) => ({ lines: lines.filter((line) => line.key !== key) })),
      clear: () => set({ lines: [] }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
    }),
    {
      name: "retrorift-bag",
      version: 2, // v1 stored a different shape; start fresh rather than crash
      migrate: () => ({ lines: [] }),
      partialize: ({ lines }) => ({ lines }),
    },
  ),
);

/** Bag lines joined with their product, skipping anything no longer in the catalogue. */
export function resolveLines(lines: BagLine[]) {
  return lines.flatMap((line) => {
    const product = getProduct(line.slug);
    const colour = product?.colours.find((c) => c.name === line.colour);
    return product && colour ? [{ ...line, product, colourInfo: colour }] : [];
  });
}

export const bagCount = (lines: BagLine[]) => lines.reduce((sum, line) => sum + line.quantity, 0);
export const bagSubtotal = (lines: BagLine[]) =>
  resolveLines(lines).reduce((sum, line) => sum + line.product.price * line.quantity, 0);
