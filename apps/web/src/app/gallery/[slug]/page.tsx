import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getGallery, getAllGallerySlugs } from "@/lib/queries";
import { buildMetadata } from "@/lib/metadata";
import { GalleryCarousel } from "@/components/GalleryCarousel";
import { SanityImage } from "@/components/SanityImage";

interface GalleryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  return getAllGallerySlugs();
}

export async function generateMetadata({
  params,
}: GalleryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const gallery = await getGallery(slug);

  if (!gallery) {
    return { title: "Galleri ikke funnet" };
  }

  const firstImage = gallery.images[0];

  return buildMetadata({
    title: gallery.title,
    description: gallery.description,
    seo: gallery.seo,
    heroImage: firstImage?.image,
    path: `/gallery/${slug}`,
  });
}

export default async function GalleryDetailPage({ params }: GalleryPageProps) {
  const { slug } = await params;
  const gallery = await getGallery(slug);

  if (!gallery) {
    notFound();
  }

  const hasImages = gallery.images.length > 0;

  return (
    <div className="pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-5xl sm:text-7xl font-800 uppercase tracking-widest mb-4">
          {gallery.title}
        </h1>

        {gallery.description && (
          <p className="text-surface-dark/70 text-lg mb-10 max-w-2xl">
            {gallery.description}
          </p>
        )}

        {!hasImages && (
          <p className="text-surface-dark/50">Dette galleriet har ingen bilder ennå.</p>
        )}

        {hasImages && (
          <>
            {/* Carousel view */}
            <div className="mb-12 max-w-4xl">
              <GalleryCarousel images={gallery.images} />
            </div>

            {/* Grid view */}
            <div>
              <h2 className="font-display text-2xl font-700 uppercase tracking-widest mb-6">
                Alle bilder
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
                {gallery.images.map((figure, index) => (
                  <div
                    key={figure._key ?? index}
                    className="relative overflow-hidden bg-surface-dark"
                    style={{ aspectRatio: "1/1" }}
                  >
                    <SanityImage
                      image={figure.image}
                      alt={figure.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      quality={75}
                    />
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
