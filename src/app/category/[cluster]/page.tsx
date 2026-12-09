import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AmazonProductCard from "@/components/AmazonProductCard";
import { CLUSTER_DEFAULT_PRODUCTS } from "@/lib/amazon";
import { getArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterById, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster } = await params;
  const def = getClusterById(cluster);
  if (!def) return {};
  return {
    title: def.name,
    description: def.description,
    alternates: { canonical: `${SITE_URL}/category/${def.id}/` },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster } = await params;
  const def = getClusterById(cluster);
  if (!def) notFound();

  const items = getArticlesByCluster(def.id);
  const transactional = items.filter((i) => i.type === "transactional");
  const informational = items.filter((i) => i.type === "informational");
  const defaultProd =
    CLUSTER_DEFAULT_PRODUCTS[def.id] ||
    CLUSTER_DEFAULT_PRODUCTS["portable-washers"];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#475569]">
        <Link href="/" className="hover:text-[#0c4a6e]">Home</Link>
        <span className="mx-2">/</span>
        <span className="font-medium text-[#0f172a]">{def.shortName}</span>
      </nav>

      <h1 className="font-display text-3xl font-bold text-[#0f172a] sm:text-4xl">
        {def.name}
      </h1>
      <p className="mt-3 max-w-3xl text-base text-[#475569]">{def.description}</p>

      <AmazonProductCard product={defaultProd} />

      {transactional.length > 0 && (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-bold text-[#0f172a]">
            Reviews &amp; Comparisons ({transactional.length})
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {transactional.map((item) => (
              <Link
                key={item.slug}
                href={`/${item.slug}/`}
                className="group overflow-hidden rounded-2xl border border-[#dce4ec] bg-white shadow-sm transition-shadow hover:shadow-md"
              >
                {item.image && (
                  <div className="aspect-[3/2] w-full overflow-hidden bg-[#ebf0f5]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.title}
                      width={960}
                      height={640}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
                <div className="p-4">
                  <h3 className="font-display text-base font-bold text-[#0f172a] group-hover:text-[#0c4a6e]">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {informational.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold text-[#0f172a]">
            Cost &amp; Hookup Guides ({informational.length})
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {informational.map((item) => (
              <Link
                key={item.slug}
                href={`/${item.slug}/`}
                className="rounded-2xl border border-[#dce4ec] bg-white p-4 transition-shadow hover:shadow-md"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0c4a6e]">
                  Guide
                </span>
                <h3 className="mt-1 font-display text-base font-bold text-[#0f172a]">
                  {item.title}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
