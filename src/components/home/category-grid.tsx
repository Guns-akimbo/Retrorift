import { T } from "@/components/ui/t";
import Image from "@/components/ui/img";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button-link";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  {
    label: "Men",
    href: "/shop?category=men",
    image: "/images/home/product-purple.png",
    position: "object-[50%_42%]",
    span: "md:col-span-1",
  },
  {
    label: "Women",
    href: "/shop?category=women",
    image: "/images/home/women-blue.png",
    position: "object-[50%_45%]",
    span: "md:col-span-1",
  },
  {
    label: "Unisex",
    href: "/shop?category=unisex",
    image: "/images/home/unisex-rack.png",
    position: "object-center",
    span: "md:col-span-2",
    cta: "Explore collection",
  },
];

// Full-width Men / Women / Unisex blocks, 720 × 410 and 1440 × 410 in Figma.
export function CategoryGrid() {
  return (
    <section aria-label="Shop by category" className="grid md:grid-cols-2">
      {CATEGORIES.map((category) => (
        <Link
          key={category.label}
          href={category.href}
          className={cn(
            "group relative block aspect-[16/10] overflow-hidden md:aspect-auto md:h-[min(28.5vw,410px)]",
            category.span,
          )}
        >
          <Image
            src={category.image}
            alt=""
            fill
            sizes={category.span === "md:col-span-2" ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
            className={cn(
              "object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]",
              category.position,
            )}
          />
          <div className="absolute inset-0 bg-black/30 transition-colors duration-500 group-hover:bg-black/20" />
          <h3 className="font-display absolute top-6 left-4 text-[clamp(1.75rem,2.8vw,2.5rem)] font-bold text-white md:top-12 md:left-[60px]">
            <T k={`category.${category.href.split("=")[1] as "men" | "women" | "unisex"}`} />
          </h3>
          {category.cta && (
            <span
              className={buttonStyles(
                "brand",
                "absolute bottom-6 left-4 min-w-[205px] bg-[#6d43e0] md:left-[60px]",
              )}
            >
              <T k="home.exploreCollection" />
            </span>
          )}
        </Link>
      ))}
    </section>
  );
}
