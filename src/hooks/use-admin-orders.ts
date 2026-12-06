"use client";

import { useMemo } from "react";
import { useOrders } from "@/store/orders";
import { allOrders, useAdmin } from "@/store/admin";
import { useHydrated } from "@/hooks/use-hydrated";

/** Every order the back office knows about, newest first, with admin changes applied. */
export function useAdminOrders() {
  const hydrated = useHydrated();
  const storefront = useOrders((s) => s.orders);
  const patches = useAdmin((s) => s.patches);
  return useMemo(
    () =>
      (hydrated ? allOrders(storefront, patches) : allOrders([], {})).sort((a, b) =>
        b.placedAt.localeCompare(a.placedAt),
      ),
    [hydrated, storefront, patches],
  );
}
