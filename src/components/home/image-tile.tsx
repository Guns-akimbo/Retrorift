import { T } from "@/components/ui/t";
import Image from "@/components/ui/img";
import { ButtonLink } from "@/components/ui/button-link";
import { cn } from "@/lib/utils";

type ImageTileProps = {
  src: string;
  alt: string;
  cta?: { label: string; href: string };
  className?: string;
  imageClassName?: string;
  sizes?: string;
};

// A tall photo tile with an optional purple button in the bottom-left corner (660 × 899 in Figma).
export function ImageTile({
  src,
  alt,
  cta,
  className,
  imageClassName,
  sizes = "(min-width: 768px) 50vw, 100vw",
}: ImageTileProps) {
  return (
    <div
      className={cn("group relative aspect-[4/5] overflow-hidden md:aspect-[660/899]", className)}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className={cn(
          "object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]",
          imageClassName,
        )}
      />
      {cta && (
        <ButtonLink
          href={cta.href}
          className="absolute bottom-6 left-6 md:bottom-[34px] md:left-12"
        >
          {cta.label === "Shop Now" ? <T k="home.shopNow" /> : cta.label}
        </ButtonLink>
      )}
    </div>
  );
}
