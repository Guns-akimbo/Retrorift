import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Retrorift Admin", template: "%s | Retrorift Admin" },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
