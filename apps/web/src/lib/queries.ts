import { client } from "./sanity.client";
import type {
  HomePage,
  Page,
  BlogPost,
  Gallery,
} from "@/types/sanity";

const imageFields = `
  _type,
  asset->{
    _id,
    url,
    metadata {
      dimensions {
        width,
        height,
        aspectRatio
      },
      lqip
    }
  },
  hotspot,
  crop
`;

const figureImageFields = `
  _type,
  _key,
  alt,
  caption,
  credit,
  image {
    ${imageFields}
  }
`;

const heroFields = `
  image {
    ${imageFields}
  },
  title,
  ingress
`;

const seoFields = `
  metaTitle,
  metaDescription,
  ogImage {
    ${imageFields}
  }
`;

const galleryRefFields = `
  _id,
  title,
  slug { current },
  images[] {
    ${figureImageFields}
  }
`;

const portableTextFields = `
  ...,
  _type == "figureImage" => {
    ${figureImageFields}
  },
  _type == "galleryEmbed" => {
    _type,
    _key,
    display,
    imageIndex,
    showTitle,
    linkToGallery,
    gallery->{
      ${galleryRefFields}
    }
  }
`;

export async function getHomePage(): Promise<HomePage | null> {
  return client.fetch<HomePage | null>(
    `*[_type == "homePage"][0] {
      _id,
      _type,
      title,
      hero {
        ${heroFields}
      },
      trailStatus {
        green,
        greenComment,
        blue,
        blueComment,
        red,
        redComment,
        black,
        blackComment
      },
      body[] {
        ${portableTextFields}
      },
      seo {
        ${seoFields}
      }
    }`
  );
}

export async function getPage(slug: string): Promise<Page | null> {
  return client.fetch<Page | null>(
    `*[_type == "page" && slug.current == $slug][0] {
      _id,
      _type,
      title,
      slug { current },
      hero {
        ${heroFields}
      },
      body[] {
        ${portableTextFields}
      },
      seo {
        ${seoFields}
      }
    }`,
    { slug }
  );
}

export async function getAllPageSlugs(): Promise<{ slug: string }[]> {
  const results = await client.fetch<{ slug: { current: string } }[]>(
    `*[_type == "page"] { slug { current } }`
  );
  return results.map((r) => ({ slug: r.slug.current }));
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  return client.fetch<BlogPost[]>(
    `*[_type == "blogPost"] | order(publishedAt desc) {
      _id,
      _type,
      title,
      slug { current },
      publishedAt,
      author,
      excerpt,
      hero {
        ${heroFields}
      },
      seo {
        ${seoFields}
      }
    }`
  );
}

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  return client.fetch<BlogPost | null>(
    `*[_type == "blogPost" && slug.current == $slug][0] {
      _id,
      _type,
      title,
      slug { current },
      publishedAt,
      author,
      excerpt,
      hero {
        ${heroFields}
      },
      body[] {
        ${portableTextFields}
      },
      seo {
        ${seoFields}
      }
    }`,
    { slug }
  );
}

export async function getAllBlogSlugs(): Promise<{ slug: string }[]> {
  const results = await client.fetch<{ slug: { current: string } }[]>(
    `*[_type == "blogPost"] { slug { current } }`
  );
  return results.map((r) => ({ slug: r.slug.current }));
}

export async function getGalleries(): Promise<Gallery[]> {
  return client.fetch<Gallery[]>(
    `*[_type == "gallery"] | order(_createdAt desc) {
      _id,
      _type,
      title,
      slug { current },
      description,
      images[] {
        ${figureImageFields}
      },
      seo {
        ${seoFields}
      }
    }`
  );
}

export async function getGallery(slug: string): Promise<Gallery | null> {
  return client.fetch<Gallery | null>(
    `*[_type == "gallery" && slug.current == $slug][0] {
      _id,
      _type,
      title,
      slug { current },
      description,
      images[] {
        ${figureImageFields}
      },
      seo {
        ${seoFields}
      }
    }`,
    { slug }
  );
}

export async function getAllGallerySlugs(): Promise<{ slug: string }[]> {
  const results = await client.fetch<{ slug: { current: string } }[]>(
    `*[_type == "gallery"] { slug { current } }`
  );
  return results.map((r) => ({ slug: r.slug.current }));
}
