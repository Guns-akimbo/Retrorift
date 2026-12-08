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
        "inline-flex items-center rounded-md border border-[#e7e2ef] bg-[#f7f5fa] font-mono tracking-tight text-[#3b3546] tabular-nums",
        size === "sm" ? "h-6 px-1.5 text-[12px]" : "h-9 px-2.5 text-[17px] md:text-[18px]",
        className,
      )}
    >
      <span className="mr-0.5 text-[#9b95ab]">#</span>
      {value}
    </span>
  );
}
