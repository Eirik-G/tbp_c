import type { PortableTextBlock } from "@portabletext/react";

export interface SanityImageAsset {
  _id: string;
  url: string;
  metadata: {
    dimensions: {
      width: number;
      height: number;
      aspectRatio: number;
    };
    lqip: string;
  };
}

export interface SanityImageField {
  _type: "image";
  asset: SanityImageAsset;
  hotspot?: {
    x: number;
    y: number;
    height: number;
    width: number;
  };
  crop?: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
}

export interface FigureImage {
  _type: "figureImage";
  _key: string;
  image: SanityImageField;
  alt: string;
  caption?: string;
  credit?: string;
}

export interface GalleryEmbedBlock {
  _type: "galleryEmbed";
  _key: string;
  gallery: {
    _id: string;
    title: string;
    slug: { current: string };
    images: FigureImage[];
  } | null;
  display: "single" | "carousel";
  imageIndex?: number;
  showTitle?: boolean;
  linkToGallery?: boolean;
}

export type PortableTextContent = (
  | PortableTextBlock
  | FigureImage
  | GalleryEmbedBlock
)[];

export interface HeroSection {
  image: SanityImageField;
  title: string;
  ingress?: string;
}

export interface TrailStatus {
  green: boolean;
  greenComment?: string;
  blue: boolean;
  blueComment?: string;
  red: boolean;
  redComment?: string;
  black: boolean;
  blackComment?: string;
}

export interface Page {
  _id: string;
  _type: "page";
  title: string;
  slug: { current: string };
  hero?: HeroSection;
  body?: PortableTextContent;
  seo?: SeoFields;
}

export interface HomePage {
  _id: string;
  _type: "homePage";
  title: string;
  hero?: HeroSection;
  trailStatus?: TrailStatus;
  body?: PortableTextContent;
  seo?: SeoFields;
}

export interface BlogPost {
  _id: string;
  _type: "blogPost";
  title: string;
  slug: { current: string };
  publishedAt: string;
  author?: string;
  hero?: HeroSection;
  excerpt?: string;
  body?: PortableTextContent;
  seo?: SeoFields;
}

export interface Gallery {
  _id: string;
  _type: "gallery";
  title: string;
  slug: { current: string };
  description?: string;
  images: FigureImage[];
  seo?: SeoFields;
}

export interface SeoFields {
  metaTitle?: string;
  metaDescription?: string;
  ogImage?: SanityImageField;
}
