import Link from "next/link";
import LaundryCostCalculator from "@/components/LaundryCostCalculator";
import SplitHeading from "@/components/SplitHeading";
import AmazonProductCard from "@/components/AmazonProductCard";
import { CLUSTER_DEFAULT_PRODUCTS } from "@/lib/amazon";
import { getArticlesByType } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function HomePage() {
  const transactional = getArticlesByType("transactional")
    .filter((a) => Boolean(a.image))
    .slice(0, 6);
  const informational = getArticlesByType("informational").slice(0, 6);

  const webAppJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${SITE_DOMAIN} Laundromat vs. Portable Washer Calculator`,
    url: SITE_URL,
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    description:
      "Compare monthly US laundromat costs against running a portable washing machine in your apartment and calculate your exact payback period in months.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }}
      />

      {/* Hero + Calculator */}
      <section className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 sm:pt-14">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full bg-[#ecfdf5] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0d9488]">
            US Apartment Laundry Cost &amp; Payback Guide
          </span>
          <SplitHeading
            as="h1"
            text="Should You Keep Paying the Laundromat or Buy a"
            accent={{ text: "Portable Washer?", className: "text-[#0d9488]" }}
            className="mt-4 font-display text-3xl font-bold leading-tight text-[#0f172a] sm:text-5xl"
          />
          <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
            Compare your exact monthly laundromat bill against washing at home with real US water and electricity rates—and see in how many months a portable washer pays for itself.
          </p>
        </div>

        <div className="mt-8">
          <LaundryCostCalculator />
        </div>
      </section>

      {/* Animated Savings Counters */}
      <section className="border-y border-[#dce4ec] bg-white py-12" data-reveal>
        <div className="mx-auto grid max-w-6xl gap-6 px-4 text-center sm:grid-cols-3 sm:px-6">
          <div className="rounded-2xl bg-[#f6f8fa] p-6">
            <p
              className="font-display text-4xl font-bold text-[#0c4a6e]"
              data-counter="102"
              data-prefix="$"
              data-suffix="/mo"
            >
              $102/mo
            </p>
            <p className="mt-2 text-sm font-medium text-[#475569]">
              Average US laundromat bill for 3 loads/week ($7.75 wash + dry)
            </p>
          </div>
          <div className="rounded-2xl bg-[#ecfdf5] p-6">
            <p
              className="font-display text-4xl font-bold text-[#0d9488]"
              data-counter="3"
              data-suffix=" mo"
            >
              3 mo
            </p>
            <p className="mt-2 text-sm font-medium text-[#0f766e]">
              Typical payback period for a $250 portable washer + drying rack
            </p>
          </div>
          <div className="rounded-2xl bg-[#f6f8fa] p-6">
            <p
              className="font-display text-4xl font-bold text-[#0c4a6e]"
              data-counter="1150"
              data-prefix="$"
              data-suffix="/yr"
            >
              $1,150/yr
            </p>
            <p className="mt-2 text-sm font-medium text-[#475569]">
              Estimated annual savings once your apartment setup is paid off
            </p>
          </div>
        </div>
      </section>

      {/* Featured Transactional Articles WITH Photos */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6" data-reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#0d9488]">
              Top-Tested Apartment Gear
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#0f172a] sm:text-3xl">
              Portable Washers, Spin Dryers &amp; Rack Comparisons
            </h2>
          </div>
          <Link
            href="/gear/"
            className="text-sm font-semibold text-[#0c4a6e] hover:text-[#0d9488]"
          >
            Browse all reviews →
          </Link>
        </div>

        {transactional.length > 0 ? (
          <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {transactional.map((item) => (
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
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0d9488]">
                    Buying Guide &amp; Review
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-[#0f172a] group-hover:text-[#0c4a6e]">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-[#475569]">
                    {item.metaDescription}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-[#dce4ec] bg-white p-6 text-sm text-[#475569]">
            Featured product comparisons with realistic photography appear here as soon as transactional guides are published.
          </div>
        )}
      </section>

      {/* Apartment Hookup ScrollStory */}
      <section className="border-y border-[#dce4ec] bg-white py-14" data-reveal>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0d9488]">
              4-Step Apartment Setup
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#0f172a] sm:text-3xl">
              How a Portable Washer Hooks Up Without Permanent Plumbing
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "01",
                title: "Snap-On Sink Adapter",
                desc: "Unscrew your kitchen or bathroom aerator and thread on a brass quick-connect coupler in under 60 seconds.",
              },
              {
                step: "02",
                title: "Secure Drain Hose",
                desc: "Hook the U-shaped drain hose over your sink rim or bathtub edge with a lint-catcher mesh sock.",
              },
              {
                step: "03",
                title: "Standard 110V Outlet",
                desc: "Plug into any standard 15A US apartment outlet (300W–450W draw—far less than a microwave or hair dryer).",
              },
              {
                step: "04",
                title: "Spin & Fold-Rack Dry",
                desc: "High-RPM spinning removes up to 90% of moisture so clothes air-dry cleanly on a collapsible rack.",
              },
            ].map((s) => (
              <div
                key={s.step}
                className="rounded-2xl border border-[#dce4ec] bg-[#f6f8fa] p-5"
              >
                <span className="font-display text-2xl font-bold text-[#0d9488]">
                  {s.step}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#0f172a]">
                  {s.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Browse by Category / Cluster */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6" data-reveal>
        <h2 className="font-display text-2xl font-bold text-[#0f172a] sm:text-3xl">
          Explore Apartment Laundry Categories
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CLUSTERS.map((c) => (
            <Link
              key={c.id}
              href={`/category/${c.id}/`}
              className="rounded-2xl border border-[#dce4ec] bg-white p-5 transition-shadow hover:shadow-md"
            >
              <h3 className="font-display text-lg font-bold text-[#0c4a6e]">
                {c.name}
              </h3>
              <p className="mt-1.5 text-sm text-[#475569]">{c.description}</p>
            </Link>
          ))}
        </div>

        {/* Informational Guides List */}
        {informational.length > 0 && (
          <div className="mt-12">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-display text-2xl font-bold text-[#0f172a]">
                Cost Math &amp; Hookup Guides
              </h2>
              <Link
                href="/guides/"
                className="text-sm font-semibold text-[#0c4a6e] hover:text-[#0d9488]"
              >
                All guides →
              </Link>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {informational.map((g) => (
                <Link
                  key={g.slug}
                  href={`/${g.slug}/`}
                  className="rounded-2xl border border-[#dce4ec] bg-white p-5 transition-shadow hover:shadow-md"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0c4a6e]">
                    Setup &amp; Cost Guide
                  </span>
                  <h3 className="mt-1 font-display text-base font-bold text-[#0f172a]">
                    {g.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        )}

        <AmazonProductCard product={CLUSTER_DEFAULT_PRODUCTS["portable-washers"]} />
      </section>
    </>
  );
}
