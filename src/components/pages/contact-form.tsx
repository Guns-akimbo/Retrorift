"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";
import { Field, fieldStyles } from "@/components/pages/field";
import { buttonStyles } from "@/components/ui/button-link";
import { useT } from "@/i18n/use-t";
import type { MessageKey } from "@/i18n/messages/en";

// Error messages are message keys, translated when shown so they follow a language switch.
const schema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "contact.errorName" satisfies MessageKey),
  email: z.email("contact.errorEmail" satisfies MessageKey),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9\s-]{7,16}$/, "contact.errorPhone" satisfies MessageKey)
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "contact.errorMessage" satisfies MessageKey),
});
type Values = z.infer<typeof schema>;

export function ContactForm() {
  const { t } = useT();
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(schema) });

  // No inbox is connected yet; this confirms on screen only.
  const onSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    setSent(true);
    reset();
  };

  if (sent) {
    return (
      <div className="bg-lilac/60 flex flex-col items-start gap-3 rounded-xl p-8">
        <CheckCircle2 className="text-brand size-8" />
        <h3 className="font-display text-2xl font-bold">{t("contact.sentTitle")}</h3>
        <p>{t("contact.sentBody")}</p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="text-brand mt-2 text-sm font-medium underline underline-offset-4"
        >
          {t("contact.sendAnother")}
        </button>
      </div>
    );
  }

  const describe = (key: keyof Values) => (errors[key] ? `contact-${key}-error` : undefined);
  const err = (key: keyof Values) => {
    const message = errors[key]?.message;
    return message ? t(message as MessageKey) : undefined;
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      suppressHydrationWarning
      className="space-y-5"
    >
      <Field id="contact-name" label={t("contact.nameLabel")} error={err("name")}>
        <input
          id="contact-name"
          autoComplete="name"
          placeholder={t("contact.namePlaceholder")}
          aria-invalid={!!errors.name}
          aria-describedby={describe("name")}
          {...register("name")}
          className={fieldStyles}
        />
      </Field>
      <Field id="contact-email" label={t("contact.emailLabel")} error={err("email")}>
        <input
          id="contact-email"
          type="email"
          autoComplete="email"
          placeholder={t("contact.emailPlaceholder")}
          aria-invalid={!!errors.email}
          aria-describedby={describe("email")}
          {...register("email")}
          className={fieldStyles}
        />
      </Field>
      <Field id="contact-phone" label={t("contact.phoneLabel")} error={err("phone")}>
        <input
          id="contact-phone"
          type="tel"
          autoComplete="tel"
          placeholder="+234 90 1234 5678"
          aria-invalid={!!errors.phone}
          aria-describedby={describe("phone")}
          {...register("phone")}
          className={fieldStyles}
        />
      </Field>
      <Field id="contact-message" label={t("contact.messageLabel")} error={err("message")}>
        <textarea
          id="contact-message"
          rows={6}
          placeholder={t("contact.messagePlaceholder")}
          aria-invalid={!!errors.message}
          aria-describedby={describe("message")}
          {...register("message")}
          className={`${fieldStyles} h-auto min-h-[148px] resize-y py-3`}
        />
      </Field>
      <button
        type="submit"
        disabled={isSubmitting}
        className={buttonStyles(
          "brand",
          "h-[46px] w-full rounded-lg text-base disabled:opacity-70",
        )}
      >
        {isSubmitting ? t("contact.sending") : t("contact.send")}
      </button>
    </form>
  );
}
