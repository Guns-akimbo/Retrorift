import Image from "@/components/ui/img";

// Full-width photo with the thin purple inset frame used on the Blog, Blog Details and
// Sustainability designs (1440 × 722 in Figma).
export function FramedPhoto({
  src,
  alt,
  priority = false,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  return (
    <div className="relative aspect-[4/3] overflow-hidden bg-[#ddd8d8] md:aspect-[1440/722]">
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="100vw"
        className="object-cover object-top"
        unoptimized={!src.startsWith("/")}
      />
      <div className="absolute inset-0 bg-black/5" />
      <div className="absolute inset-4 border border-[#b297f8] md:inset-x-[3.5%] md:inset-y-[6%]" />
    </div>
  );
}
