"use client";

import { useT } from "@/i18n/use-t";
import { colourName, productName } from "@/i18n/catalog";
import type { MessageKey } from "@/i18n/messages/en";

import Image from "@/components/ui/img";
import Link from "next/link";
import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "motion/react";
import { CreditCard, Landmark, Loader2, Lock, ShoppingBag, Tag, X } from "lucide-react";
import { formatNaira } from "@/data/catalog";
import { Price } from "@/components/ui/price";
import { useMoney } from "@/hooks/use-money";
import { SHIPPING_FEES, WHOLESALE_SHIPPING_FEES } from "@/data/site";
import { getWholesaleProduct } from "@/data/wholesale";
import { checkPromo } from "@/data/promo";
import { useLeads } from "@/store/leads";
import { bagCount, bagSubtotal, resolveLines, useBag } from "@/store/bag";
import { useOrders, type Customer, type OrderLine } from "@/store/orders";
import { resolveWholesale, useWholesale } from "@/store/wholesale";
import { useHydrated } from "@/hooks/use-hydrated";
import { guessCountry } from "@/lib/location";
import { Field, fieldStyles } from "@/components/pages/field";
import { Combobox } from "@/components/pages/combobox";
import { cn } from "@/lib/utils";

const NIGERIAN_STATES = [
  "Abia",
  "Adamawa",
  "Akwa Ibom",
  "Anambra",
  "Bauchi",
  "Bayelsa",
  "Benue",
  "Borno",
  "Cross River",
  "Delta",
  "Ebonyi",
  "Edo",
  "Ekiti",
  "Enugu",
  "FCT (Abuja)",
  "Gombe",
  "Imo",
  "Jigawa",
  "Kaduna",
  "Kano",
  "Katsina",
  "Kebbi",
  "Kogi",
  "Kwara",
  "Lagos",
  "Nasarawa",
  "Niger",
  "Ogun",
  "Ondo",
  "Osun",
  "Oyo",
  "Plateau",
  "Rivers",
  "Sokoto",
  "Taraba",
  "Yobe",
  "Zamfara",
];
const COUNTRIES = [
  "Nigeria",
  "Ghana",
  "United Kingdom",
  "United States",
  "Canada",
  "South Africa",
  "Kenya",
  "Other",
];
/** Checkout's starting country: the visitor's own when listed, "Other" abroad, else Nigeria. */
function defaultCountry() {
  const code = guessCountry();
  if (!code) return "Nigeria";
  const listed = Object.entries(COUNTRY_CODES).find(([, c]) => c === code);
  return listed ? listed[0] : "Other";
}

// Region codes so country names can be shown in the shopper's language (the saved value stays English)
const COUNTRY_CODES: Record<string, string> = {
  Nigeria: "NG",
  Ghana: "GH",
  "United Kingdom": "GB",
  "United States": "US",
  Canada: "CA",
  "South Africa": "ZA",
  Kenya: "KE",
};

const schema = z.object({
  name: z.string().trim().min(2, "Enter your full name"),
  email: z.email("Enter a valid email address"),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9\s-]{7,16}$/, "Enter a valid phone number"),
  country: z.string().min(1, "Select your country"),
  state: z.string().trim().min(2, "Enter your state or region"),
  city: z.string().trim().min(2, "Enter your city"),
  zip: z.string().trim().max(12).optional(),
  address: z.string().trim().min(6, "Enter your street address"),
  business: z.string().trim().max(80).optional(),
});
type Values = z.infer<typeof schema>;

export function shippingFee(country: string, state: string, fees = SHIPPING_FEES) {
  if (!country) return null;
  if (country !== "Nigeria") return fees.international;
  if (!state) return null;
  return state === "Lagos" ? fees.lagos : fees.nigeria;
}

type SummaryRow = {
  key: string;
  image: string;
  name: string;
  badge: number;
  hexes: string[];
  meta: string;
  price: number;
};

const SIZE_ORDER = ["S", "M", "L", "XL", "2XL"];

/** Retail checkout (the bag) and wholesale checkout share this form, summary and payment step. */
export function Checkout({ variant = "retail" }: { variant?: "retail" | "wholesale" }) {
  const isWholesale = variant === "wholesale";
  const { format: money, isNaira } = useMoney();
  const { t, locale } = useT();
  const countryLabel = useCallback(
    (name: string) => {
      if (name === "Other") return t("checkout.countryOther");
      const code = COUNTRY_CODES[name];
      try {
        return code ? (new Intl.DisplayNames([locale], { type: "region" }).of(code) ?? name) : name;
      } catch {
        return name;
      }
    },
    [locale, t],
  );
  const router = useRouter();
  const hydrated = useHydrated();
  const lines = useBag((state) => state.lines);
  const clearBag = useBag((state) => state.clear);
  const wholesaleItems = useWholesale((state) => state.items);
  const clearWholesale = useWholesale((state) => state.clear);
  const placeOrder = useOrders((state) => state.place);
  const [step, setStep] = useState<"details" | "payment">("details");
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [method, setMethod] = useState<"card" | "transfer">("card");
  const [paying, setPaying] = useState(false);
  // Discount code (retail only). A code saved from the welcome pop-up is applied for the shopper.
  const savedCode = useLeads((state) => state.code);
  const hasOrdered = useOrders((state) => state.orders.some((o) => o.kind !== "wholesale"));
  const [promoInput, setPromoInput] = useState("");
  const [promoCode, setPromoCode] = useState<string | null>(null);
  const [removedSaved, setRemovedSaved] = useState(false);
  const [promoError, setPromoError] = useState("");

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    // Start on the visitor's own country when we list it (this form only renders in the browser)
    defaultValues: { country: defaultCountry(), state: "" },
  });

  const country = watch("country");
  const state = watch("state");
  const items = resolveLines(lines);
  const wholesaleLines = resolveWholesale(wholesaleItems);

  const rows: SummaryRow[] = isWholesale
    ? wholesaleLines.map((line) => {
        const designs = Object.keys(line.breakdown).filter((d) =>
          Object.values(line.breakdown[d]).some((n) => (n ?? 0) > 0),
        );
        const bySize = SIZE_ORDER.map((size) => [
          size,
          designs.reduce((n, d) => n + (line.breakdown[d][size as never] ?? 0), 0),
        ]).filter(([, n]) => (n as number) > 0);
        const info = (name: string) => line.product.designs.find((d) => d.name === name);
        return {
          key: line.product.slug,
          image: info(designs[0])?.image ?? line.product.designs[0].image,
          name: productName(locale, line.product),
          badge: line.pieces,
          hexes: designs.map((d) => info(d)?.hex ?? "#ccc"),
          meta: `${designs.length > 1 ? t("ws.designs", { count: designs.length }) : designs[0]} · ${bySize
            .map(([size, n]) => `${size}×${n}`)
            .join(" ")} · ${money(line.unit)}${t("ws.perPiece")}`,
          price: line.total,
        };
      })
    : items.map((item) => ({
        key: item.key,
        image: item.colourInfo.image,
        name: productName(locale, item.product),
        badge: item.quantity,
        hexes: [item.colourInfo.hex],
        meta: t("product.colourSize", { colour: colourName(locale, item.colour), size: item.size }),
        price: item.product.price * item.quantity,
      }));

  const count = isWholesale
    ? wholesaleLines.reduce((n, line) => n + line.pieces, 0)
    : bagCount(lines);
  const subtotal = isWholesale
    ? wholesaleLines.reduce((n, line) => n + line.baseTotal, 0)
    : bagSubtotal(lines);
  const discount = isWholesale
    ? wholesaleLines.reduce((n, line) => n + (line.baseTotal - line.total), 0)
    : 0;
  const fee = shippingFee(country, state, isWholesale ? WHOLESALE_SHIPPING_FEES : SHIPPING_FEES);
  const appliedCode = isWholesale
    ? null
    : (promoCode ?? (!removedSaved && savedCode && !hasOrdered ? savedCode : null));
  const promoCheck = appliedCode ? checkPromo(appliedCode, subtotal, hasOrdered) : null;
  const promoAmount = promoCheck?.ok ? promoCheck.amount : 0;
  const total = subtotal - discount - promoAmount + (fee ?? 0);

  const applyPromo = (event: React.FormEvent) => {
    event.preventDefault();
    if (!promoInput.trim()) return;
    const result = checkPromo(promoInput, subtotal, hasOrdered);
    if (!result.ok) {
      setPromoError(result.reason);
      return;
    }
    setPromoError("");
    setPromoCode(promoInput.trim().toUpperCase());
    setPromoInput("");
  };
  const removePromo = () => {
    setPromoCode(null);
    setRemovedSaved(true);
  };

  if (!hydrated) return <div className="min-h-[60vh]" />;

  if (rows.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <ShoppingBag className="text-muted size-10" strokeWidth={1.25} />
        <h1 className="text-2xl">{isWholesale ? t("checkout.emptyWholesale") : t("bag.empty")}</h1>
        <p className="text-muted">
          {isWholesale ? t("checkout.emptyWholesaleBody") : t("checkout.emptyBody")}
        </p>
        <Link
          href={isWholesale ? "/wholesale" : "/shop"}
          className="bg-brand mt-2 rounded-lg px-8 py-3 text-white"
        >
          {isWholesale ? t("checkout.browseWholesale") : t("nav.shopAll")}
        </Link>
      </div>
    );
  }

  // Validation messages and code errors are stored in English; show them in the shopper's language
  const err = (key: keyof Values) =>
    errors[key] ? t(`checkout.err.${key}` as MessageKey) : undefined;
  const promoMessage = (reason: string) =>
    reason === "This code is for your first order only."
      ? t("checkout.codeFirstOnly")
      : t("checkout.codeInvalid");
  const describe = (key: keyof Values) => (errors[key] ? `checkout-${key}-error` : undefined);
  const input = (key: keyof Values) => ({
    id: `checkout-${key}`,
    "aria-invalid": !!errors[key],
    "aria-describedby": describe(key),
    ...register(key),
  });

  const pay = async () => {
    if (!customer || fee === null) return;
    setPaying(true);
    // Test mode: no payment provider yet. Paystack or Flutterwave plugs in here.
    await new Promise((resolve) => setTimeout(resolve, 1400));
    const orderLines: OrderLine[] = isWholesale
      ? wholesaleLines.flatMap((line) =>
          Object.entries(line.breakdown).flatMap(([design, sizes]) => {
            const info = getWholesaleProduct(line.product.slug)?.designs.find(
              (d) => d.name === design,
            );
            return Object.entries(sizes)
              .filter(([, n]) => (n ?? 0) > 0)
              .map(([size, n]) => ({
                slug: line.product.slug,
                name: productName(locale, line.product),
                image: info?.image ?? line.product.designs[0].image,
                colour: design,
                colourHex: info?.hex ?? "#ccc",
                size,
                quantity: n ?? 0,
                price: line.unit,
              }));
          }),
        )
      : items.map((item) => ({
          slug: item.slug,
          name: productName(locale, item.product),
          image: item.colourInfo.image,
          colour: item.colour,
          colourHex: item.colourInfo.hex,
          size: item.size,
          quantity: item.quantity,
          price: item.product.price,
        }));
    const order = placeOrder({
      lines: orderLines,
      subtotal: subtotal - discount - promoAmount,
      promo:
        promoAmount > 0 && appliedCode ? { code: appliedCode, amount: promoAmount } : undefined,
      shipping: fee,
      total,
      customer,
      kind: variant,
    });
    if (isWholesale) clearWholesale();
    else clearBag();
    router.replace(`/order-complete?order=${order.trackingNumber}`);
  };

  return (
    <div className="mx-auto grid max-w-[2400px] gap-12 px-4 pt-8 pb-20 md:px-[60px] md:pt-10 md:pb-[120px] lg:grid-cols-[582fr_585fr] lg:gap-[153px]">
      {/* Left: details then payment */}
      <div>
        <ol aria-label={t("checkout.steps")} className="mb-8 flex items-center gap-3 text-sm">
          {[t("checkout.stepShipping"), t("checkout.stepPayment"), t("checkout.stepDone")].map(
            (label, i) => {
              const index = step === "details" ? 0 : 1;
              return (
                <li key={label} className="flex items-center gap-3">
                  <span
                    className={cn(
                      "grid size-6 place-items-center rounded-full text-xs",
                      i <= index ? "bg-brand text-white" : "border border-[#cdc7d9] text-[#9b95ab]",
                    )}
                  >
                    {i + 1}
                  </span>
                  <span className={i <= index ? "text-[#16121f]" : "text-[#9b95ab]"}>{label}</span>
                  {i < 2 && <span className="h-px w-6 bg-[#cdc7d9]" />}
                </li>
              );
            },
          )}
        </ol>

        <AnimatePresence mode="wait" initial={false}>
          {step === "details" ? (
            <motion.form
              key="details"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              noValidate
              suppressHydrationWarning
              onSubmit={handleSubmit((values) => {
                setCustomer(values);
                setStep("payment");
                window.scrollTo({ top: 0, behavior: "smooth" });
              })}
              className="space-y-5"
            >
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-[28px] text-[#3b3546]">{t("checkout.shippingAddress")}</h1>
                {isWholesale && (
                  <span className="bg-lilac rounded-full px-3 py-1 text-xs font-medium text-[#3f2b85]">
                    {t("checkout.wholesaleOrder")}
                  </span>
                )}
              </div>
              {isWholesale && (
                <Field
                  id="checkout-business"
                  label={t("checkout.business")}
                  error={err("business")}
                >
                  <input
                    {...input("business")}
                    autoComplete="organization"
                    placeholder={t("checkout.businessPlaceholder")}
                    className={fieldStyles}
                  />
                </Field>
              )}
              <Field id="checkout-name" label={t("checkout.name")} error={err("name")}>
                <input
                  {...input("name")}
                  autoComplete="name"
                  placeholder={t("checkout.namePlaceholder")}
                  className={fieldStyles}
                />
              </Field>
              <div className="grid gap-5 sm:grid-cols-2 sm:gap-4">
                <Field id="checkout-email" label={t("newsletter.emailLabel")} error={err("email")}>
                  <input
                    {...input("email")}
                    type="email"
                    autoComplete="email"
                    placeholder={t("newsletter.placeholder")}
                    className={fieldStyles}
                  />
                </Field>
                <Field id="checkout-phone" label={t("checkout.phone")} error={err("phone")}>
                  <input
                    {...input("phone")}
                    type="tel"
                    autoComplete="tel"
                    placeholder="+234 90 1234 5678"
                    className={fieldStyles}
                  />
                </Field>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 sm:gap-4">
                <Field id="checkout-country" label={t("checkout.country")} error={err("country")}>
                  <Controller
                    control={control}
                    name="country"
                    render={({ field }) => (
                      <Combobox
                        id="checkout-country"
                        value={field.value}
                        onChange={(value) => {
                          field.onChange(value);
                          setValue("state", "");
                        }}
                        options={COUNTRIES}
                        labelOf={countryLabel}
                        searchPlaceholder={t("combobox.search")}
                        placeholder={t("checkout.selectCountry")}
                        invalid={!!errors.country}
                        describedBy={describe("country")}
                      />
                    )}
                  />
                </Field>
                <Field id="checkout-state" label={t("checkout.state")} error={err("state")}>
                  {country === "Nigeria" ? (
                    <Controller
                      control={control}
                      name="state"
                      render={({ field }) => (
                        <Combobox
                          id="checkout-state"
                          value={field.value}
                          onChange={(value) => field.onChange(value)}
                          options={NIGERIAN_STATES}
                          searchPlaceholder={t("combobox.search")}
                          placeholder={t("checkout.selectState")}
                          invalid={!!errors.state}
                          describedBy={describe("state")}
                        />
                      )}
                    />
                  ) : (
                    <input
                      {...input("state")}
                      placeholder={t("checkout.stateRegion")}
                      className={fieldStyles}
                    />
                  )}
                </Field>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 sm:gap-4">
                <Field id="checkout-city" label={t("checkout.city")} error={err("city")}>
                  <input
                    {...input("city")}
                    autoComplete="address-level2"
                    placeholder={t("checkout.city")}
                    className={fieldStyles}
                  />
                </Field>
                <Field id="checkout-zip" label={t("checkout.zip")} error={err("zip")}>
                  <input
                    {...input("zip")}
                    autoComplete="postal-code"
                    placeholder={t("checkout.zipPlaceholder")}
                    className={fieldStyles}
                  />
                </Field>
              </div>
              <Field id="checkout-address" label={t("checkout.address")} error={err("address")}>
                <input
                  {...input("address")}
                  autoComplete="street-address"
                  placeholder={t("checkout.addressPlaceholder")}
                  className={fieldStyles}
                />
              </Field>
              <button
                type="submit"
                className="bg-brand h-14 w-full rounded-lg text-xl text-white transition-colors hover:bg-[#6a3ee6]"
              >
                {t("checkout.continue")}
              </button>
            </motion.form>
          ) : (
            <motion.div
              key="payment"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              className="space-y-6"
            >
              <h1 className="text-[28px] text-[#3b3546]">{t("checkout.stepPayment")}</h1>
              {customer && (
                <div className="flex items-start justify-between gap-4 rounded-lg border border-[#cdc7d9] p-5 text-sm leading-relaxed">
                  <div>
                    <p className="font-medium">{customer.name}</p>
                    <p>
                      {customer.address}, {customer.city}, {customer.state}, {customer.country}
                    </p>
                    <p className="text-muted">
                      {customer.email} · {customer.phone}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep("details")}
                    className="text-brand shrink-0 font-medium underline underline-offset-4"
                  >
                    {t("checkout.edit")}
                  </button>
                </div>
              )}

              <fieldset className="space-y-3">
                <legend className="mb-3 text-lg">{t("checkout.method")}</legend>
                {[
                  { id: "card", label: t("checkout.card"), icon: CreditCard },
                  { id: "transfer", label: t("checkout.transfer"), icon: Landmark },
                ].map((option) => (
                  <label
                    key={option.id}
                    className={cn(
                      "flex cursor-pointer items-center gap-4 rounded-lg border p-4 transition-colors",
                      method === option.id ? "border-brand bg-[#f6f2ff]" : "border-[#cdc7d9]",
                    )}
                  >
                    <input
                      type="radio"
                      name="method"
                      checked={method === option.id}
                      onChange={() => setMethod(option.id as typeof method)}
                      className="accent-[#7f53f3]"
                    />
                    <option.icon className="size-5" strokeWidth={1.5} />
                    {option.label}
                  </label>
                ))}
              </fieldset>

              <p className="rounded-lg bg-[#fff6db] px-4 py-3 text-sm text-[#6b5200]">
                {t("checkout.testMode")}
              </p>

              <button
                type="button"
                onClick={pay}
                disabled={paying}
                className="bg-brand flex h-14 w-full items-center justify-center gap-2 rounded-lg text-xl text-white transition-colors hover:bg-[#6a3ee6] disabled:opacity-80"
              >
                {paying ? (
                  <>
                    <Loader2 className="size-5 animate-spin" /> {t("checkout.processing")}
                  </>
                ) : (
                  <>
                    <Lock className="size-5" /> {t("checkout.pay", { amount: formatNaira(total) })}
                  </>
                )}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Right: order summary */}
      <aside aria-label={t("checkout.summary")} className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-2xl bg-[#f6f4fa] p-5 md:p-7">
          <div className="flex items-baseline justify-between">
            <h2 className="font-display text-xl font-bold text-[#3f2b85]">
              {t("checkout.summary")}
            </h2>
            <span className="text-sm text-[#5c5668]">
              {isWholesale
                ? t("ws.pieces", { count })
                : t(count === 1 ? "checkout.itemOne" : "checkout.items", { count })}
            </span>
          </div>

          <ul className="mt-5 max-h-[420px] space-y-3 overflow-y-auto pr-1">
            {rows.map((row) => (
              <li key={row.key} className="flex items-center gap-3 rounded-xl bg-white p-2.5">
                <div className="relative h-[72px] w-[60px] shrink-0 overflow-hidden rounded-lg bg-[#f4efe9]">
                  <Image
                    src={row.image}
                    alt={row.name}
                    fill
                    sizes="60px"
                    className="object-cover object-top"
                  />
                  <span className="bg-ink absolute top-1 right-1 grid h-5 min-w-5 place-items-center rounded-full px-1 text-[11px] text-white">
                    {row.badge}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{row.name}</p>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-[#5c5668]">
                    <span className="flex shrink-0 -space-x-1">
                      {row.hexes.map((hex, i) => (
                        <span
                          key={i}
                          className="size-3 rounded-full ring-1 ring-white"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </span>
                    <span className="truncate">{row.meta}</span>
                  </p>
                </div>
                <p className="shrink-0 text-sm font-medium">
                  <Price ngn={row.price} />
                </p>
              </li>
            ))}
          </ul>

          {!isWholesale && (
            <div className="mt-5 border-t border-[#e4e0ee] pt-5">
              {promoAmount > 0 && appliedCode ? (
                <div className="flex items-center justify-between rounded-lg bg-[#f6f2ff] px-3 py-2.5 text-sm">
                  <span className="flex items-center gap-2">
                    <Tag className="text-brand size-4" />
                    <span className="font-medium tracking-wide">{appliedCode}</span>
                    <span className="text-[#5c5668]">applied</span>
                  </span>
                  <button
                    type="button"
                    onClick={removePromo}
                    disabled={paying}
                    aria-label={t("checkout.removeCode", { code: appliedCode })}
                    className="grid size-7 place-items-center rounded-full text-[#5c5668] hover:bg-white hover:text-[#16121f]"
                  >
                    <X className="size-4" />
                  </button>
                </div>
              ) : (
                <form onSubmit={applyPromo} noValidate>
                  <label htmlFor="promo-code" className="text-sm text-[#5c5668]">
                    {t("checkout.discountCode")}
                  </label>
                  <div className="mt-1.5 flex gap-2">
                    <input
                      id="promo-code"
                      value={promoInput}
                      onChange={(e) => {
                        setPromoInput(e.target.value);
                        setPromoError("");
                      }}
                      placeholder={t("checkout.enterCode")}
                      autoCapitalize="characters"
                      aria-invalid={!!promoError}
                      aria-describedby={promoError ? "promo-error" : undefined}
                      className={cn(
                        "focus:border-brand focus:ring-brand/15 h-11 min-w-0 flex-1 rounded-lg border border-[#cdc7d9] bg-white px-3 text-sm uppercase placeholder:normal-case focus:ring-4 focus:outline-none",
                        promoError && "border-red-500",
                      )}
                    />
                    <button
                      type="submit"
                      className="h-11 shrink-0 rounded-lg border border-[#16121f] px-4 text-sm transition-colors hover:bg-[#16121f] hover:text-white"
                    >
                      {t("checkout.apply")}
                    </button>
                  </div>
                  {promoError && (
                    <p id="promo-error" role="alert" className="mt-1.5 text-sm text-red-600">
                      {promoMessage(promoError)}
                    </p>
                  )}
                </form>
              )}
            </div>
          )}

          <dl className="mt-5 space-y-2.5 border-t border-[#e4e0ee] pt-5 text-sm">
            <div className="flex justify-between">
              <dt className="text-[#5c5668]">{t("summary.subtotal")}</dt>
              <dd>
                <Price ngn={subtotal} />
              </dd>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-green-700">
                <dt>{t("checkout.volumeDiscount")}</dt>
                <dd>
                  −<Price ngn={discount} />
                </dd>
              </div>
            )}
            {promoAmount > 0 && (
              <div className="flex justify-between text-green-700">
                <dt>{t("checkout.discount", { code: appliedCode ?? "" })}</dt>
                <dd>
                  −<Price ngn={promoAmount} />
                </dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-[#5c5668]">{t("checkout.shipping")}</dt>
              <dd>
                {fee === null ? (
                  <span className="text-[#9b95ab]">{t("checkout.selectYourState")}</span>
                ) : (
                  <>
                    <span className="mr-1.5 text-xs text-[#9b95ab]">
                      {country !== "Nigeria"
                        ? t("checkout.international")
                        : state === "Lagos"
                          ? "Lagos"
                          : "Nigeria"}
                    </span>
                    <Price ngn={fee} />
                  </>
                )}
              </dd>
            </div>
          </dl>
          <div className="mt-5 flex items-baseline justify-between border-t border-[#e4e0ee] pt-5">
            <span className="font-medium">{t("summary.total")}</span>
            <span className="font-display text-2xl font-bold text-[#3f2b85]">
              <Price ngn={total} />
            </span>
          </div>
        </div>
        {!isNaira && (
          <p className="mt-3 rounded-xl bg-[#f4f0fb] px-3 py-2 text-center text-xs text-[#5c5668]">
            {t("checkout.chargedNaira", { amount: formatNaira(total) })}
          </p>
        )}
        <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-[#9b95ab]">
          <Lock className="size-3.5" /> {t("bag.checkout")}
        </p>
      </aside>
    </div>
  );
}
