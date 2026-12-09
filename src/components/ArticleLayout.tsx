import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import AmazonProductCard from "@/components/AmazonProductCard";
import ReadingProgress from "@/components/ReadingProgress";
import { CLUSTER_DEFAULT_PRODUCTS } from "@/lib/amazon";
import { type ArticleData, type ArticleIndexEntry } from "@/lib/articles";
import { getClusterById, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export default function ArticleLayout({
  article,
  related,
}: {
  article: ArticleData;
  related: ArticleIndexEntry[];
}) {
  const cluster = getClusterById(article.cluster);
  const isTransactional = article.type === "transactional";
  const hasImage = isTransactional && Boolean(article.image);
  const contextualProduct =
    CLUSTER_DEFAULT_PRODUCTS[article.cluster] ||
    CLUSTER_DEFAULT_PRODUCTS["portable-washers"];

  const canonicalUrl = `${SITE_URL}/${article.slug}/`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    mainEntityOfPage: canonicalUrl,
    ...(hasImage ? { image: [`${SITE_URL}${article.image}`] } : {}),
    author: {
      "@type": "Organization",
      name: SITE_DOMAIN,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_DOMAIN,
      url: SITE_URL,
    },
  };

  const faqJsonLd =
    article.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.answer,
            },
          })),
        }
      : null;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      ...(cluster
        ? [
            {
              "@type": "ListItem",
              position: 2,
              name: cluster.shortName,
              item: `${SITE_URL}/category/${cluster.id}/`,
            },
          ]
        : []),
      {
        "@type": "ListItem",
        position: cluster ? 3 : 2,
        name: article.title,
        item: canonicalUrl,
      },
    ],
  };

  const itemListJsonLd =
    isTransactional && article.products && article.products.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: article.title,
          itemListElement: article.products.map((p, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: p.name,
          })),
        }
      : null;

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {itemListJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
        />
      )}

      <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#475569]">
          <Link href="/" className="hover:text-[#0c4a6e]">Home</Link>
          <span>/</span>
          {cluster && (
            <>
              <Link href={`/category/${cluster.id}/`} className="hover:text-[#0c4a6e]">
                {cluster.shortName}
              </Link>
              <span>/</span>
            </>
          )}
          <span className="truncate font-medium text-[#0f172a]">{article.title}</span>
        </nav>

        {/* Header */}
        <header className="border-b border-[#dce4ec] pb-7">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold uppercase tracking-wider">
            <span
              className={`rounded-full px-3 py-1 ${
                isTransactional
                  ? "bg-[#ecfdf5] text-[#0d9488]"
                  : "bg-[#ebf0f5] text-[#0c4a6e]"
              }`}
            >
              {isTransactional ? "Buying Guide & Comparison" : "Apartment Cost & Setup Guide"}
            </span>
            {cluster && (
              <Link
                href={`/category/${cluster.id}/`}
                className="text-[#475569] hover:text-[#0c4a6e]"
              >
                {cluster.name}
              </Link>
            )}
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-[#0f172a] sm:text-4xl">
            {article.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-[#475569]">
            <span>Updated {article.updatedAt}</span>
            <span>•</span>
            <span>{article.readTime}</span>
            <span>•</span>
            <span>{article.wordCount.toLocaleString("en-US")} words</span>
          </div>
        </header>

        {/* Direct Answer Box (Featured Snippet / AI Overview) */}
        <div className="mt-7 rounded-2xl border-l-4 border-[#0d9488] bg-white p-5 shadow-sm sm:p-6">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0d9488]">
            Quick Answer
          </p>
          <p className="mt-2 text-base leading-relaxed text-[#0f172a]">
            {article.directAnswer}
          </p>
        </div>

        {/* Transactional Hero Image (< 100 KB WebP) — STRICTLY NEVER rendered on informational pages */}
        {hasImage && (
          <figure className="mt-7 overflow-hidden rounded-2xl border border-[#dce4ec] bg-white shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={article.image!}
              alt={article.imageAlt || article.title}
              width={article.imageWidth || 960}
              height={article.imageHeight || 640}
              className="h-auto w-full object-cover"
            />
          </figure>
        )}

        {/* Above-the-fold Comparison Table */}
        {article.comparisonTable && (
          <section className="mt-8 overflow-x-auto rounded-2xl border border-[#dce4ec] bg-white p-4 shadow-sm sm:p-6">
            {article.comparisonTable.caption && (
              <h2 className="mb-3 font-display text-xl font-bold text-[#0f172a]">
                {article.comparisonTable.caption}
              </h2>
            )}
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b-2 border-[#dce4ec] bg-[#f6f8fa]">
                  {article.comparisonTable.headers.map((h, i) => (
                    <th key={i} className="px-3.5 py-2.5 font-semibold text-[#0f172a]">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {article.comparisonTable.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="border-b border-[#ebf0f5] last:border-0">
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="px-3.5 py-2.5 text-[#334155]">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {/* Transactional Product Reviews */}
        {isTransactional && article.products && article.products.length > 0 && (
          <section className="mt-10 space-y-6">
            <h2 className="font-display text-2xl font-bold text-[#0f172a]">
              Detailed Apartment Product Breakdown
            </h2>
            {article.products.map((prod, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[#dce4ec] bg-white p-5 shadow-sm sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full bg-[#0c4a6e] px-3 py-1 text-xs font-semibold text-white">
                    #{idx + 1} {prod.badge || "Top Pick"}
                  </span>
                  {prod.priceRange && (
                    <span className="text-xs font-semibold text-[#475569]">
                      Typical US Price: {prod.priceRange}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-[#0f172a]">
                  {prod.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#0d9488]">
                  Best for: {prod.bestFor}
                </p>

                <p className="mt-3 text-base leading-relaxed text-[#334155]">
                  {prod.analysis}
                </p>

                {prod.keySpecs.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {prod.keySpecs.map((spec, sIdx) => (
                      <span
                        key={sIdx}
                        className="rounded-lg bg-[#f6f8fa] px-2.5 py-1 text-xs font-medium text-[#334155]"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-5 grid gap-4 border-t border-[#ebf0f5] pt-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                      Pros
                    </p>
                    <ul className="mt-1.5 space-y-1 text-sm text-[#334155]">
                      {prod.pros.map((p, pIdx) => (
                        <li key={pIdx}>+ {p}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-rose-700">
                      Cons
                    </p>
                    <ul className="mt-1.5 space-y-1 text-sm text-[#334155]">
                      {prod.cons.map((c, cIdx) => (
                        <li key={cIdx}>− {c}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-5">
                  <AmazonButton
                    queryUS={prod.queryUS}
                    queryES={prod.queryES}
                    asinUS={prod.asinUS}
                    asinES={prod.asinES}
                    label={`Check ${prod.name} on Amazon`}
                  />
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Main Editorial Sections */}
        <div className="prose prose-slate mt-10 max-w-none prose-headings:font-display prose-headings:text-[#0f172a] prose-a:text-[#0d9488]">
          {article.sections.map((sec, idx) => (
            <section key={idx} className="mt-8">
              <h2>{sec.heading}</h2>
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx}>{p}</p>
              ))}
              {sec.bullets && sec.bullets.length > 0 && (
                <ul>
                  {sec.bullets.map((b, bIdx) => (
                    <li key={bIdx}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {article.buyersGuide && (
            <section className="mt-10 rounded-2xl border border-[#dce4ec] bg-white p-6 not-prose">
              <h2 className="font-display text-2xl font-bold text-[#0f172a]">
                {article.buyersGuide.heading}
              </h2>
              <div className="mt-3 space-y-3 text-base leading-relaxed text-[#334155]">
                {article.buyersGuide.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Contextual Amazon Card (guaranteed on BOTH informational and transactional pages) */}
        <AmazonProductCard
          product={{
            ...contextualProduct,
            title: `${contextualProduct.title} — ${article.amazonProductFocus}`,
          }}
        />

        {/* Calculator CTA */}
        <div className="my-8 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#0c4a6e] p-6 text-white sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#bae6fd]">
              Free Payback Tool
            </p>
            <p className="mt-1 font-display text-xl font-bold">
              See how many months until a portable washer pays for itself
            </p>
          </div>
          <Link
            href="/calculator/"
            className="shrink-0 rounded-full bg-[#0d9488] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0f766e]"
          >
            Open Cost Calculator →
          </Link>
        </div>

        {/* FAQs */}
        {article.faqs.length > 0 && (
          <section className="mt-10">
            <h2 className="font-display text-2xl font-bold text-[#0f172a]">
              Frequently Asked Questions
            </h2>
            <div className="mt-4 space-y-4">
              {article.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-[#dce4ec] bg-white p-5"
                >
                  <h3 className="font-display text-lg font-bold text-[#0f172a]">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Internal Linking (Silo / Cluster) */}
        {related.length > 0 && (
          <section className="mt-12 border-t border-[#dce4ec] pt-8">
            <h2 className="font-display text-xl font-bold text-[#0f172a]">
              Related Apartment Laundry Guides &amp; Comparisons
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/${rel.slug}/`}
                  className="rounded-2xl border border-[#dce4ec] bg-white p-4 transition-shadow hover:shadow-md"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0d9488]">
                    {rel.type === "transactional" ? "Product Comparison" : "Setup & Cost Guide"}
                  </span>
                  <h3 className="mt-1 font-display text-base font-bold text-[#0f172a]">
                    {rel.title}
                  </h3>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
