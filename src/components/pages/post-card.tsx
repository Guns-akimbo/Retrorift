import Image from "@/components/ui/img";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Post } from "@/data/blog";

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="group">
      <Link href={`/blog/${post.slug}`} className="block">
        <div className="relative aspect-[408/356] overflow-hidden bg-[#d9d9de]">
          <Image
            src={post.image}
            alt={post.imageAlt}
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
          />
        </div>
        <h3 className="font-display mt-5 text-xl leading-snug font-bold">{post.title}</h3>
        <p className="mt-3 line-clamp-4 text-sm leading-relaxed">{post.excerpt}</p>
        <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium">
          Read More
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </Link>
    </article>
  );
}
