import type { Metadata } from "next";
import type { SeoFields, SanityImageField } from "@/types/sanity";
import { urlFor } from "./sanity.client";

const siteUrl = process.env["NEXT_PUBLIC_SITE_URL"] ?? "https://tallodden.no";
const siteName = "Tallodden Bike Park";

function getOgImageUrl(image: SanityImageField): string {
  return urlFor(image).width(1200).height(630).fit("crop").url();
}

export function buildMetadata({
  title,
  description,
  seo,
  heroImage,
  path = "",
}: {
  title: string;
  description?: string;
  seo?: SeoFields;
  heroImage?: SanityImageField;
  path?: string;
}): Metadata {
  const metaTitle = seo?.metaTitle ?? `${title} | ${siteName}`;
  const metaDescription = seo?.metaDescription ?? description ?? "";
  const canonicalUrl = `${siteUrl}${path}`;

  const ogImageSource = seo?.ogImage ?? heroImage;
  const ogImage = ogImageSource ? getOgImageUrl(ogImageSource) : undefined;

  return {
    title: metaTitle,
    description: metaDescription,
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: canonicalUrl,
      siteName,
      images: ogImage
        ? [{ url: ogImage, width: 1200, height: 630, alt: title }]
        : [],
      locale: "nb_NO",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDescription,
      images: ogImage ? [ogImage] : [],
    },
  };
}
