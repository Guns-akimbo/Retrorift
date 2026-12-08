"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, X } from "lucide-react";
import { Field, fieldStyles } from "@/components/pages/field";
import { buttonStyles } from "@/components/ui/button-link";
import { useT } from "@/i18n/use-t";
import type { MessageKey } from "@/i18n/messages/en";

// Error messages are message keys, translated when shown so they follow a language switch.
const schema = z.object({
  orderNumber: z
    .string()
    .trim()
    .regex(/^[A-Za-z0-9-]{4,20}$/, "return.errorOrder" satisfies MessageKey),
  email: z.email("return.errorEmail" satisfies MessageKey),
});
type Values = z.infer<typeof schema>;

// "Start a return" button that opens the Figma return form in a native <dialog>.
// `label` takes a string or a translated node; it defaults to the translated "Start a return".
export function ReturnStarter({
  label,
  className = "mt-6 h-[50px] w-full rounded-lg sm:w-[280px]",
}: {
  label?: ReactNode;
  className?: string;
}) {
  const { t } = useT();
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
        {label ?? t("return.start")}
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
            aria-label={t("return.close")}
            onClick={() => dialog.current?.close()}
            className="absolute top-5 right-5 p-2 text-[#9b95ab] hover:text-[#16121f]"
          >
            <X className="size-6" strokeWidth={1.5} />
          </button>

          {done ? (
            <div className="flex flex-col items-start gap-3">
              <CheckCircle2 className="text-brand size-8" />
              <h2 id="return-title" className="font-display text-2xl font-bold">
                {t("return.doneTitle")}
              </h2>
              <p>{t("return.doneBody")}</p>
            </div>
          ) : (
            <>
              <h2
                id="return-title"
                className="font-display max-w-[520px] pr-8 text-xl leading-snug font-bold md:text-2xl"
              >
                {t("return.title")}
              </h2>
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                suppressHydrationWarning
                className="mt-10 space-y-5"
              >
                <Field
                  id="return-order"
                  label={t("return.orderLabel")}
                  error={errors.orderNumber?.message && t(errors.orderNumber.message as MessageKey)}
                >
                  <input
                    id="return-order"
                    placeholder="345678"
                    aria-invalid={!!errors.orderNumber}
                    aria-describedby={errors.orderNumber ? "return-order-error" : undefined}
                    {...register("orderNumber")}
                    className={fieldStyles}
                  />
                </Field>
                <Field
                  id="return-email"
                  label={t("return.emailLabel")}
                  error={errors.email?.message && t(errors.email.message as MessageKey)}
                >
                  <input
                    id="return-email"
                    type="email"
                    autoComplete="email"
                    placeholder={t("return.emailPlaceholder")}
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
                  {isSubmitting ? t("return.checking") : t("return.proceed")}
                </button>
              </form>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
