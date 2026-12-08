import { T } from "@/components/ui/t";
import Image from "@/components/ui/img";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button-link";

// Full-width photo banners: "Explore Collections" and "Hoodie or Sweatshirt?" (1320 × 899),
// "One pair, endless plans." (1307 × 1633).

export function CollectionBanner() {
  return (
    <div className="group relative aspect-[4/5] overflow-hidden sm:aspect-[4/3] md:aspect-[1320/899]">
      <Image
        src="/images/home/slide-cargo.png"
        alt="Two models in pink and tan cargo sets against a purple and orange backdrop"
        fill
        sizes="(min-width: 1440px) 1320px, 100vw"
        className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]"
      />
      <ButtonLink
        href="/shop"
        className="absolute bottom-6 left-6 min-w-[240px] md:bottom-10 md:left-16 md:min-w-[283px]"
      >
        <T k="home.exploreCollections" />
      </ButtonLink>
    </div>
  );
}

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
          <T k="home.hoodieOr" />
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
            <T k="home.onePair" />
          </h2>
          <p className="mt-1 text-xs md:text-sm">
            <T k="home.whereWear" />
          </p>
        </div>
      </div>
    </Reveal>
  );
}
