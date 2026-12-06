import { cn } from "@/lib/utils";

/** Order number shown as a code tag, so it never reads like a price or a name. */
export function OrderId({
  value,
  className,
  size = "sm",
}: {
  value: string;
  className?: string;
  size?: "sm" | "lg";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-[#e4e5ea] bg-[#f6f6f8] font-mono tracking-tight text-[#3a3a40] tabular-nums",
        size === "sm" ? "h-6 px-1.5 text-[12px]" : "h-9 px-2.5 text-[18px] md:text-[22px]",
        className,
      )}
    >
      <span className="mr-0.5 text-[#9a9cab]">#</span>
      {value}
    </span>
  );
}
