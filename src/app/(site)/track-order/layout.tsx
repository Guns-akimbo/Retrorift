import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Track Your Order",
  description:
    "Track your Retrorift order with the tracking number from your confirmation email, and see where it is right now.",
  path: "/track-order",
});

export default function TrackOrderLayout({ children }: { children: React.ReactNode }) {
  return children;
}
