import type { Metadata } from "next";
import { Checkout } from "@/components/shop/checkout";

export const metadata: Metadata = {
  title: "Wholesale checkout",
  robots: { index: false, follow: false },
};

// Figma "Check out - wholesale" (701:10213)
export default function WholesaleCheckoutPage() {
  return <Checkout variant="wholesale" />;
}
