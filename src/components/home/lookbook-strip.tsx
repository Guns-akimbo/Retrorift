import Image from "@/components/ui/img";
import Link from "next/link";
import { cn } from "@/lib/utils";

// The tilted model cards from Figma (Component 163). Colours and tilts match the design;
// the row scrolls on its own and pauses on hover. Reduced-motion users get a swipeable row.
const CARDS = [
  { src: "/images/home/cards/headphones.png", bg: "bg-[#261410]", tilt: "-rotate-6" },
  { src: "/images/home/cards/hoodie.png", bg: "bg-[#f9edf1]", tilt: "rotate-2" },
  { src: "/images/home/cards/sweater.png", bg: "bg-[#261410]", tilt: "-rotate-1" },
  { src: "/images/home/cards/cap.png", bg: "bg-[#e7c8b6]", tilt: "rotate-1" },
  { src: "/images/home/cards/black-sweat.png", bg: "bg-[#f9edf1]", tilt: "rotate-3" },
  { src: "/images/home/cards/chair.png", bg: "bg-[#e7c8b6]", tilt: "rotate-3" },
];

function Card({ card, hidden }: { card: (typeof CARDS)[number]; hidden?: boolean }) {
  return (
    <Link
      href="/lookbook"
      aria-hidden={hidden}
      tabIndex={hidden ? -1 : undefined}
      aria-label={hidden ? undefined : "See the lookbook"}
      className={cn(
        "relative mr-3 block aspect-[210/270] w-[150px] shrink-0 overflow-hidden rounded-xl shadow-[0_8px_24px_rgba(18,18,20,0.12)] transition-transform duration-500 ease-out hover:z-10 hover:-translate-y-2 hover:rotate-0 md:mr-4 md:w-[210px]",
        card.bg,
        card.tilt,
      )}
    >
      <Image
        src={card.src}
        alt=""
        fill
        sizes="210px"
        className="object-contain object-bottom px-3 pt-4 pb-3"
      />
    </Link>
  );
}

export function LookbookStrip() {
  return (
    <section
      aria-label="Lookbook"
      className="group/strip marquee-wrap overflow-hidden py-6 md:py-8"
    >
      <div className="marquee flex w-max group-hover/strip:[animation-play-state:paused]">
        {/* Rendered twice so the loop is seamless */}
        {[0, 1].map((copy) =>
          CARDS.map((card) => <Card key={`${copy}-${card.src}`} card={card} hidden={copy === 1} />),
        )}
      </div>
    </section>
  );
}
