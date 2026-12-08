"use client";

import Link from "next/link";
import { FOOTER_COLUMNS } from "@/data/site";
import { useT } from "@/i18n/use-t";
import type { MessageKey } from "@/i18n/messages/en";

// Footer copy is looked up by its English wording; brand names (Instagram…) stay as they are
const key = (label: string) => `footer.${label}` as MessageKey;

export function Footer() {
  const { t } = useT();
  const label = (text: string) => (t(key(text)) === key(text) ? text : t(key(text)));
  return (
    <footer className="relative overflow-hidden bg-[linear-gradient(160deg,#16121f_0%,#221a3a_55%,#3f2b85_120%)] text-white">
      {/* Faint brand pattern along the bottom edge, as in the design */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-24 bg-[url('/brand/pattern-band.png')] bg-[length:1486px_auto] bg-top opacity-[0.06]"
      />
      <div className="relative mx-auto grid max-w-[2400px] grid-cols-2 gap-x-6 gap-y-10 px-4 pt-14 pb-16 sm:grid-cols-3 md:grid-cols-5 md:px-[60px] md:pb-20">
        {FOOTER_COLUMNS.map((column) => (
          <div key={column.title}>
            <h2 className="font-display mb-5 text-sm font-bold tracking-wide uppercase">
              {label(column.title)}
            </h2>
            <ul className="space-y-3">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    {...("external" in column && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                    className="text-sm text-white/90 transition-colors hover:text-[#b9a1f8]"
                  >
                    {label(link.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="relative mx-auto max-w-[2400px] px-4 pb-8 text-xs text-white/55 md:px-[60px]">
        {t("footer.ratesBy")}{" "}
        <a
          href="https://www.exchangerate-api.com"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-white"
        >
          ExchangeRate-API
        </a>
      </div>
    </footer>
  );
}
