import React from "react";
import { Link, useParams } from "react-router-dom";
import { newsData } from "@/data/newsData";

function NewsDetailPage() {
  const { slug } = useParams();

const article = newsData.find(
  (item) => item.slug === slug
);
if (!article) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">
            Article Not Found
          </h1>

          <p className="text-muted-foreground">
            The requested article does not exist.
          </p>
        </div>
      </main>
    );
  }

  return (
  <main className="bg-background">

    <section className="section-spacing">
      <div className="container-custom max-w-5xl">

        {/* Featured Image */}
        {article.featuredImage && (
          <div className="mb-12 overflow-hidden rounded-2xl border border-border bg-muted">
  <img
    src={article.featuredImage}
    alt={article.imageAlt || article.title}
    className="w-full h-auto object-contain"
  />
</div>
        )}

        {/* Category */}
        <div className="mb-4">
          <span className="inline-flex rounded-full bg-primary/10 px-4 py-1 text-sm font-medium text-primary">
            {article.category}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold leading-tight text-foreground md:text-5xl">
          {article.title}
        </h1>

        {/* Metadata */}
        <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">

          {article.date && (
            <span>{article.date}</span>
          )}

          {article.author && (
            <>
              <span>•</span>
              <span>{article.author}</span>
            </>
          )}

        </div>

        {/* Excerpt */}
{article.excerpt && (
  <p className="mt-8 text-xl md:text-2xl leading-relaxed font-medium text-foreground/80 max-w-4xl">
    {article.excerpt}
  </p>
)}
        {/* Article Content */}
{article.content && (
  <article className="mt-12">
    <div
      className="
        mx-auto
        max-w-4xl

        [&>p]:mb-6
        [&>p]:text-lg
        [&>p]:leading-8
        [&>p]:text-muted-foreground

        [&_strong]:font-semibold
        [&_strong]:text-foreground

        [&_h2]:mt-12
        [&_h2]:mb-4
        [&_h2]:text-3xl
        [&_h2]:font-bold
        [&_h2]:text-foreground

        [&_ul]:my-6
        [&_ul]:list-disc
        [&_ul]:pl-6

        [&_li]:mb-2
        [&_li]:leading-8
      "
      dangerouslySetInnerHTML={{ __html: article.content }}
    />
  </article>
)}
    <div className="mt-20 border-t border-border pt-8">

  {/* Back Button */}
  <div className="mb-12">
    <Link
      to="/news"
      className="inline-flex items-center rounded-lg border border-border bg-background px-5 py-3 text-sm font-medium text-foreground transition-all hover:bg-muted hover:shadow-sm"
    >
      ← Back to News
    </Link>
  </div>

  {/* Closing CTA */}
  <section className="overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-600 px-8 py-14 text-white md:px-14">

    <div className="max-w-3xl">

      <span className="inline-block rounded-full bg-white/15 px-4 py-1 text-sm font-medium">
        News & Insights
      </span>

      <h2 className="mt-5 text-3xl font-bold md:text-4xl">
        Stay Connected with IBIP
      </h2>

      <p className="mt-5 text-lg leading-8 text-white/90">
        Discover the latest updates, strategic initiatives, partnerships,
        and industrial developments from PT International Bintan Industrial Park.
      </p>

      <div className="mt-8">
        <Link
          to="/news"
          className="inline-flex items-center rounded-lg bg-white px-6 py-3 font-semibold text-emerald-700 transition hover:scale-[1.02]"
        >
          View All News →
        </Link>
      </div>

    </div>

  </section>

</div>

      </div>
    </section>

  </main>
);
}

export default NewsDetailPage;