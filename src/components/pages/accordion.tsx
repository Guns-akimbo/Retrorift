"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export type AccordionItem = { question: string; answer: React.ReactNode };

// Grey question boxes from the FAQ design; one open at a time.
export function Accordion({ items }: { items: AccordionItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="space-y-4 md:space-y-9">
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `${baseId}-panel-${i}`;
        return (
          <div
            key={item.question}
            className={cn(
              "rounded-lg border border-[#cdc7d9] transition-colors",
              isOpen ? "bg-white" : "bg-[#ddd7e6]",
            )}
          >
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex min-h-[72px] w-full items-center justify-between gap-6 px-5 py-5 text-left text-base md:min-h-[100px] md:px-7 md:text-lg"
              >
                {item.question}
                <Plus
                  className={cn(
                    "size-6 shrink-0 transition-transform duration-300",
                    isOpen && "rotate-45",
                  )}
                  strokeWidth={1.5}
                />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="max-w-[820px] px-5 pb-6 text-base leading-relaxed text-[#3b3546] md:px-7">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
