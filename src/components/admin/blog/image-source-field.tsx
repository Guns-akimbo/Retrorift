"use client";

import Image from "@/components/ui/img";
import { useId } from "react";
import { ImagePlus, X } from "lucide-react";
import { toast } from "sonner";
import { isExternalSrc, isImageSrc } from "@/store/admin-blog";
import { cn } from "@/lib/utils";
import { inputClass } from "@/components/admin/ui";

// Uploads are kept as data URLs so they survive a reload in this prototype, which caps their
// size: browser storage holds about 5 MB in total. CONFIRM: uploads go to storage once the
// backend exists, and this limit goes away.
const MAX_UPLOAD = 1.5 * 1024 * 1024;

/** One image, given as a link or uploaded from the computer, with a preview. */
export function ImageSourceField({
  id,
  value,
  onChange,
  error,
  label,
  aspect = "aspect-[4/3]",
}: {
  id: string;
  value: string;
  onChange: (src: string) => void;
  error?: string;
  label?: string;
  aspect?: string;
}) {
  const fileId = useId();
  const uploaded = value.startsWith("data:") || value.startsWith("blob:");
  const showable = isImageSrc(value);

  const upload = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) return toast.error("Choose an image file");
    if (file.size > MAX_UPLOAD)
      return toast.error("That image is over 1.5 MB", {
        description: "Make it smaller, or paste a link to the image instead.",
      });
    const reader = new FileReader();
    reader.onload = () => typeof reader.result === "string" && onChange(reader.result);
    reader.readAsDataURL(file);
  };

  return (
    <div>
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          upload(e.dataTransfer.files[0]);
        }}
        className={cn(
          "relative overflow-hidden rounded-xl border bg-[#f7f5fa]",
          error ? "border-red-500" : "border-[#ede9f3]",
          aspect,
        )}
      >
        {showable ? (
          <>
            <Image
              src={value}
              alt=""
              fill
              sizes="(min-width: 1280px) 50vw, 100vw"
              className="object-cover"
              unoptimized={isExternalSrc(value)}
            />
            <button
              type="button"
              onClick={() => onChange("")}
              aria-label={`Remove ${label ?? "image"}`}
              title="Remove image"
              className="absolute top-2 right-2 grid size-8 place-items-center rounded-lg bg-white/95 text-red-600 shadow-sm"
            >
              <X className="size-4" />
            </button>
          </>
        ) : (
          <label
            htmlFor={fileId}
            className="hover:text-brand absolute inset-0 flex cursor-pointer flex-col items-center justify-center gap-1 text-[#9b95ab] transition-colors"
          >
            <ImagePlus className="size-5" />
            <span className="text-xs">Upload or drop an image</span>
          </label>
        )}
      </div>
      <div className="mt-2 flex gap-2">
        <input
          id={id}
          value={uploaded ? "" : value}
          onChange={(e) => onChange(e.target.value.trim())}
          placeholder={uploaded ? "Uploaded image" : "Paste an image link (https://…)"}
          aria-label={`${label ?? "Image"} link`}
          aria-invalid={!!error}
          className={cn(inputClass, "flex-1")}
        />
        <label
          htmlFor={fileId}
          className="inline-flex h-11 shrink-0 cursor-pointer items-center rounded-xl border border-[#ddd7e6] bg-white px-4 text-sm font-medium hover:border-[#16121f]"
        >
          Upload
        </label>
        <input
          id={fileId}
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={(e) => {
            upload(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
      </div>
      {error && (
        <p role="alert" className="mt-1.5 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
