import { create } from "zustand";
import { persist } from "zustand/middleware";
import { MOCK_ORDERS, type AdminOrder, type OrderStatus } from "@/data/admin";
import type { Role } from "@/lib/permissions";
import type { Order } from "@/store/orders";

// Prototype session and order changes for the back office. CONFIRM: replaced by real sign-in
// and API calls; nothing here is secure.

type Session = { email: string; role: Role; partnerId?: string; name: string };
type OrderPatch = Partial<Pick<AdminOrder, "status" | "partnerId" | "history">>;

type AdminState = {
  session: Session | null;
  patches: Record<string, OrderPatch>;
  signIn: (session: Session) => void;
  signOut: () => void;
  setStatus: (orderNumber: string, status: OrderStatus) => void;
  assignPartner: (orderNumber: string, partnerId: string | null) => void;
};

export const useAdmin = create<AdminState>()(
  persist(
    (set) => ({
      session: null,
      patches: {},
      signIn: (session) => set({ session }),
      signOut: () => set({ session: null }),
      setStatus: (orderNumber, status) =>
        set(({ patches }) => {
          const current = patches[orderNumber] ?? {};
          return {
            patches: {
              ...patches,
              [orderNumber]: {
                ...current,
                status,
                history: { ...current.history, [status]: new Date().toISOString() },
              },
            },
          };
        }),
      assignPartner: (orderNumber, partnerId) =>
        set(({ patches }) => ({
          patches: { ...patches, [orderNumber]: { ...patches[orderNumber], partnerId } },
        })),
    }),
    { name: "retrorift-admin" },
  ),
);

/** Orders placed on the storefront in this browser, shown as new orders */
function fromStorefront(order: Order): AdminOrder {
  const local =
    order.customer.country !== "Nigeria"
      ? "International"
      : order.customer.state === "Lagos"
        ? "Local"
        : "Nationwide";
  const placed = new Date(order.placedAt).getTime();
  return {
    ...order,
    status: "placed",
    partnerId: null,
    deliveryType: local,
    estimatedDelivery: new Date(placed + (local === "Local" ? 30 : 96) * 36e5).toISOString(),
    history: { placed: order.placedAt },
  };
}

export function allOrders(storefront: Order[], patches: Record<string, OrderPatch>) {
  return [...storefront.map(fromStorefront), ...MOCK_ORDERS].map((order) => {
    const patch = patches[order.orderNumber];
    return patch ? { ...order, ...patch, history: { ...order.history, ...patch.history } } : order;
  });
}
