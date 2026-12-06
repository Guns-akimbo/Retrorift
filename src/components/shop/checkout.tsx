"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, CreditCard, Landmark, Loader2, Lock, ShoppingBag } from "lucide-react";
import { formatNaira } from "@/data/catalog";
import { SHIPPING_FEES } from "@/data/site";
import { bagSubtotal, resolveLines, useBag } from "@/store/bag";
import { useOrders, type Customer } from "@/store/orders";
import { useHydrated } from "@/hooks/use-hydrated";
import { Field, fieldStyles } from "@/components/pages/field";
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
});
type Values = z.infer<typeof schema>;

export function shippingFee(country: string, state: string) {
  if (!country) return null;
  if (country !== "Nigeria") return SHIPPING_FEES.international;
  if (!state) return null;
  return state === "Lagos" ? SHIPPING_FEES.lagos : SHIPPING_FEES.nigeria;
}

function SelectField({
  id,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & { id: string }) {
  return (
    <div className="relative">
      <select
        id={id}
        {...props}
        className={cn(fieldStyles, "appearance-none pr-10 invalid:text-[#b3b5c2]")}
      >
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2" />
    </div>
  );
}

export function Checkout() {
  const router = useRouter();
  const hydrated = useHydrated();
  const lines = useBag((state) => state.lines);
  const clearBag = useBag((state) => state.clear);
  const placeOrder = useOrders((state) => state.place);
  const [step, setStep] = useState<"details" | "payment">("details");
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [method, setMethod] = useState<"card" | "transfer">("card");
  const [paying, setPaying] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { country: "Nigeria", state: "" },
  });

  const country = watch("country");
  const state = watch("state");
  const items = resolveLines(lines);
  const subtotal = bagSubtotal(lines);
  const fee = shippingFee(country, state);
  const total = subtotal + (fee ?? 0);

  if (!hydrated) return <div className="min-h-[60vh]" />;

  if (items.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <ShoppingBag className="text-muted size-10" strokeWidth={1.25} />
        <h1 className="text-2xl">Your bag is empty</h1>
        <p className="text-muted">Add something you love, then come back to check out.</p>
        <Link href="/shop" className="bg-brand mt-2 rounded-lg px-8 py-3 text-white">
          Shop all products
        </Link>
      </div>
    );
  }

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
    const order = placeOrder({
      lines: items.map((item) => ({
        slug: item.slug,
        name: item.product.name,
        image: item.colourInfo.image,
        colour: item.colour,
        colourHex: item.colourInfo.hex,
        size: item.size,
        quantity: item.quantity,
        price: item.product.price,
      })),
      subtotal,
      shipping: fee,
      total,
      customer,
    });
    clearBag();
    router.replace(`/order-complete?order=${order.trackingNumber}`);
  };

  return (
    <div className="mx-auto grid max-w-[1440px] gap-12 px-4 pt-8 pb-20 md:px-[60px] md:pt-10 md:pb-[120px] lg:grid-cols-[582fr_585fr] lg:gap-[153px]">
      {/* Left: details then payment */}
      <div>
        <ol aria-label="Checkout steps" className="mb-8 flex items-center gap-3 text-sm">
          {["Shipping", "Payment", "Done"].map((label, i) => {
            const index = step === "details" ? 0 : 1;
            return (
              <li key={label} className="flex items-center gap-3">
                <span
                  className={cn(
                    "grid size-6 place-items-center rounded-full text-xs",
                    i <= index ? "bg-brand text-white" : "border border-[#c9cbd4] text-[#9a9cab]",
                  )}
                >
                  {i + 1}
                </span>
                <span className={i <= index ? "text-[#121214]" : "text-[#9a9cab]"}>{label}</span>
                {i < 2 && <span className="h-px w-6 bg-[#c9cbd4]" />}
              </li>
            );
          })}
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
              <h1 className="text-[32px] text-[#3a3a40]">Shipping Address</h1>
              <Field id="checkout-name" label="Name" error={errors.name?.message}>
                <input
                  {...input("name")}
                  autoComplete="name"
                  placeholder="Enter your full name"
                  className={fieldStyles}
                />
              </Field>
              <div className="grid gap-5 sm:grid-cols-2 sm:gap-4">
                <Field id="checkout-email" label="Email Address" error={errors.email?.message}>
                  <input
                    {...input("email")}
                    type="email"
                    autoComplete="email"
                    placeholder="Enter your email address"
                    className={fieldStyles}
                  />
                </Field>
                <Field id="checkout-phone" label="Phone Number" error={errors.phone?.message}>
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
                <Field id="checkout-country" label="Country" error={errors.country?.message}>
                  <SelectField
                    {...input("country")}
                    onChange={(event) => {
                      setValue("country", event.target.value, { shouldValidate: true });
                      setValue("state", "");
                    }}
                  >
                    {COUNTRIES.map((name) => (
                      <option key={name}>{name}</option>
                    ))}
                  </SelectField>
                </Field>
                <Field id="checkout-state" label="State" error={errors.state?.message}>
                  {country === "Nigeria" ? (
                    <SelectField {...input("state")} required>
                      <option value="">Select state</option>
                      {NIGERIAN_STATES.map((name) => (
                        <option key={name}>{name}</option>
                      ))}
                    </SelectField>
                  ) : (
                    <input
                      {...input("state")}
                      placeholder="State or region"
                      className={fieldStyles}
                    />
                  )}
                </Field>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 sm:gap-4">
                <Field id="checkout-city" label="City" error={errors.city?.message}>
                  <input
                    {...input("city")}
                    autoComplete="address-level2"
                    placeholder="City"
                    className={fieldStyles}
                  />
                </Field>
                <Field id="checkout-zip" label="ZIP Code (optional)" error={errors.zip?.message}>
                  <input
                    {...input("zip")}
                    autoComplete="postal-code"
                    placeholder="ZIP code"
                    className={fieldStyles}
                  />
                </Field>
              </div>
              <Field id="checkout-address" label="Address" error={errors.address?.message}>
                <input
                  {...input("address")}
                  autoComplete="street-address"
                  placeholder="Street name, house number, apartment or suite"
                  className={fieldStyles}
                />
              </Field>
              <button
                type="submit"
                className="bg-brand h-14 w-full rounded-lg text-xl text-white transition-colors hover:bg-[#6a3ee6]"
              >
                Continue to payment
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
              <h1 className="text-[32px] text-[#3a3a40]">Payment</h1>
              {customer && (
                <div className="flex items-start justify-between gap-4 rounded-lg border border-[#c9cbd4] p-5 text-sm leading-relaxed">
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
                    Edit
                  </button>
                </div>
              )}

              <fieldset className="space-y-3">
                <legend className="mb-3 text-lg">Payment method</legend>
                {[
                  { id: "card", label: "Debit or credit card", icon: CreditCard },
                  { id: "transfer", label: "Bank transfer", icon: Landmark },
                ].map((option) => (
                  <label
                    key={option.id}
                    className={cn(
                      "flex cursor-pointer items-center gap-4 rounded-lg border p-4 transition-colors",
                      method === option.id ? "border-brand bg-[#f6f2ff]" : "border-[#c9cbd4]",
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
                Test mode: no money is taken. A payment provider (Paystack or Flutterwave) connects
                here before launch.
              </p>

              <button
                type="button"
                onClick={pay}
                disabled={paying}
                className="bg-brand flex h-14 w-full items-center justify-center gap-2 rounded-lg text-xl text-white transition-colors hover:bg-[#6a3ee6] disabled:opacity-80"
              >
                {paying ? (
                  <>
                    <Loader2 className="size-5 animate-spin" /> Processing…
                  </>
                ) : (
                  <>
                    <Lock className="size-5" /> Pay {formatNaira(total)}
                  </>
                )}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Right: order summary */}
      <aside aria-label="Order summary" className="lg:sticky lg:top-28 lg:self-start">
        <h2 className="border-b border-[#c9cbd4] pb-5 text-[32px] text-[#3a3a40]">Order Summary</h2>
        <ul className="max-h-[520px] space-y-4 overflow-y-auto py-6 pr-1">
          {items.map((item) => (
            <li key={item.key} className="flex gap-3">
              <div className="relative h-[114px] w-[134px] shrink-0 overflow-hidden bg-[#f2f0ee]">
                <Image
                  src={item.colourInfo.image}
                  alt={item.product.name}
                  fill
                  sizes="134px"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 items-end justify-between gap-3">
                <div className="space-y-1.5 self-start text-base text-[#3a3a40]">
                  <p>{item.quantity}x</p>
                  <p>{item.product.name}</p>
                  <p className="text-[#9a9cab]">Size: {item.size}</p>
                  <span
                    title={item.colour}
                    className="block size-5 rounded-full ring-1 ring-black/10"
                    style={{ backgroundColor: item.colourInfo.hex }}
                  />
                </div>
                <p className="text-base text-[#3a3a40]">
                  {formatNaira(item.product.price * item.quantity)}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <dl className="space-y-3 text-xl text-[#56565f]">
          <div className="flex justify-between">
            <dt>Subtotal</dt>
            <dd className="text-[#121214]">{formatNaira(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Shipping</dt>
            <dd className="text-[#121214]">
              {fee === null ? (
                <span className="text-base text-[#9a9cab]">Select your state</span>
              ) : (
                formatNaira(fee)
              )}
            </dd>
          </div>
        </dl>
        <div className="mt-8 flex justify-between border-t border-[#c9cbd4] pt-8 text-[28px] text-[#3a3a40]">
          <span>Total</span>
          <span className="text-[#121214]">{formatNaira(total)}</span>
        </div>
      </aside>
    </div>
  );
}
