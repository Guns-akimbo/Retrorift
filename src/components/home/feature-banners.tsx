import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";

// "Hoodie or Sweatshirt?" (1320 × 899) and "One pair, endless plans." (1307 × 1633) photo banners.

export function HoodieBanner() {
  return (
    <Reveal>
      <div className="group relative aspect-[4/5] overflow-hidden sm:aspect-[4/3] md:aspect-[1320/899]">
        <Image
          src="/images/home/hoodie-or-sweatshirt.png"
          alt="Two models in brown and navy hoodies sitting against a colour-blocked wall"
          fill
          sizes="(min-width: 1440px) 1320px, 100vw"
          className="object-cover object-[60%_50%] transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]"
        />
        <h2 className="font-display absolute top-6 left-5 text-[clamp(1.75rem,3.4vw,3rem)] font-bold md:top-[13%] md:left-[5.8%]">
          Hoodie or Sweatshirt?
        </h2>
      </div>
    </Reveal>
  );
}

export function OnePairBanner() {
  return (
    <Reveal>
      {/* On phones the words sit on a grey strip above the photo so they don't cover the face */}
      <div className="relative flex flex-col overflow-hidden bg-[#8e8e90] md:block md:aspect-[1307/1633]">
        <div className="relative aspect-[1307/1633] md:absolute md:inset-0">
          <Image
            src="/images/home/one-pair.png"
            alt="A model carrying an armful of sweatpants and hoodies in navy, cream and burgundy"
            fill
            sizes="(min-width: 1440px) 1307px, 100vw"
            className="object-cover"
          />
        </div>
        <div className="order-first px-5 pt-5 pb-3 md:absolute md:top-[3.7%] md:left-[4%] md:p-0">
          <h2 className="font-display text-[clamp(1.25rem,2.2vw,2rem)] font-bold">
            One pair, endless plans.
          </h2>
          <p className="mt-1 text-xs md:text-sm">Where would you wear yours?</p>
        </div>
      </div>
    </Reveal>
  );
}
