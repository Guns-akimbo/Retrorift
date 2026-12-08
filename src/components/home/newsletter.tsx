"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check } from "lucide-react";
import { useLeads } from "@/store/leads";
import { useT } from "@/i18n/use-t";

const schema = z.object({ email: z.email("Enter a valid email address") });
type FormValues = z.infer<typeof schema>;

export function Newsletter() {
  const { t } = useT();
  const [done, setDone] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const subscribe = useLeads((s) => s.subscribe);
  // Saved as a lead; CONFIRM: no email service connected yet to send to.
  const onSubmit = async ({ email }: FormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    subscribe(email, "newsletter");
    setDone(true);
  };

  return (
    <section
      aria-label={t("newsletter.aria")}
      className="bg-brand relative overflow-hidden text-white"
      style={{
        backgroundImage:
          "radial-gradient(circle at 12% 78%, #5f22f0 0, transparent 28%), radial-gradient(circle at 90% 12%, #5f22f0 0, transparent 26%), radial-gradient(circle at 50% 40%, #8a5ff5 0, transparent 45%)",
      }}
    >
      <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-4 py-14 md:grid-cols-2 md:gap-14 md:px-[69px] md:py-[150px]">
        <h2 className="font-display max-w-[609px] text-[clamp(1.75rem,2.8vw,2.5rem)] leading-[1.2] font-bold">
          {t("newsletter.title")}
        </h2>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          suppressHydrationWarning
          className="w-full max-w-[656px]"
        >
          <label htmlFor="newsletter-email" className="text-sm">
            {t("newsletter.emailLabel")}
          </label>
          <div className="mt-2 flex flex-col gap-3 rounded-lg border border-white/40 p-3 sm:h-[74px] sm:flex-row sm:items-center sm:py-0 sm:pr-3 sm:pl-4">
            <input
              id="newsletter-email"
              type="email"
              autoComplete="email"
              placeholder={t("newsletter.placeholder")}
              disabled={done}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "newsletter-error" : undefined}
              {...register("email")}
              className="h-11 min-w-0 flex-1 bg-transparent px-1 text-sm placeholder:text-white/60 focus:outline-none"
            />
            <button
              type="submit"
              disabled={isSubmitting || done}
              className="text-ink inline-flex h-11 items-center justify-center gap-2 rounded-[4px] bg-white px-6 text-sm font-medium transition-transform hover:-translate-y-0.5 disabled:translate-y-0 sm:w-[208px]"
            >
              {done ? (
                <>
                  <Check className="size-4" /> {t("newsletter.subscribed")}
                </>
              ) : isSubmitting ? (
                t("newsletter.subscribing")
              ) : (
                t("common.subscribe")
              )}
            </button>
          </div>
          <p id="newsletter-error" role="alert" className="mt-2 min-h-5 text-sm text-white/90">
            {errors.email ? t("form.invalidEmail") : done ? t("newsletter.done") : ""}
          </p>
        </form>
      </div>
    </section>
  );
}

export function PatternBand() {
  return (
    <div
      aria-hidden
      className="h-[120px] bg-[url('/brand/pattern-band.png')] bg-[length:960px_auto] bg-[position:0_-20px] bg-repeat-x md:h-[200px] md:bg-[length:1486px_auto] md:bg-[position:-23px_-30px]"
    />
  );
}
