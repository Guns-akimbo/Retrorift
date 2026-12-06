"use client";

import NextImage, { type ImageProps } from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * next/image with a loading state: below-the-fold images load lazily (next/image's default),
 * show a soft shimmer while they arrive, then fade in. Priority images (heroes) skip the fade
 * so they appear as early as possible.
 */
export default function Img({ className, onLoad, priority, fill, ...props }: ImageProps) {
  const [loaded, setLoaded] = useState(false);
  const fade = !priority;

  return (
    <>
      {fill && fade && !loaded && (
        <span aria-hidden className="img-shimmer pointer-events-none absolute inset-0" />
      )}
      <NextImage
        {...props}
        fill={fill}
        priority={priority}
        onLoad={(event) => {
          setLoaded(true);
          onLoad?.(event);
        }}
        className={cn(
          fade && "transition-opacity duration-500 ease-out",
          fade && !loaded && "opacity-0",
          className,
        )}
      />
    </>
  );
}
