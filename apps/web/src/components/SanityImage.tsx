import Image from "next/image";
import type { SanityImageField } from "@/types/sanity";
import { urlFor } from "@/lib/sanity.client";

interface SanityImageProps {
  image: SanityImageField;
  alt: string;
  width?: number;
  height?: number;
  fill?: boolean;
  priority?: boolean;
  className?: string;
  sizes?: string;
  quality?: number;
}

export function SanityImage({
  image,
  alt,
  width,
  height,
  fill = false,
  priority = false,
  className = "",
  sizes = "100vw",
  quality = 80,
}: SanityImageProps) {
  const lqip = image.asset.metadata.lqip;
  const dimensions = image.asset.metadata.dimensions;

  const resolvedWidth = width ?? dimensions.width;
  const resolvedHeight = height ?? dimensions.height;

  const imageUrl = urlFor(image)
    .width(resolvedWidth)
    .quality(quality)
    .auto("format")
    .url();

  if (fill) {
    return (
      <Image
        src={imageUrl}
        alt={alt}
        fill
        priority={priority}
        placeholder="blur"
        blurDataURL={lqip}
        className={className}
        sizes={sizes}
        quality={quality}
      />
    );
  }

  return (
    <Image
      src={imageUrl}
      alt={alt}
      width={resolvedWidth}
      height={resolvedHeight}
      priority={priority}
      placeholder="blur"
      blurDataURL={lqip}
      className={className}
      sizes={sizes}
      quality={quality}
    />
  );
}
