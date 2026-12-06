"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";
import { Field, fieldStyles } from "@/components/pages/field";
import { buttonStyles } from "@/components/ui/button-link";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name"),
  email: z.email("Enter a valid email address"),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9\s-]{7,16}$/, "Enter a valid phone number")
    .or(z.literal("")),
  message: z.string().trim().min(10, "Tell us a little more (at least 10 characters)"),
});
type Values = z.infer<typeof schema>;

export function ContactForm() {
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
        <h3 className="font-display text-2xl font-bold">Message sent</h3>
        <p>Thanks for reaching out. We&apos;ll get back to you by email as soon as we can.</p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="text-brand mt-2 text-sm font-medium underline underline-offset-4"
        >
          Send another message
        </button>
      </div>
    );
  }

  const describe = (key: keyof Values) => (errors[key] ? `contact-${key}-error` : undefined);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      suppressHydrationWarning
      className="space-y-5"
    >
      <Field id="contact-name" label="Full Name" error={errors.name?.message}>
        <input
          id="contact-name"
          autoComplete="name"
          placeholder="Enter your name"
          aria-invalid={!!errors.name}
          aria-describedby={describe("name")}
          {...register("name")}
          className={fieldStyles}
        />
      </Field>
      <Field id="contact-email" label="Email Address" error={errors.email?.message}>
        <input
          id="contact-email"
          type="email"
          autoComplete="email"
          placeholder="Enter your email address"
          aria-invalid={!!errors.email}
          aria-describedby={describe("email")}
          {...register("email")}
          className={fieldStyles}
        />
      </Field>
      <Field id="contact-phone" label="Phone Number" error={errors.phone?.message}>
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
      <Field id="contact-message" label="Write your message" error={errors.message?.message}>
        <textarea
          id="contact-message"
          rows={6}
          placeholder="Start here..."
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
        {isSubmitting ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
