import { statusLabel, type OrderStatus } from "@/data/admin";
import { cn } from "@/lib/utils";

const STYLES: Record<OrderStatus, { pill: string; dot: string }> = {
  placed: { pill: "bg-[#f3f0f7] text-[#5c5668]", dot: "bg-[#9b95ab]" },
  packed: { pill: "bg-[#f1ebff] text-[#3f2b85]", dot: "bg-brand" },
  transit: { pill: "bg-[#fff6dc] text-[#8a6100]", dot: "bg-[#f0b400]" },
  delivered: { pill: "bg-[#e8f8ee] text-[#1f7a3a]", dot: "bg-[#2fb160]" },
};

export function StatusPill({ status, className }: { status: OrderStatus; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium whitespace-nowrap",
        STYLES[status].pill,
        className,
      )}
    >
      <span className={cn("size-1.5 rounded-full", STYLES[status].dot)} />
      {statusLabel(status)}
    </span>
  );
}
