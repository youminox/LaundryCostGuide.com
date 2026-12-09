import type { Metadata } from "next";
import Link from "next/link";
import { getArticlesByType } from "@/lib/articles";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Portable Washers, Spin Dryers & Folding Racks Reviews",
  description:
    "Browse apartment-tested comparisons and buying guides for full-auto portable washers, twin-tub machines, spin dryers, folding racks, and hookup kits.",
  alternates: { canonical: `${SITE_URL}/gear/` },
};

export default function GearHubPage() {
  const articles = getArticlesByType("transactional");

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-[#0f172a] sm:text-4xl">
        Apartment Washer, Dryer &amp; Rack Reviews ({articles.length})
      </h1>
      <p className="mt-3 max-w-3xl text-base text-[#475569]">
        Side-by-side comparisons of portable washing machines, high-RPM spin dryers, foldable drying racks, and sink adapters sized for US apartments.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {articles.slice(0, 60).map((item) => (
          <Link
            key={item.slug}
            href={`/${item.slug}/`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[#dce4ec] bg-white shadow-sm transition-shadow hover:shadow-md"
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
            <div className="p-5">
              <h2 className="font-display text-lg font-bold text-[#0f172a] group-hover:text-[#0c4a6e]">
                {item.title}
              </h2>
              <p className="mt-2 line-clamp-2 text-sm text-[#475569]">
                {item.metaDescription}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
