import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-4 text-center">
      <Image src="/brand/logo.png" alt="Retrorift" width={312} height={62} priority />
      <h1 className="font-display text-5xl font-bold tracking-tight uppercase md:text-7xl">
        Dress like you <span className="text-brand">mean it.</span>
      </h1>
      <p className="text-muted">Setup works. Home page comes next.</p>
    </main>
  );
}
