"use client";

import { useT } from "@/i18n/use-t";

import Image from "@/components/ui/img";
import Link from "next/link";
import { Check, Copy, Home, MapPin, Package, PackageCheck, Truck } from "lucide-react";

import { Price } from "@/components/ui/price";
import { STAGES, findOrder, formatOrderDate, orderProgress, useOrders } from "@/store/orders";
import { useHydrated } from "@/hooks/use-hydrated";
import { copyWithToast } from "@/lib/notify";
import { cn } from "@/lib/utils";

// Based on the Figma "Order Tracking page" (233:2155), restyled in the brand colours.
// Fixes from the review: "Order Placed" shows a date, "Quantity" is spelled right, totals add up.

const STAGE_ICONS = [Package, PackageCheck, Truck, Home];

function CopyButton({ text, label }: { text: string; label: string }) {
  const { t } = useT();
  return (
    <button
      type="button"
      onClick={() => copyWithToast(text, label)}
      aria-label={t("track.copy", { label: label.toLowerCase() })}
      className="rounded-md p-1 text-[#9b95ab] transition-colors hover:bg-[#f4f0fb] hover:text-[#3f2b85]"
    >
      <Copy className="size-3.5" />
    </button>
  );
}

export function OrderTracking({ code }: { code: string }) {
  const hydrated = useHydrated();
  const orders = useOrders((state) => state.orders);
  const order = findOrder(orders, code);
  const { t } = useT();

  if (!hydrated) return <div className="min-h-[60vh]" />;

  if (!order) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <span className="bg-lilac text-brand grid size-14 place-items-center rounded-full">
          <Package className="size-7" />
        </span>
        <h1 className="text-2xl">{t("track.noOrder", { code })}</h1>
        <p className="text-muted max-w-md">{t("track.noOrderBody")}</p>
        <Link href="/track-order" className="bg-brand mt-2 rounded-lg px-8 py-3 text-white">
          {t("track.tryAnother")}
        </Link>
      </div>
    );
  }

  const { current, stageDate } = orderProgress(order);
  const delivered = stageDate(STAGES[3].afterHours);
  const itemCount = order.lines.reduce((n, line) => n + line.quantity, 0);
  const isDelivered = current === STAGES.length - 1;
  const details = [
    {
      label: t("track.orderNumber"),
      value: `#${order.orderNumber}`,
      copy: order.orderNumber,
      copyLabel: t("track.orderNumber"),
    },
    {
      label: t("track.trackingNumber"),
      value: order.trackingNumber,
      copy: order.trackingNumber,
      copyLabel: t("track.trackingNumber"),
    },
    { label: t("stage.placed"), value: formatOrderDate(new Date(order.placedAt)) },
    { label: t("track.estimatedDelivery"), value: formatOrderDate(delivered) },
  ];

  return (
    <div className="bg-[#f6f4fa]">
      <div className="mx-auto max-w-[1200px] space-y-5 px-4 pt-8 pb-20 md:px-[60px] md:pt-12 md:pb-28">
        {/* Header card */}
        <section className="bg-brand relative overflow-hidden rounded-2xl p-6 text-white md:p-8">
          <div
            aria-hidden
            className="absolute inset-0 bg-[url('/brand/pattern-band.png')] bg-[length:600px_auto] opacity-[0.07]"
          />
          <div className="relative flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm text-white/75">
                {order.kind === "wholesale" ? t("track.wholesaleTitle") : t("track.title")}
              </p>
              <h1 className="font-display mt-1 text-2xl font-bold md:text-3xl">
                {isDelivered
                  ? t("stage.delivered")
                  : t("track.arrivingBy", { date: formatOrderDate(delivered) })}
              </h1>
              <p className="mt-2 text-sm text-white/80">
                {t(itemCount === 1 ? "checkout.itemOne" : "checkout.items", { count: itemCount })} ·{" "}
                {t("track.placedOn", { date: formatOrderDate(new Date(order.placedAt)) })}
              </p>
            </div>
            <span className="rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-[#3f2b85]">
              {t(`stage.${STAGES[current].id}`)}
            </span>
          </div>
        </section>

        {/* Key details */}
        <section aria-label="Order details" className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {details.map((detail) => (
            <div key={detail.label} className="min-w-0 rounded-xl bg-white p-4">
              <p className="text-xs text-[#9b95ab]">{detail.label}</p>
              <div className="mt-1 flex items-center gap-1">
                <p className="truncate text-[14px] font-medium">{detail.value}</p>
                {detail.copy && detail.copyLabel && (
                  <CopyButton text={detail.copy} label={detail.copyLabel} />
                )}
              </div>
            </div>
          ))}
        </section>

        {/* Progress */}
        <section className="rounded-2xl bg-white p-5 md:p-8">
          <h2 className="font-display text-lg font-bold text-[#3f2b85]">{t("track.progress")}</h2>

          {/* Desktop: horizontal */}
          <ol className="mt-8 hidden grid-cols-4 md:grid">
            {STAGES.map((stage, i) => {
              const Icon = STAGE_ICONS[i];
              const done = i <= current;
              return (
                <li key={stage.id} className="relative flex flex-col items-center text-center">
                  {i > 0 && (
                    <span
                      aria-hidden
                      className={cn(
                        "absolute top-[18px] right-1/2 h-1 w-full rounded-full",
                        i <= current ? "bg-brand" : "bg-[#ece8f6]",
                      )}
                    />
                  )}
                  <span
                    className={cn(
                      "relative z-10 grid size-10 place-items-center rounded-full",
                      done ? "bg-brand text-white" : "bg-[#ece8f6] text-[#9a8fc4]",
                      i === current && "ring-brand/20 ring-8",
                    )}
                  >
                    <Icon className="size-5" />
                  </span>
                  <span className={cn("mt-3 text-sm font-medium", !done && "text-[#9b95ab]")}>
                    {t(`stage.${stage.id}`)}
                  </span>
                  <span className="mt-0.5 text-xs text-[#9b95ab]">
                    {done ? "" : `${t("track.estShort")} `}
                    {formatOrderDate(stageDate(stage.afterHours))}
                  </span>
                </li>
              );
            })}
          </ol>

          {/* Phones: vertical timeline */}
          <ol className="mt-5 md:hidden">
            {STAGES.map((stage, i) => {
              const Icon = STAGE_ICONS[i];
              const done = i <= current;
              const last = i === STAGES.length - 1;
              return (
                <li key={stage.id} className="relative flex gap-4 pb-6 last:pb-0">
                  {!last && (
                    <span
                      aria-hidden
                      className={cn(
                        "absolute top-10 left-[19px] h-[calc(100%-40px)] w-0.5",
                        i < current ? "bg-brand" : "bg-[#ece8f6]",
                      )}
                    />
                  )}
                  <span
                    className={cn(
                      "relative grid size-10 shrink-0 place-items-center rounded-full",
                      done ? "bg-brand text-white" : "bg-[#ece8f6] text-[#9a8fc4]",
                    )}
                  >
                    {done && i < current ? (
                      <Check className="size-5" />
                    ) : (
                      <Icon className="size-5" />
                    )}
                  </span>
                  <div className="pt-1.5">
                    <p className={cn("text-sm font-medium", !done && "text-[#9b95ab]")}>
                      {t(`stage.${stage.id}`)}
                    </p>
                    <p className="text-xs text-[#9b95ab]">
                      {done ? "" : `${t("track.est")} `}
                      {formatOrderDate(stageDate(stage.afterHours))}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
          {/* Items */}
          <section className="overflow-hidden rounded-2xl bg-white">
            <h2 className="font-display px-5 pt-5 text-lg font-bold text-[#3f2b85] md:px-6 md:pt-6">
              {t("track.items")}
            </h2>

            {/* Desktop table */}
            <table className="mt-4 hidden w-full text-left text-sm md:table">
              <thead className="bg-[#f4f0fb] text-xs tracking-wide text-[#3f2b85] uppercase">
                <tr>
                  <th className="px-6 py-3 font-medium">{t("shop.product")}</th>
                  <th className="px-4 py-3 font-medium">{t("product.size")}</th>
                  <th className="px-4 py-3 font-medium">{t("qty.label")}</th>
                  <th className="px-6 py-3 text-right font-medium">{t("track.price")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f0eef5]">
                {order.lines.map((line) => (
                  <tr key={`${line.slug}-${line.colour}-${line.size}`}>
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-4">
                        <div className="relative h-16 w-[52px] shrink-0 overflow-hidden rounded-lg bg-[#f4efe9]">
                          <Image
                            src={line.image}
                            alt={line.name}
                            fill
                            sizes="52px"
                            className="object-cover object-top"
                          />
                        </div>
                        <div>
                          <Link
                            href={`/product/${line.slug}`}
                            className="font-medium hover:underline"
                          >
                            {line.name}
                          </Link>
                          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[#5c5668]">
                            <span
                              className="size-3 rounded-full ring-1 ring-black/10"
                              style={{ backgroundColor: line.colourHex }}
                            />
                            {line.colour}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4">{line.size}</td>
                    <td className="px-4">{line.quantity}</td>
                    <td className="px-6 text-right font-medium">
                      <Price ngn={line.price * line.quantity} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Phone cards */}
            <ul className="mt-4 divide-y divide-[#f0eef5] md:hidden">
              {order.lines.map((line) => (
                <li
                  key={`${line.slug}-${line.colour}-${line.size}`}
                  className="flex items-center gap-3 px-5 py-3"
                >
                  <div className="relative h-[72px] w-[60px] shrink-0 overflow-hidden rounded-lg bg-[#f4efe9]">
                    <Image
                      src={line.image}
                      alt={line.name}
                      fill
                      sizes="60px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/product/${line.slug}`}
                      className="block truncate text-sm font-medium"
                    >
                      {line.name}
                    </Link>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-[#5c5668]">
                      <span
                        className="size-3 shrink-0 rounded-full ring-1 ring-black/10"
                        style={{ backgroundColor: line.colourHex }}
                      />
                      {t("track.lineMeta", {
                        colour: line.colour,
                        size: line.size,
                        qty: line.quantity,
                      })}
                    </p>
                  </div>
                  <p className="shrink-0 text-sm font-medium">
                    <Price ngn={line.price * line.quantity} />
                  </p>
                </li>
              ))}
            </ul>
          </section>

          {/* Summary + address */}
          <div className="space-y-5">
            <section className="rounded-2xl bg-white p-5 md:p-6">
              <h2 className="font-display text-lg font-bold text-[#3f2b85]">
                {t("track.paymentSummary")}
              </h2>
              <dl className="mt-4 space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#5c5668]">{t("summary.subtotal")}</dt>
                  <dd>
                    <Price ngn={order.subtotal + (order.promo?.amount ?? 0)} />
                  </dd>
                </div>
                {order.promo && (
                  <div className="flex justify-between text-green-700">
                    <dt>{t("checkout.discount", { code: order.promo.code })}</dt>
                    <dd>
                      −<Price ngn={order.promo.amount} />
                    </dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt className="text-[#5c5668]">{t("checkout.shipping")}</dt>
                  <dd>
                    <Price ngn={order.shipping} />
                  </dd>
                </div>
              </dl>
              <div className="mt-4 flex items-baseline justify-between border-t border-[#f0eef5] pt-4">
                <span className="font-medium">{t("summary.total")}</span>
                <span className="font-display text-2xl font-bold text-[#3f2b85]">
                  <Price ngn={order.total} />
                </span>
              </div>
            </section>

            <section className="rounded-2xl bg-white p-5 md:p-6">
              <h2 className="font-display flex items-center gap-2 text-lg font-bold text-[#3f2b85]">
                <MapPin className="size-5" /> {t("track.deliveringTo")}
              </h2>
              <address className="mt-3 text-sm leading-relaxed not-italic">
                <span className="font-medium">{order.customer.name}</span>
                {order.customer.business && <span> · {order.customer.business}</span>}
                <br />
                {order.customer.address}
                <br />
                {order.customer.city}, {order.customer.state}, {order.customer.country}
                <br />
                <span className="text-[#5c5668]">{order.customer.phone}</span>
              </address>
            </section>

            <p className="px-1 text-xs text-[#9b95ab]">
              {t("track.questions")}{" "}
              <Link href="/contact-us" className="text-brand underline underline-offset-4">
                {t("nav.contactUs")}
              </Link>{" "}
              {t("track.withNumber")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
