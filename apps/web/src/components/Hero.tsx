import Image from "next/image";
import type { HeroSection } from "@/types/sanity";
import { urlFor } from "@/lib/sanity.client";

interface HeroProps {
  hero: HeroSection;
}

export function Hero({ hero }: HeroProps) {
  const imageUrl = urlFor(hero.image)
    .width(1920)
    .quality(85)
    .auto("format")
    .url();

  const { width, height } = hero.image.asset.metadata.dimensions;
  const lqip = hero.image.asset.metadata.lqip;

  return (
    <section className="relative w-full">
      {/* Full-width image with natural aspect ratio */}
      <div className="relative w-full" style={{ aspectRatio: `${width}/${height}` }}>
        <Image
          src={imageUrl}
          alt={hero.title}
          fill
          priority
          placeholder="blur"
          blurDataURL={lqip}
          className="object-cover"
          sizes="100vw"
          quality={85}
        />
        {/* Gradient overlay for title readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

        {/* Title positioned bottom center over image */}
        <div className="absolute bottom-0 left-0 right-0 pb-8 px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-white text-4xl sm:text-6xl lg:text-8xl font-800 tracking-widest uppercase leading-none drop-shadow-lg">
            {hero.title}
          </h1>
        </div>
      </div>

      {/* Ingress below image */}
      {hero.ingress && (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-lg sm:text-xl text-surface-dark/80 leading-relaxed text-center">
            {hero.ingress}
          </p>
        </div>
      )}
    </section>
  );
}
