"use client";

import { MotionConfig } from "motion/react";
import { Toaster } from "sonner";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      {children}
      <Toaster
        position="bottom-center"
        offset={24}
        toastOptions={{
          classNames: {
            toast:
              "!rounded-xl !border-0 !bg-[#16121f] !text-white !shadow-[0_16px_40px_-12px_rgba(18,18,20,0.45)] !font-sans",
            description: "!text-white/70",
            actionButton: "!bg-white !text-[#16121f] !rounded-full !px-3 !font-medium",
          },
        }}
      />
    </MotionConfig>
  );
}
