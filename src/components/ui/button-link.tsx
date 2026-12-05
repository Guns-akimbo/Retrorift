import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "brand" | "light";

export function buttonStyles(variant: Variant = "brand", className?: string) {
  return cn(
    "inline-flex h-11 min-w-[208px] items-center justify-center rounded-[4px] px-6 text-sm font-medium transition-[transform,background-color] duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:translate-y-0",
    variant === "brand" && "bg-brand text-white hover:bg-[#6a3ee6]",
    variant === "light" && "text-ink bg-white hover:bg-white/90",
    className,
  );
}

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  variant?: Variant;
};

export function ButtonLink({ href, children, className, variant = "brand" }: ButtonLinkProps) {
  return (
    <Link href={href} className={buttonStyles(variant, className)}>
      {children}
    </Link>
  );
}
