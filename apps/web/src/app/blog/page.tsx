import type { Metadata } from "next";
import Link from "next/link";
import { getBlogPosts } from "@/lib/queries";
import { buildMetadata } from "@/lib/metadata";
import { SanityImage } from "@/components/SanityImage";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Nyheter",
    description: "Siste nytt fra Tallodden Bike Park.",
    path: "/blog",
  });
}

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <div className="pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-5xl sm:text-7xl font-800 uppercase tracking-widest mb-12">
          Nyheter
        </h1>

        {posts.length === 0 && (
          <p className="text-surface-dark/60">Ingen innlegg publisert ennå.</p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article key={post._id} className="group">
              <Link href={`/blog/${post.slug.current}`}>
                {post.hero?.image && (
                  <div className="relative w-full overflow-hidden bg-surface-dark mb-4" style={{ aspectRatio: "16/9" }}>
                    <SanityImage
                      image={post.hero.image}
                      alt={post.hero.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                )}

                <div>
                  <time
                    dateTime={post.publishedAt}
                    className="font-display text-xs font-600 tracking-widest uppercase text-surface-dark/40"
                  >
                    {new Date(post.publishedAt).toLocaleDateString("nb-NO", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </time>

                  <h2 className="font-display text-xl sm:text-2xl font-700 uppercase tracking-wide mt-1 mb-2 group-hover:text-trail-green transition-colors leading-tight">
                    {post.title}
                  </h2>

                  {post.excerpt && (
                    <p className="text-sm text-surface-dark/70 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  )}

                  <span className="inline-block mt-3 font-display text-xs font-600 tracking-widest uppercase text-trail-green">
                    Les mer →
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
