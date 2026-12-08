import Image from "@/components/ui/img";

/** Split screen for sign-in pages: brand panel on the left, form on the right. */
export function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="bg-brand relative hidden overflow-hidden lg:block">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(255,255,255,0.18),transparent_45%),radial-gradient(circle_at_10%_90%,rgba(18,18,20,0.25),transparent_50%)]"
        />
        <Image
          src="/brand/mark-white.png"
          alt=""
          aria-hidden
          width={613}
          height={420}
          className="pointer-events-none absolute -right-24 -bottom-16 w-[520px] opacity-[0.08]"
        />
        <div className="relative flex h-full flex-col justify-between p-12 text-white">
          <Image
            src="/brand/mark-white.png"
            alt=""
            width={613}
            height={420}
            className="h-12 w-auto self-start"
          />
          <div>
            <p className="font-display text-[36px] leading-[1.05] font-bold">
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
