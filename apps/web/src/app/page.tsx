import type { Metadata } from "next";
import { getHomePage } from "@/lib/queries";
import { buildMetadata } from "@/lib/metadata";
import { Hero } from "@/components/Hero";
import { TrailStatusDisplay } from "@/components/TrailStatusDisplay";
import { PortableTextRenderer } from "@/components/PortableTextRenderer";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getHomePage();

  return buildMetadata({
    title: page?.title ?? "Tallodden Bike Park",
    seo: page?.seo,
    heroImage: page?.hero?.image,
    path: "/",
  });
}

export default async function HomePage() {
  const page = await getHomePage();

  return (
    <div className="pt-16">
      {page?.hero && <Hero hero={page.hero} />}

      <TrailStatusDisplay trailStatus={page?.trailStatus ?? null} />

      {page?.body && page.body.length > 0 && (
        <PortableTextRenderer content={page.body} />
      )}
    </div>
  );
}
