import { T } from "@/components/ui/t";
import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="grid min-h-[60vh] place-items-center px-4 py-20 text-center">
        <div className="max-w-[480px]">
          <p className="font-display text-brand text-6xl font-bold">404</p>
          <h1 className="font-display mt-3 text-2xl font-bold md:text-3xl">
            <T k="notFound.title" />
          </h1>
          <p className="mt-2 text-[#5c5668]">
            <T k="notFound.body" />
          </p>
          <div className="mt-6 flex flex-col justify-center gap-2 sm:flex-row">
            <Link
              href="/shop"
              className="bg-brand inline-flex h-11 items-center justify-center rounded-lg px-6 text-white hover:bg-[#6a3ee6]"
            >
              <T k="nav.shopAll" />
            </Link>
            <Link
              href="/"
              className="inline-flex h-11 items-center justify-center rounded-lg border border-[#16121f] px-6"
            >
              <T k="error.home" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
