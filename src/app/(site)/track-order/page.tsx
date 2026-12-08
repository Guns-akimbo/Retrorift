"use client";

import { useT } from "@/i18n/use-t";

import Image from "@/components/ui/img";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Field, fieldStyles } from "@/components/pages/field";

// Figma "Tracking order" (591:11278).
const schema = z.object({
  code: z.string().trim().min(6, "Enter the tracking number from your confirmation"),
});

export default function TrackOrderPage() {
  const router = useRouter();
  const { t } = useT();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema) });

  return (
    <div className="mx-auto flex max-w-[508px] flex-col items-center px-4 pt-20 pb-28 md:pt-[125px] md:pb-[250px]">
      <Image src="/brand/logo.png" alt="Retrorift" width={164} height={32} className="h-8 w-auto" />
      <h1 className="mt-6 text-[20px]">{t("track.formTitle")}</h1>
      <form
        noValidate
        suppressHydrationWarning
        onSubmit={handleSubmit(({ code }) =>
          router.push(`/track-order/${encodeURIComponent(code.replace(/^#/, ""))}`),
        )}
        className="mt-6 w-full space-y-6"
      >
        <Field
          id="track-code"
          label={t("track.trackingNumber")}
          error={errors.code ? t("track.formError") : undefined}
        >
          <input
            id="track-code"
            autoComplete="off"
            placeholder={t("track.formPlaceholder")}
            aria-invalid={!!errors.code}
            aria-describedby={errors.code ? "track-code-error" : undefined}
            {...register("code")}
            className={fieldStyles}
          />
        </Field>
        <button
          type="submit"
          className="bg-brand h-14 w-full rounded-lg text-xl text-white transition-colors hover:bg-[#6a3ee6]"
        >
          {t("track.submit")}
        </button>
        <p className="text-muted text-center text-sm">{t("track.orHint")}</p>
      </form>
    </div>
  );
}
