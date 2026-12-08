"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, X } from "lucide-react";
import { Field, fieldStyles } from "@/components/pages/field";
import { buttonStyles } from "@/components/ui/button-link";

const schema = z.object({
  orderNumber: z
    .string()
    .trim()
    .regex(/^[A-Za-z0-9-]{4,20}$/, "Enter the order number from your confirmation email"),
  email: z.email("Enter the email you ordered with"),
});
type Values = z.infer<typeof schema>;

// "Start a return" button that opens the Figma return form in a native <dialog>.
export function ReturnStarter({
  label = "Start a return",
  className = "mt-6 h-[50px] w-full rounded-lg sm:w-[280px]",
}: {
  label?: string;
  className?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [done, setDone] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(schema) });

  useEffect(() => {
    const el = dialog.current;
    const onClose = () => {
      setDone(false);
      reset();
    };
    el?.addEventListener("close", onClose);
    return () => el?.removeEventListener("close", onClose);
  }, [reset]);

  // Orders aren't connected yet; this confirms on screen only.
  const onSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    setDone(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className={buttonStyles("brand", className)}
      >
        {label}
      </button>

      <dialog
        ref={dialog}
        aria-labelledby="return-title"
        onClick={(event) => event.target === dialog.current && dialog.current?.close()}
        className="m-auto w-[min(725px,calc(100vw-32px))] rounded-xl p-0 backdrop:bg-black/50"
      >
        <div className="relative px-6 py-10 md:px-[62px] md:py-14">
          <button
            type="button"
            aria-label="Close"
            onClick={() => dialog.current?.close()}
            className="absolute top-5 right-5 p-2 text-[#9b95ab] hover:text-[#16121f]"
          >
            <X className="size-6" strokeWidth={1.5} />
          </button>

          {done ? (
            <div className="flex flex-col items-start gap-3">
              <CheckCircle2 className="text-brand size-8" />
              <h2 id="return-title" className="font-display text-2xl font-bold">
                We&apos;ve got your request
              </h2>
              <p>We&apos;ll email you the next steps and your return label shortly.</p>
            </div>
          ) : (
            <>
              <h2
                id="return-title"
                className="font-display max-w-[520px] pr-8 text-xl leading-snug font-bold md:text-2xl"
              >
                Please Fill In Your Information to Return Your Items
              </h2>
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                suppressHydrationWarning
                className="mt-10 space-y-5"
              >
                <Field id="return-order" label="Order Number" error={errors.orderNumber?.message}>
                  <input
                    id="return-order"
                    placeholder="345678"
                    aria-invalid={!!errors.orderNumber}
                    aria-describedby={errors.orderNumber ? "return-order-error" : undefined}
                    {...register("orderNumber")}
                    className={fieldStyles}
                  />
                </Field>
                <Field id="return-email" label="Email" error={errors.email?.message}>
                  <input
                    id="return-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "return-email-error" : undefined}
                    {...register("email")}
                    className={fieldStyles}
                  />
                </Field>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={buttonStyles(
                    "brand",
                    "mt-4 h-[46px] w-full rounded-lg text-base disabled:opacity-70",
                  )}
                >
                  {isSubmitting ? "Checking…" : "Proceed"}
                </button>
              </form>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
