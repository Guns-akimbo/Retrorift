"use client";

import Link from "next/link";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import { Check, Copy } from "lucide-react";
import { findOrder, useOrders } from "@/store/orders";
import { useHydrated } from "@/hooks/use-hydrated";
import { copyWithToast } from "@/lib/notify";

// Figma "Order Complete page" (211:2056). Fixes the design's "Thank your for your order!" typo.
export function OrderComplete() {
  const params = useSearchParams();
  const hydrated = useHydrated();
  const orders = useOrders((state) => state.orders);
  const [copied, setCopied] = useState(false);
  const order = findOrder(orders, params.get("order") ?? "");

  if (!hydrated) return <div className="min-h-[60vh]" />;

  if (!order) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <h1 className="text-2xl">We couldn&apos;t find that order</h1>
        <p className="text-muted">
          If you&apos;ve just paid, check your email for your tracking number.
        </p>
        <Link href="/track-order" className="bg-brand rounded-lg px-8 py-3 text-white">
          Track an order
        </Link>
      </div>
    );
  }

  const copy = async () => {
    await copyWithToast(order.trackingNumber, "Tracking number");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mx-auto flex max-w-[704px] flex-col items-center px-4 pt-12 pb-20 text-center md:pt-[45px] md:pb-[108px]">
      <motion.span
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", damping: 12, stiffness: 200 }}
        className="bg-brand grid size-[72px] place-items-center rounded-full text-white"
      >
        <Check className="size-9" strokeWidth={3} />
      </motion.span>
      <h1 className="font-display mt-10 text-[clamp(1.75rem,2.6vw,2.25rem)] font-bold">
        Thank you for your order!
      </h1>
      <p className="mt-3 text-xl leading-snug">
        Your order has been received and is being processed.
        <br />
        We&apos;ll email {order.customer.email} shortly.
      </p>

      <div className="mt-11 w-full rounded bg-[#e9eaee] px-6 py-10">
        <p className="text-2xl text-[#5c5668]">Tracking Number</p>
        <div className="mt-3 flex items-center justify-center gap-3">
          <p className="text-[clamp(1.4rem,3vw,2rem)] font-medium tracking-wide break-all">
            {order.trackingNumber}
          </p>
          <button
            type="button"
            onClick={copy}
            aria-label="Copy tracking number"
            className="rounded p-2 text-[#5c5668] hover:bg-white"
          >
            {copied ? <Check className="size-5 text-green-600" /> : <Copy className="size-5" />}
          </button>
        </div>
        <p className="mt-3 text-base text-[#5c5668]">
          Save this number for the purpose of tracking your order
        </p>
      </div>

      <div className="mt-10 grid w-full gap-5 sm:grid-cols-2">
        <Link
          href={`/track-order/${order.trackingNumber}`}
          className="flex h-14 items-center justify-center rounded-lg border border-[#16121f] text-2xl transition-colors hover:bg-[#16121f] hover:text-white"
        >
          View Order Details
        </Link>
        <Link
          href={order.kind === "wholesale" ? "/wholesale" : "/shop"}
          className="bg-brand flex h-14 items-center justify-center rounded-lg text-2xl text-white transition-colors hover:bg-[#6a3ee6]"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
