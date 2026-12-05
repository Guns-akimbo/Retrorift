import { create } from "zustand";
import { persist } from "zustand/middleware";

type BagItem = { id: string; quantity: number };

type BagState = {
  items: BagItem[];
  add: (id: string) => void;
  count: () => number;
};

export const useBag = create<BagState>()(
  persist(
    (set, get) => ({
      items: [],
      add: (id) =>
        set(({ items }) => {
          const existing = items.find((item) => item.id === id);
          return {
            items: existing
              ? items.map((item) =>
                  item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
                )
              : [...items, { id, quantity: 1 }],
          };
        }),
      count: () => get().items.reduce((total, item) => total + item.quantity, 0),
    }),
    { name: "retrorift-bag" },
  ),
);
