"use client";

import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { formatNaira } from "@/data/catalog";
import { STAGES, findOrder, formatOrderDate, orderProgress, useOrders } from "@/store/orders";
import { useHydrated } from "@/hooks/use-hydrated";
import { cn } from "@/lib/utils";

// Figma "Order Tracking page" (233:2155). Fixes from the review: "Order Placed" shows a date,
// not the order number; "Quantity" is spelled correctly; totals add up.
export function OrderTracking({ code }: { code: string }) {
  const hydrated = useHydrated();
  const orders = useOrders((state) => state.orders);
  const order = findOrder(orders, code);

  if (!hydrated) return <div className="min-h-[60vh]" />;

  if (!order) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <h1 className="text-2xl">No order found for &ldquo;{code}&rdquo;</h1>
        <p className="text-muted max-w-md">
          Check the tracking number in your confirmation email and try again. Orders placed on
          another device won&apos;t show here until the order system goes live.
        </p>
        <Link href="/track-order" className="bg-brand mt-2 rounded-lg px-8 py-3 text-white">
          Try another number
        </Link>
      </div>
    );
  }

  const { current, stageDate } = orderProgress(order);
  const delivered = stageDate(STAGES[3].afterHours);

  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-12 pb-20 md:px-[60px] md:pt-[100px] md:pb-[140px]">
      <h1 className="text-center text-[32px] text-[#3a3a40]">Order Tracking</h1>

      <section className="mt-10">
        <h2 className="text-2xl text-[#3a3a40]">Order Details</h2>
        <dl className="mt-5 grid grid-cols-2 gap-6 md:grid-cols-5">
          {[
            ["Order Number", `#${order.orderNumber}`],
            ["Order Placed", formatOrderDate(new Date(order.placedAt))],
            ["Tracking Number", order.trackingNumber],
            ["Estimated Delivery Date", formatOrderDate(delivered)],
            ["Status", STAGES[current].label],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs">{label}</dt>
              <dd
                className={cn(
                  "mt-0.5 text-base break-all",
                  label === "Status" && "text-brand font-medium",
                )}
              >
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl text-[#3a3a40]">Order Tracking</h2>
        <ol className="mt-4 grid grid-cols-4 rounded-lg border border-[#c9cbd4] px-2 py-8 md:px-11">
          {STAGES.map((stage, i) => {
            const done = i <= current;
            return (
              <li key={stage.id} className="relative flex flex-col items-center text-center">
                {i > 0 && (
                  <span
                    aria-hidden
                    className={cn(
                      "absolute top-[13px] right-1/2 h-0.5 w-full",
                      i <= current ? "bg-brand" : "bg-[#d9dae0]",
                    )}
                  />
                )}
                <span
                  className={cn(
                    "relative z-10 grid size-7 place-items-center rounded-full text-sm",
                    done ? "bg-brand text-white" : "border-brand text-brand border bg-white",
                  )}
                >
                  {done && i < current ? <Check className="size-4" strokeWidth={3} /> : i + 1}
                </span>
                <span className="mt-2 text-sm md:text-base">{stage.label}</span>
                <span className="text-muted text-[11px] md:text-xs">
                  {done ? "" : "Est. "}
                  {formatOrderDate(stageDate(stage.afterHours))}
                </span>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl text-[#3a3a40]">Items Ordered</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left">
            <thead className="bg-[#e9eaee] text-base">
              <tr>
                <th className="px-5 py-5 font-normal">Products</th>
                <th className="px-5 py-5 font-normal">Size</th>
                <th className="px-5 py-5 font-normal">Quantity</th>
                <th className="px-5 py-5 font-normal">Price</th>
              </tr>
            </thead>
            <tbody>
              {order.lines.map((line) => (
                <tr key={`${line.slug}-${line.colour}-${line.size}`}>
                  <td className="px-5 py-2">
                    <div className="flex gap-6">
                      <div className="relative h-20 w-[94px] shrink-0 overflow-hidden bg-[#f2f0ee]">
                        <Image
                          src={line.image}
                          alt={line.name}
                          fill
                          sizes="94px"
                          className="object-cover"
                        />
                      </div>
                      <div className="pt-2">
                        <Link href={`/product/${line.slug}`} className="hover:underline">
                          {line.name}
                        </Link>
                        <span
                          title={line.colour}
                          className="mt-2 block size-5 rounded-full ring-1 ring-black/10"
                          style={{ backgroundColor: line.colourHex }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-5">{line.size}</td>
                  <td className="px-5">{line.quantity}</td>
                  <td className="px-5">{formatNaira(line.price * line.quantity)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <dl className="mt-8 ml-auto max-w-sm space-y-2 px-5 text-xl text-[#56565f]">
          <div className="flex justify-between">
            <dt>Subtotal</dt>
            <dd>{formatNaira(order.subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Shipping</dt>
            <dd>{formatNaira(order.shipping)}</dd>
          </div>
          <div className="flex justify-between pt-2 text-2xl text-[#3a3a40]">
            <dt>Total</dt>
            <dd>{formatNaira(order.total)}</dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
