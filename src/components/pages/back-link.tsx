"use client";

import { T } from "@/components/ui/t";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

/**
 * "Back to …" link for detail pages. Goes back in history when the visitor came from inside the
 * site (keeps their filters and scroll), otherwise links to the listing.
 */
export function BackLink({ href, label }: { href: string; label: string }) {
  const router = useRouter();
  return (
    <div className="mx-auto max-w-[2400px] px-4 pt-4 md:px-[60px] md:pt-6">
      <Link
        href={href}
        onClick={(event) => {
          const fromSite =
            typeof document !== "undefined" &&
            document.referrer.startsWith(window.location.origin) &&
            window.history.length > 1;
          if (fromSite) {
            event.preventDefault();
            router.back();
          }
        }}
        className="group inline-flex items-center gap-2 text-sm text-[#5c5668] transition-colors hover:text-[#16121f]"
      >
        <span className="grid size-8 place-items-center rounded-full bg-[#f4f0fb] transition-colors group-hover:bg-[#e5dcfd]">
          <ArrowLeft className="size-4" />
        </span>
        {label === "Back to shop" ? (
          <T k="back.shop" />
        ) : label === "Back to wholesale" ? (
          <T k="back.wholesale" />
        ) : (
          label
        )}
      </Link>
    </div>
  );
}
