"use client";

import { useState, useEffect, useCallback } from "react";
import type { FigureImage } from "@/types/sanity";
import { SanityImage } from "./SanityImage";

interface GalleryCarouselProps {
  images: FigureImage[];
  initialIndex?: number;
}

export function GalleryCarousel({
  images,
  initialIndex = 0,
}: GalleryCarouselProps) {
  const clampedInitial = Math.max(
    0,
    Math.min(initialIndex, images.length - 1)
  );
  const [currentIndex, setCurrentIndex] = useState(clampedInitial);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const goTo = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(index, images.length - 1));
      setCurrentIndex(clamped);
    },
    [images.length]
  );

  const prev = useCallback(() => {
    setCurrentIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  }, [images.length]);

  const next = useCallback(() => {
    setCurrentIndex((i) => (i === images.length - 1 ? 0 : i + 1));
  }, [images.length]);

  const openLightbox = useCallback(() => setLightboxOpen(true), []);
  const closeLightbox = useCallback(() => setLightboxOpen(false), []);

  useEffect(() => {
    if (!lightboxOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "Escape") closeLightbox();
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxOpen, prev, next, closeLightbox]);

  if (images.length === 0) {
    return null;
  }

  const currentImage = images[currentIndex];

  if (!currentImage) {
    return null;
  }

  return (
    <>
      <div className="w-full">
        {/* Main image */}
        <div
          className="relative w-full bg-surface-dark cursor-pointer overflow-hidden"
          style={{ aspectRatio: "16/9" }}
          onClick={openLightbox}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") openLightbox();
          }}
          aria-label={`Åpne bilde i fullskjerm: ${currentImage.alt}`}
        >
          <SanityImage
            image={currentImage.image}
            alt={currentImage.alt}
            fill
            className="object-contain"
            sizes="(max-width: 768px) 100vw, 80vw"
            quality={85}
          />

          {/* Expand icon */}
          <div className="absolute top-3 right-3 bg-black/50 text-white p-1.5 rounded">
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 4h-4m4 0l-5-5"
              />
            </svg>
          </div>
        </div>

        {/* Caption + credit */}
        {(currentImage.caption || currentImage.credit) && (
          <div className="px-1 py-2 text-sm text-surface-dark/60">
            {currentImage.caption && (
              <span className="italic">{currentImage.caption}</span>
            )}
            {currentImage.credit && (
              <span className="ml-2 text-xs">
                Foto: {currentImage.credit}
              </span>
            )}
          </div>
        )}

        {/* Controls */}
        {images.length > 1 && (
          <div className="flex items-center justify-between mt-3">
            <button
              onClick={prev}
              className="font-display text-xs font-600 tracking-widest uppercase px-4 py-2 border border-surface-dark/20 hover:bg-surface-dark hover:text-white transition-colors"
              aria-label="Forrige bilde"
            >
              ← Forrige
            </button>

            <div className="flex gap-1.5">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`w-1.5 h-1.5 rounded-full transition-colors ${
                    i === currentIndex
                      ? "bg-surface-dark"
                      : "bg-surface-dark/25"
                  }`}
                  aria-label={`Gå til bilde ${i + 1}`}
                  aria-current={i === currentIndex ? "true" : undefined}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="font-display text-xs font-600 tracking-widest uppercase px-4 py-2 border border-surface-dark/20 hover:bg-surface-dark hover:text-white transition-colors"
              aria-label="Neste bilde"
            >
              Neste →
            </button>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Bildevisning"
        >
          <div
            className="relative max-w-7xl max-h-full w-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute -top-10 right-0 text-white/70 hover:text-white font-display text-sm tracking-widest uppercase flex items-center gap-2"
              aria-label="Lukk"
            >
              Lukk ✕
            </button>

            {/* Image */}
            <div
              className="relative w-full"
              style={{ maxHeight: "80vh", aspectRatio: "16/9" }}
            >
              <SanityImage
                image={currentImage.image}
                alt={currentImage.alt}
                fill
                className="object-contain"
                sizes="100vw"
                quality={90}
                priority
              />
            </div>

            {/* Caption in lightbox */}
            {(currentImage.caption || currentImage.credit) && (
              <div className="text-white/60 text-sm mt-3 text-center">
                {currentImage.caption && (
                  <span className="italic">{currentImage.caption}</span>
                )}
                {currentImage.credit && (
                  <span className="ml-2 text-xs">
                    Foto: {currentImage.credit}
                  </span>
                )}
              </div>
            )}

            {/* Lightbox nav */}
            {images.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    prev();
                  }}
                  className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 text-white/60 hover:text-white p-2 text-2xl"
                  aria-label="Forrige bilde"
                >
                  ←
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    next();
                  }}
                  className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 text-white/60 hover:text-white p-2 text-2xl"
                  aria-label="Neste bilde"
                >
                  →
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
