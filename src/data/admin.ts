import { PRODUCTS, productImage } from "@/data/catalog";
import type { Order, OrderLine } from "@/store/orders";

// Mock data for the admin and delivery-partner screens. CONFIRM: replaced by the custom
// backend's API; the shapes here are what the screens expect from it.

export const ORDER_STATUSES = [
  { id: "placed", label: "Order placed", short: "Placed" },
  { id: "packed", label: "Order packed", short: "Packed" },
  { id: "transit", label: "In transit", short: "In transit" },
  { id: "delivered", label: "Order fulfilled", short: "Fulfilled" },
] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number]["id"];

export type DeliveryType = "Local" | "Nationwide" | "International";

export type AdminOrder = Order & {
  status: OrderStatus;
  partnerId: string | null;
  deliveryType: DeliveryType;
  estimatedDelivery: string; // ISO
  /** When each stage was reached */
  history: Partial<Record<OrderStatus, string>>;
};

export type Partner = {
  id: string;
  name: string;
  contactName: string;
  email: string;
  phone: string;
  coverage: DeliveryType[];
  status: "active" | "invited" | "suspended" | "closure-requested";
  joinedAt: string;
};

export const PARTNERS: Partner[] = [
  {
    id: "swiftdrop",
    name: "SwiftDrop Logistics",
    contactName: "Tunde Bakare",
    email: "ops@swiftdrop.ng",
    phone: "+234 803 555 0142",
    coverage: ["Local", "Nationwide"],
    status: "active",
    joinedAt: "2026-08-14",
  },
  {
    id: "catena",
    name: "Catena Couriers",
    contactName: "Ifeoma Eze",
    email: "ops@catena.ng",
    phone: "+234 802 555 0199",
    coverage: ["Local"],
    status: "active",
    joinedAt: "2026-10-02",
  },
  {
    id: "gokada-express",
    name: "Northline Express",
    contactName: "Musa Abdullahi",
    email: "hello@northline.ng",
    phone: "+234 809 555 0110",
    coverage: ["Nationwide", "International"],
    status: "invited",
    joinedAt: "2026-12-01",
  },
];

const CUSTOMERS = [
  ["Kelechi Okafor", "Lagos", "Lekki"],
  ["Adaeze Nwosu", "Lagos", "Yaba"],
  ["Tobi Adeyemi", "Oyo", "Ibadan"],
  ["Zainab Bello", "FCT (Abuja)", "Wuse"],
  ["Chidi Eze", "Rivers", "Port Harcourt"],
  ["Funmi Ade", "Lagos", "Ikeja"],
  ["Ngozi Umeh", "Enugu", "Enugu"],
  ["Seyi Martins", "Lagos", "Surulere"],
] as const;

const HOUR = 36e5;
const BASE = Date.parse("2026-12-05T10:00:00Z");
const pick = <T>(list: readonly T[], i: number) => list[i % list.length];

function mockOrder(i: number): AdminOrder {
  const [name, state, city] = pick(CUSTOMERS, i);
  const items: OrderLine[] = Array.from({ length: (i % 3) + 1 }, (_, k) => {
    const p = pick(PRODUCTS, i * 3 + k);
    const colour = p.colours[0];
    return {
      slug: p.slug,
      name: p.name,
      image: productImage(p),
      colour: colour.name,
      colourHex: colour.hex,
      size: pick(p.inStock.length ? p.inStock : ["M"], i + k),
      quantity: (k % 2) + 1,
      price: p.price,
    };
  });
  const subtotal = items.reduce((n, l) => n + l.price * l.quantity, 0);
  const lagos = state === "Lagos";
  const shipping = lagos ? 5000 : 10000;
  const status = pick<OrderStatus>(
    ["placed", "packed", "transit", "delivered", "delivered", "packed"],
    i,
  );
  const placedAt = BASE - i * 19 * HOUR;
  const stages = ORDER_STATUSES.map((s) => s.id);
  const reached = stages.slice(0, stages.indexOf(status) + 1);
  // Catena only delivers within Lagos; SwiftDrop covers Lagos and the rest of Nigeria
  const partnerId =
    status === "placed" || (status === "packed" && i % 2)
      ? null
      : lagos
        ? pick(["swiftdrop", "catena"], i)
        : "swiftdrop";
  return {
    orderNumber: String(66376288367700 + i * 13),
    trackingNumber: `RR${(4820000 + i * 7919).toString(36).toUpperCase()}NG`,
    transactionId: `T${(9130000 + i * 104729).toString(36).toUpperCase()}`,
    placedAt: new Date(placedAt).toISOString(),
    lines: items,
    subtotal,
    shipping,
    total: subtotal + shipping,
    customer: {
      name,
      email: `${name.split(" ")[0].toLowerCase()}@example.com`,
      phone: "+234 801 234 5678",
      country: "Nigeria",
      state,
      city,
      address: `${12 + i} Admiralty Way`,
    },
    kind: i % 5 === 4 ? "wholesale" : "retail",
    status,
    partnerId,
    deliveryType: lagos ? "Local" : "Nationwide",
    estimatedDelivery: new Date(placedAt + (lagos ? 30 : 96) * HOUR).toISOString(),
    history: Object.fromEntries(
      reached.map((s, k) => [s, new Date(placedAt + k * 20 * HOUR).toISOString()]),
    ),
  };
}

export const MOCK_ORDERS: AdminOrder[] = Array.from({ length: 14 }, (_, i) => mockOrder(i));

export const customerShort = (name: string) => {
  const [first, last] = name.split(" ");
  return last ? `${first} ${last[0]}.` : first;
};
export const statusLabel = (id: OrderStatus) => ORDER_STATUSES.find((s) => s.id === id)!.label;
