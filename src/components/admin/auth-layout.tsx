import Image from "next/image";

/** Split screen for sign-in pages: brand panel on the left, form on the right. */
export function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="bg-brand relative hidden overflow-hidden lg:block">
        <div
          aria-hidden
          className="absolute inset-0 bg-[url('/brand/pattern-band.png')] bg-[length:900px_auto] opacity-[0.12] mix-blend-screen"
        />
        <div className="relative flex h-full flex-col justify-between p-12 text-white">
          <Image
            src="/brand/mark-white.png"
            alt=""
            width={56}
            height={56}
            className="h-12 w-auto"
          />
          <div>
            <p className="font-display text-[44px] leading-[1.05] font-bold">
              Run the store.
              <br />
              Ship every order.
            </p>
            <p className="mt-4 max-w-[420px] text-lg text-white/80">
              The Retrorift back office for the team and our delivery partners.
            </p>
          </div>
          <p className="text-sm text-white/60">© {new Date().getFullYear()} Retrorift</p>
        </div>
      </div>
      <div className="flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-[420px]">
          <Image
            src="/brand/logo.png"
            alt="Retrorift"
            width={150}
            height={30}
            className="h-7 w-auto"
          />
          {children}
        </div>
      </div>
    </div>
  );
}
