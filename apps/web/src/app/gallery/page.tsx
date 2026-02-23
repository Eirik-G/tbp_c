import type { Metadata } from "next";
import Link from "next/link";
import { getGalleries } from "@/lib/queries";
import { buildMetadata } from "@/lib/metadata";
import { SanityImage } from "@/components/SanityImage";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Galleri",
    description: "Bilder fra Tallodden Bike Park.",
    path: "/gallery",
  });
}

export default async function GalleryPage() {
  const galleries = await getGalleries();

  return (
    <div className="pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-5xl sm:text-7xl font-800 uppercase tracking-widest mb-12">
          Galleri
        </h1>

        {galleries.length === 0 && (
          <p className="text-surface-dark/60">Ingen gallerier publisert ennå.</p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {galleries.map((gallery) => {
            const firstImage = gallery.images[0];

            return (
              <Link
                key={gallery._id}
                href={`/gallery/${gallery.slug.current}`}
                className="group block"
              >
                <div
                  className="relative w-full overflow-hidden bg-surface-dark mb-4"
                  style={{ aspectRatio: "3/2" }}
                >
                  {firstImage ? (
                    <SanityImage
                      image={firstImage.image}
                      alt={firstImage.alt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-surface-dark/20 flex items-center justify-center">
                      <span className="font-display text-sm text-surface-dark/40 uppercase tracking-widest">
                        Ingen bilder
                      </span>
                    </div>
                  )}

                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
                    <span className="font-display text-xs font-600 tracking-widest uppercase text-white/60">
                      {gallery.images.length} bilder
                    </span>
                  </div>
                </div>

                <h2 className="font-display text-xl sm:text-2xl font-700 uppercase tracking-wide group-hover:text-trail-green transition-colors">
                  {gallery.title}
                </h2>

                {gallery.description && (
                  <p className="text-sm text-surface-dark/60 mt-1 line-clamp-2">
                    {gallery.description}
                  </p>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
