import type { Metadata } from "next";
import Link from "next/link";
import { getArticlesByType } from "@/lib/articles";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Apartment Laundry Cost Math & Hookup Guides",
  description:
    "Step-by-step guides on calculating cost per load, faucet adapter sizing, apartment lease rules, 110V electrical safety, and indoor drying without humidity.",
  alternates: { canonical: `${SITE_URL}/guides/` },
};

export default function GuidesHubPage() {
  const articles = getArticlesByType("informational");

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-[#0f172a] sm:text-4xl">
        Apartment Laundry Cost &amp; Hookup Guides ({articles.length})
      </h1>
      <p className="mt-3 max-w-3xl text-base text-[#475569]">
        Fast-loading, ad-light educational guides covering utility cost math, sink faucet connections, drain setups, and apartment lease compliance.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((item) => (
          <Link
            key={item.slug}
            href={`/${item.slug}/`}
            className="rounded-2xl border border-[#dce4ec] bg-white p-5 transition-shadow hover:shadow-md"
          >
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0c4a6e]">
              {item.readTime}
            </span>
            <h2 className="mt-1.5 font-display text-lg font-bold text-[#0f172a]">
              {item.title}
            </h2>
            <p className="mt-2 line-clamp-2 text-sm text-[#475569]">
              {item.metaDescription}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
