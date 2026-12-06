import type { Metadata } from "next";
import { Checkout } from "@/components/shop/checkout";

export const metadata: Metadata = { title: "Checkout | Retrorift" };

export default function CheckoutPage() {
  return <Checkout />;
}
