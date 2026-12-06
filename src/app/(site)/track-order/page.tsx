"use client";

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
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema) });

  return (
    <div className="mx-auto flex max-w-[508px] flex-col items-center px-4 pt-20 pb-28 md:pt-[125px] md:pb-[250px]">
      <Image src="/brand/logo.png" alt="Retrorift" width={164} height={32} className="h-8 w-auto" />
      <h1 className="mt-6 text-[28px]">Track Your Order</h1>
      <form
        noValidate
        suppressHydrationWarning
        onSubmit={handleSubmit(({ code }) =>
          router.push(`/track-order/${encodeURIComponent(code.replace(/^#/, ""))}`),
        )}
        className="mt-6 w-full space-y-6"
      >
        <Field id="track-code" label="Tracking Number" error={errors.code?.message}>
          <input
            id="track-code"
            autoComplete="off"
            placeholder="Enter your tracking number"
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
          Submit
        </button>
        <p className="text-muted text-center text-sm">You can also use your order number.</p>
      </form>
    </div>
  );
}
