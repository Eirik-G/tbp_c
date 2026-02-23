import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBlogPost, getAllBlogSlugs } from "@/lib/queries";
import { buildMetadata } from "@/lib/metadata";
import { Hero } from "@/components/Hero";
import { PortableTextRenderer } from "@/components/PortableTextRenderer";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  return getAllBlogSlugs();
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug);

  if (!post) {
    return { title: "Innlegg ikke funnet" };
  }

  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    seo: post.seo,
    heroImage: post.hero?.image,
    path: `/blog/${slug}`,
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getBlogPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="pt-16">
      {post.hero && <Hero hero={post.hero} />}

      {!post.hero && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-4">
          <h1 className="font-display text-4xl sm:text-6xl font-800 uppercase tracking-widest">
            {post.title}
          </h1>
        </div>
      )}

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="flex items-center gap-4 text-sm text-surface-dark/50">
          <time
            dateTime={post.publishedAt}
            className="font-display text-xs font-600 tracking-widest uppercase"
          >
            {new Date(post.publishedAt).toLocaleDateString("nb-NO", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </time>
          {post.author && (
            <>
              <span aria-hidden="true">·</span>
              <span>{post.author}</span>
            </>
          )}
        </div>

        {post.excerpt && (
          <p className="mt-4 text-lg text-surface-dark/70 leading-relaxed border-l-4 border-trail-green pl-4">
            {post.excerpt}
          </p>
        )}
      </div>

      {post.body && post.body.length > 0 && (
        <PortableTextRenderer content={post.body} />
      )}
    </div>
  );
}
