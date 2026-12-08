import { cn } from "@/lib/utils";

// Form controls matching the Figma inputs: grey label, 52px field, 8px corners, purple focus ring.
export const fieldStyles =
  "h-[52px] w-full rounded-lg border border-[#cdc7d9] bg-white px-4 text-base placeholder:text-[#b6b0c4] transition-shadow focus:border-brand focus:ring-4 focus:ring-brand/15 focus:outline-none aria-[invalid=true]:border-red-500";

export function Field({
  id,
  label,
  error,
  children,
  className,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <label htmlFor={id} className="block text-[14px] text-[#3b3546]">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
