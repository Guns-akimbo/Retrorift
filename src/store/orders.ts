import { create } from "zustand";
import { persist } from "zustand/middleware";

// Prototype order book. Orders live in this browser only; a real backend replaces this
// once payments (Paystack or Flutterwave) and an order system are chosen.

export type OrderLine = {
  slug: string;
  name: string;
  image: string;
  colour: string;
  colourHex: string;
  size: string;
  quantity: number;
  price: number;
};

export type Customer = {
  name: string;
  email: string;
  phone: string;
  country: string;
  state: string;
  city: string;
  zip?: string;
  address: string;
  business?: string;
};

export type Order = {
  orderNumber: string;
  trackingNumber: string;
  transactionId: string;
  placedAt: string; // ISO
  lines: OrderLine[];
  subtotal: number;
  /** Discount code used, already taken off the subtotal */
  promo?: { code: string; amount: number };
  shipping: number;
  total: number;
  customer: Customer;
  kind?: "retail" | "wholesale";
};

type OrdersState = {
  orders: Order[];
  place: (
    order: Omit<Order, "orderNumber" | "trackingNumber" | "transactionId" | "placedAt">,
  ) => Order;
};

const ALPHANUMERIC = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const randomString = (length: number, alphabet = ALPHANUMERIC) =>
  Array.from(
    crypto.getRandomValues(new Uint32Array(length)),
    (n) => alphabet[n % alphabet.length],
  ).join("");

export const useOrders = create<OrdersState>()(
  persist(
    (set) => ({
      orders: [],
      place: (draft) => {
        const order: Order = {
          ...draft,
          orderNumber: randomString(12, "0123456789"),
          trackingNumber: `RR${randomString(12)}`,
          transactionId: randomString(10),
          placedAt: new Date().toISOString(),
        };
        set(({ orders }) => ({ orders: [order, ...orders] }));
        return order;
      },
    }),
    { name: "retrorift-orders" },
  ),
);

export const findOrder = (orders: Order[], code: string) => {
  const needle = code.trim().replace(/^#/, "").toUpperCase();
  return orders.find((order) => order.trackingNumber === needle || order.orderNumber === needle);
};

// Delivery stages for the tracker. Without a real courier feed, a stage is "done" once
// enough time has passed since the order was placed.
export const STAGES = [
  { id: "placed", label: "Order Placed", afterHours: 0 },
  { id: "packed", label: "Order Packed", afterHours: 24 },
  { id: "transit", label: "In Transit", afterHours: 48 },
  { id: "delivered", label: "Delivered", afterHours: 96 },
] as const;

export function orderProgress(order: Order, now = Date.now()) {
  const placed = new Date(order.placedAt).getTime();
  const hours = (now - placed) / 36e5;
  const current = STAGES.reduce((index, stage, i) => (hours >= stage.afterHours ? i : index), 0);
  const stageDate = (afterHours: number) => new Date(placed + afterHours * 36e5);
  return { current, stageDate };
}

export const formatOrderDate = (date: Date) =>
  date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
