"use client";

import { useMoney } from "@/hooks/use-money";

/** A naira amount shown in the shopper's chosen currency. */
export function Price({ ngn, className }: { ngn: number; className?: string }) {
  const { format } = useMoney();
  return (
    <span className={className} suppressHydrationWarning>
      {format(ngn)}
    </span>
  );
}
