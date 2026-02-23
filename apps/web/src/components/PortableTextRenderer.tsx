import { PortableText } from "@portabletext/react";
import type { PortableTextReactComponents } from "@portabletext/react";
import Link from "next/link";
import type { PortableTextContent, FigureImage, GalleryEmbedBlock } from "@/types/sanity";
import { SanityImage } from "./SanityImage";
import { GalleryCarousel } from "./GalleryCarousel";

const components: Partial<PortableTextReactComponents> = {
  types: {
    figureImage: ({ value }: { value: FigureImage }) => {
      if (!value.image?.asset) return null;

      return (
        <figure className="my-8">
          <div className="relative w-full overflow-hidden bg-surface-dark">
            <SanityImage
              image={value.image}
              alt={value.alt}
              className="w-full h-auto"
              sizes="(max-width: 768px) 100vw, 800px"
              quality={85}
            />
          </div>
          {(value.caption || value.credit) && (
            <figcaption className="mt-2 text-sm text-surface-dark/60 text-center">
              {value.caption && <span className="italic">{value.caption}</span>}
              {value.credit && (
                <span className="ml-2 text-xs">Foto: {value.credit}</span>
              )}
            </figcaption>
          )}
        </figure>
      );
    },

    galleryEmbed: ({ value }: { value: GalleryEmbedBlock }) => {
      if (!value.gallery) return null;

      const { gallery, display, imageIndex, showTitle, linkToGallery } = value;

      if (!gallery.images || gallery.images.length === 0) return null;

      if (display === "single") {
        const idx = imageIndex ?? 0;
        const clampedIdx = Math.max(0, Math.min(idx, gallery.images.length - 1));
        const singleImage = gallery.images[clampedIdx];

        if (!singleImage) return null;

        return (
          <figure className="my-8">
            {showTitle && (
              <p className="font-display text-sm font-600 uppercase tracking-widest text-surface-dark/50 mb-2">
                {gallery.title}
              </p>
            )}
            <div className="relative w-full overflow-hidden">
              <SanityImage
                image={singleImage.image}
                alt={singleImage.alt}
                className="w-full h-auto"
                sizes="(max-width: 768px) 100vw, 800px"
                quality={85}
              />
            </div>
            {(singleImage.caption || singleImage.credit) && (
              <figcaption className="mt-2 text-sm text-surface-dark/60 text-center">
                {singleImage.caption && (
                  <span className="italic">{singleImage.caption}</span>
                )}
                {singleImage.credit && (
                  <span className="ml-2 text-xs">
                    Foto: {singleImage.credit}
                  </span>
                )}
              </figcaption>
            )}
            {linkToGallery && (
              <div className="mt-2 text-center">
                <Link
                  href={`/gallery/${gallery.slug.current}`}
                  className="font-display text-xs font-600 uppercase tracking-widest text-trail-blue hover:underline"
                >
                  Se hele galleriet →
                </Link>
              </div>
            )}
          </figure>
        );
      }

      // carousel
      return (
        <div className="my-8">
          {showTitle && (
            <p className="font-display text-sm font-600 uppercase tracking-widest text-surface-dark/50 mb-3">
              {gallery.title}
            </p>
          )}
          <GalleryCarousel images={gallery.images} initialIndex={imageIndex ?? 0} />
          {linkToGallery && (
            <div className="mt-3 text-center">
              <Link
                href={`/gallery/${gallery.slug.current}`}
                className="font-display text-xs font-600 uppercase tracking-widest text-trail-blue hover:underline"
              >
                Se hele galleriet →
              </Link>
            </div>
          )}
        </div>
      );
    },
  },

  block: {
    h1: ({ children }) => (
      <h1 className="font-display text-4xl font-700 uppercase tracking-widest mt-10 mb-4">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="font-display text-3xl font-700 uppercase tracking-widest mt-8 mb-4">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="font-display text-2xl font-700 uppercase tracking-widest mt-6 mb-3">
        {children}
      </h3>
    ),
    normal: ({ children }) => (
      <p className="text-base leading-relaxed mb-4 text-surface-dark/85">
        {children}
      </p>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-trail-green pl-4 my-6 italic text-surface-dark/70">
        {children}
      </blockquote>
    ),
  },

  list: {
    bullet: ({ children }) => (
      <ul className="list-disc list-inside mb-4 space-y-1 text-surface-dark/85">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal list-inside mb-4 space-y-1 text-surface-dark/85">
        {children}
      </ol>
    ),
  },

  marks: {
    strong: ({ children }) => (
      <strong className="font-semibold text-surface-dark">{children}</strong>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
    link: ({ value, children }) => {
      const href = value?.href ?? "#";
      const isExternal = href.startsWith("http");
      return (
        <a
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="underline text-trail-blue hover:opacity-75"
        >
          {children}
        </a>
      );
    },
  },
};

interface PortableTextRendererProps {
  content: PortableTextContent;
}

export function PortableTextRenderer({ content }: PortableTextRendererProps) {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <PortableText value={content} components={components} />
    </div>
  );
}
