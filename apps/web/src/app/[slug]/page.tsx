import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPage, getAllPageSlugs } from "@/lib/queries";
import { buildMetadata } from "@/lib/metadata";
import { Hero } from "@/components/Hero";
import { PortableTextRenderer } from "@/components/PortableTextRenderer";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  return getAllPageSlugs();
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPage(slug);

  if (!page) {
    return { title: "Side ikke funnet" };
  }

  return buildMetadata({
    title: page.title,
    seo: page.seo,
    heroImage: page.hero?.image,
    path: `/${slug}`,
  });
}

export default async function DynamicPage({ params }: PageProps) {
  const { slug } = await params;
  const page = await getPage(slug);

  if (!page) {
    notFound();
  }

  return (
    <div className="pt-16">
      {page.hero && <Hero hero={page.hero} />}

      {!page.hero && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-4">
          <h1 className="font-display text-4xl sm:text-6xl font-800 uppercase tracking-widest">
            {page.title}
          </h1>
        </div>
      )}

      {page.body && page.body.length > 0 && (
        <PortableTextRenderer content={page.body} />
      )}
    </div>
  );
}
