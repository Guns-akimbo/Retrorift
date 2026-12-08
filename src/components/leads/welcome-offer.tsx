"use client";

import Image from "@/components/ui/img";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy, X } from "lucide-react";
import { z } from "zod";
import { useLeads } from "@/store/leads";
import { useBag } from "@/store/bag";
import { useOrders } from "@/store/orders";
import { useFocusTrap } from "@/hooks/use-focus-trap";
import { useHydrated } from "@/hooks/use-hydrated";
import { copyWithToast } from "@/lib/notify";
import { cn } from "@/lib/utils";
import { useT } from "@/i18n/use-t";

// When to ask. CONFIRM: timings are a starting point to tune with real traffic.
const DELAY_MS = 12_000;
const SCROLL_SHARE = 0.45;
const SNOOZE_DAYS = 7;
// Never interrupt someone paying, tracking an order or buying wholesale (the offer is retail).
const QUIET_PATHS = ["/checkout", "/order-complete", "/track-order", "/wholesale", "/contact-us"];

const emailSchema = z.email();

/**
 * "10% off your first order" from the Figma design: asks once per visitor for their email, after
 * a short delay, a good scroll, or when they move to leave. Hands over the code on sign-up.
 */
export function WelcomeOffer() {
  const hydrated = useHydrated();
  const { t } = useT();
  const pathname = usePathname();
  const bagOpen = useBag((s) => s.isOpen);
  const { email: signedUp, popupDismissedAt, subscribe, dismissPopup } = useLeads();
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState<string | null>(null);
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  useFocusTrap(dialogRef, open);

  const [loadedAt] = useState(() => Date.now());
  const snoozed =
    !!popupDismissedAt &&
    loadedAt - new Date(popupDismissedAt).getTime() < SNOOZE_DAYS * 86_400_000;
  const quiet = QUIET_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  // The offer is for first orders, so people who already ordered here aren't asked
  const hasOrdered = useOrders((s) => s.orders.some((o) => o.kind !== "wholesale"));
  const eligible = hydrated && !signedUp && !snoozed && !quiet && !hasOrdered;

  const show = useCallback(() => {
    if (!useBag.getState().isOpen) setOpen(true);
  }, []);

  // Triggers: time on site, scroll depth, or the pointer heading for the tab bar (desktop)
  useEffect(() => {
    if (!eligible || open) return;
    const timer = setTimeout(show, DELAY_MS);
    const onScroll = () => {
      const share = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
      if (share > SCROLL_SHARE) show();
    };
    const onLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !e.relatedTarget) show();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [eligible, open, show]);

  const close = useCallback(() => {
    setOpen(false);
    if (!code) dismissPopup();
  }, [code, dismissPopup]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    // Desktop only: focusing on phones would pop the keyboard over the offer
    const focus = setTimeout(() => {
      if (window.matchMedia("(min-width: 640px)").matches)
        inputRef.current?.focus({ preventScroll: true });
    }, 300);
    return () => {
      document.removeEventListener("keydown", onKey);
      clearTimeout(focus);
    };
  }, [open, close]);

  // Close if the bag opens on top
  if (bagOpen && open) setOpen(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailSchema.safeParse(value.trim()).success) {
      setError(t("form.invalidEmail"));
      return;
    }
    setError("");
    setCode(subscribe(value, "welcome-popup"));
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <button
            type="button"
            aria-label={t("common.close")}
            tabIndex={-1}
            onClick={close}
            className="absolute inset-0 bg-[#16121f]/45"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="welcome-title"
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.65, 0, 0.35, 1] }}
            ref={dialogRef}
            className="relative grid max-h-[100dvh] w-full overflow-x-hidden overflow-y-auto rounded-t-3xl bg-white sm:max-w-[937px] sm:grid-cols-[356fr_581fr] sm:rounded-none"
          >
            <div className="relative h-36 sm:h-auto sm:min-h-[474px]">
              <Image
                src="/images/lookbook/gallery-joggers.webp"
                alt=""
                fill
                sizes="(min-width: 640px) 356px, 100vw"
                className="object-cover object-[center_35%] sm:object-center"
              />
            </div>

            <button
              type="button"
              onClick={close}
              aria-label={t("common.close")}
              className="absolute top-3 right-3 z-10 grid size-10 place-items-center rounded-full bg-white/90 text-[#5c5668] transition-colors hover:text-[#16121f] sm:top-6 sm:right-6 sm:bg-transparent"
            >
              <X className="size-6" />
            </button>

            <div className="px-5 pt-6 pb-8 sm:px-[60px] sm:pt-[55px] sm:pb-[55px]">
              {code ? (
                <div aria-live="polite">
                  <h2
                    id="welcome-title"
                    className="font-display text-brand text-[clamp(2rem,4vw,3rem)] leading-none font-bold"
                  >
                    {t("welcome.youreIn")}
                  </h2>
                  <p className="mt-3 text-lg">{t("welcome.heresOffer")}</p>
                  <button
                    type="button"
                    onClick={() => copyWithToast(code, t("welcome.discountCode"))}
                    className="group mt-6 flex w-full items-center justify-between rounded-lg border-2 border-dashed border-[#c3b0fa] bg-[#f6f2ff] px-5 py-4 text-left"
                  >
                    <span>
                      <span className="block text-xs text-[#5c5668]">{t("welcome.yourCode")}</span>
                      <span className="text-2xl font-bold tracking-[0.12em] text-[#3f2b85] tabular-nums">
                        {code}
                      </span>
                    </span>
                    <span className="text-brand flex items-center gap-1.5 text-sm font-medium">
                      <Copy className="size-4" /> {t("common.copy")}
                    </span>
                  </button>
                  <p className="mt-3 flex items-center gap-1.5 text-sm text-[#5c5668]">
                    <Check className="size-4 text-green-700" /> {t("welcome.addedAtCheckout")}
                  </p>
                  <Link
                    href="/shop"
                    onClick={() => setOpen(false)}
                    className="bg-brand mt-6 flex h-14 w-full items-center justify-center rounded-lg text-base text-white transition-colors hover:bg-[#6a3ee6]"
                  >
                    {t("welcome.startShopping")}
                  </Link>
                </div>
              ) : (
                <>
                  <h2 id="welcome-title" className="font-display leading-[1.05] font-bold">
                    <span className="text-brand block text-[clamp(2.25rem,4.4vw,3.5rem)]">
                      {t("welcome.tenOff")}
                    </span>
                    <span className="block text-[clamp(1.75rem,3.6vw,3rem)]">
                      {t("welcome.firstOrder")}
                    </span>
                  </h2>
                  <p className="mt-3 text-lg sm:mt-5 sm:text-xl">{t("welcome.enterEmail")}</p>
                  <form onSubmit={submit} noValidate className="mt-5 sm:mt-[30px]">
                    <label htmlFor="welcome-email" className="block text-sm text-[#3b3546]">
                      {t("form.email")}
                    </label>
                    <input
                      ref={inputRef}
                      id="welcome-email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      placeholder="you@example.com"
                      value={value}
                      onChange={(e) => setValue(e.target.value)}
                      aria-invalid={!!error}
                      aria-describedby={error ? "welcome-error" : undefined}
                      className={cn(
                        "focus:border-brand focus:ring-brand/15 mt-2 h-12 w-full rounded-lg border border-[#cdc7d9] px-4 text-base placeholder:text-[#b6b0c4] focus:ring-4 focus:outline-none",
                        error && "border-red-500",
                      )}
                    />
                    {error && (
                      <p id="welcome-error" role="alert" className="mt-2 text-sm text-red-600">
                        {error}
                      </p>
                    )}
                    <button
                      type="submit"
                      className="bg-brand mt-6 h-14 w-full rounded-lg text-base text-white transition-colors hover:bg-[#6a3ee6]"
                    >
                      {t("common.subscribe")}
                    </button>
                  </form>
                  <button
                    type="button"
                    onClick={close}
                    className="mx-auto mt-3 block text-sm text-[#9b95ab] underline-offset-4 hover:text-[#5c5668] hover:underline"
                  >
                    {t("welcome.noThanks")}
                  </button>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
