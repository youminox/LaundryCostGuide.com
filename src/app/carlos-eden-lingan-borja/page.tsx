import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

const CANONICAL_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: "Carlos Eden Lingan Borja (Charlie Lingan) — Owner & Publisher",
  description:
    "Official ownership disclosure, apartment laundry publishing mission, and business trajectory of Carlos Eden Lingan Borja (Charlie Lingan), founder of LaundryCostGuide.com.",
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    type: "profile",
    url: CANONICAL_URL,
    siteName: SITE_DOMAIN,
    title: "Carlos Eden Lingan Borja (Charlie Lingan) — Owner of LaundryCostGuide.com",
    description:
      "Meet the legal owner and editorial director behind LaundryCostGuide.com's apartment laundromat payback calculator and portable washer guides.",
  },
};

export default function OwnerProfilePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${CANONICAL_URL}#profile`,
    url: CANONICAL_URL,
    name: "Carlos Eden Lingan Borja — Official Owner of LaundryCostGuide.com",
    inLanguage: "en-US",
    isPartOf: {
      "@type": "WebSite",
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
    },
    mainEntity: {
      "@type": "Person",
      name: "Carlos Eden Lingan Borja",
      alternateName: "Charlie Lingan",
      jobTitle: "Founder, Digital Entrepreneur & Editorial Director",
      email: "info@charlielingan.com",
      url: "https://charlielingan.com",
      sameAs: ["https://charlielingan.com"],
      knowsAbout: [
        "Apartment Laundry Cost Modeling & Payback Math",
        "Portable Washing Machines, Spin Dryers & Folding Drying Racks",
        "Consumer Utility Publishing & E-Commerce Comparisons",
        "Digital Brand Building & Operations",
      ],
    },
  };

  const trajectoryItems = [
    {
      brand: "You Minox",
      focus: "Digital Publishing & Calculator Utilities",
      description:
        "Independent publishing studio focused on practical household cost calculators, detailed specification comparisons, and transparent buyer guides.",
    },
    {
      brand: "Venzzio",
      focus: "Consumer Brand Strategy & Product Experience",
      description:
        "Brand-building venture grounded in clear product positioning, honest value comparisons, and practical everyday usability.",
    },
    {
      brand: "Proflimsa",
      focus: "Cleaning & Maintenance Operations",
      description:
        "Real-world commercial operations background in cleaning efficiency, equipment upkeep, and repeatable cost-per-cycle management.",
    },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#475569]">
        <Link href="/" className="hover:text-[#0c4a6e]">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="font-semibold text-[#0f172a]">Owner &amp; Publisher</span>
      </nav>

      {/* Variant 1: Centered Clean Single-Column Editorial Dossier */}
      <header className="rounded-3xl border border-[#dce4ec] bg-white p-8 shadow-xs sm:p-10">
        <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
          <span className="rounded-full bg-[#ecfdf5] px-3 py-1 text-[#0d9488]">
            Official Publisher Profile
          </span>
          <span className="rounded-full bg-[#ebf0f5] px-3 py-1 text-[#0c4a6e]">
            LaundryCostGuide.com
          </span>
          <span className="text-[#475569]">{LEGAL_OWNER.location}</span>
        </div>

        <h1 className="font-display mt-5 text-3xl font-bold tracking-tight text-[#0f172a] sm:text-4xl">
          Carlos Eden Lingan Borja — Founder &amp; Publisher of LaundryCostGuide.com
        </h1>

        <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
          Clear ownership disclosure for US renters, apartment households, and partners who rely on
          LaundryCostGuide.com to compare neighborhood laundromat expenses against owning a portable
          washing machine, spin dryer, or foldable drying rack.
        </p>
      </header>

      <div className="mt-8 space-y-8">
        {/* Section 1: Identity & Policy Transparency */}
        <section className="rounded-2xl border border-[#dce4ec] bg-white p-7 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-[#0f172a]">
            Legal Ownership &amp; Editorial Governance Behind LaundryCostGuide.com
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#334155] sm:text-base">
            <p>
              <strong className="text-[#0f172a]">LaundryCostGuide.com</strong> is founded, legally
              owned, and editorially directed by{" "}
              <strong className="text-[#0f172a]">
                CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan
              </strong>
              . He holds direct responsibility for the cost-per-load assumptions, faucet hookup
              guides, appliance review standards, and monetization disclosures published across this
              website.
            </p>
            <p>
              Providing verifiable publisher identification reflects a concrete commitment to{" "}
              <strong className="text-[#0f172a]">Google E-E-A-T</strong> principles,{" "}
              <strong className="text-[#0f172a]">Google AdSense</strong> content policies, and the{" "}
              <strong className="text-[#0f172a]">Amazon Associates Operating Agreement</strong>.
              When renters evaluate a 1.6 cu ft portable washer, a quick-connect sink adapter, or a
              12-month payback estimate, they deserve clear attribution and direct accountability.
            </p>
          </div>
        </section>

        {/* Section 2: Niche Purpose */}
        <section className="rounded-2xl border border-[#dce4ec] bg-white p-7 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-[#0f172a]">
            Why LaundryCostGuide.com Compares US Laundromat Bills Against Portable Washers
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#334155] sm:text-base">
            <p>
              Renters living in US apartments without in-unit hookups often spend hundreds of dollars
              a year feeding quarters or app balances into shared basement machines and corner
              laundromats, while losing hours every weekend hauling heavy laundry baskets. Yet
              buying a portable washer blindly can create costly mistakes—wrong faucet aerator
              threads, undersized drain hoses, excessive spin vibration, or damp indoor drying
              setups.
            </p>
            <p>
              LaundryCostGuide.com was built to give apartment residents honest math and practical
              buying clarity. Our free payback calculator weighs local wash-and-dry prices, load
              frequency, detergent costs, and utility rates against portable washing machines,
              twin-tub units, high-RPM spin dryers, and foldable drying racks—helping households
              save money, avoid compatibility headaches, and choose gear that genuinely fits small
              living spaces.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/calculator/"
              className="inline-flex items-center rounded-xl bg-[#0c4a6e] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#082f49]"
            >
              Open Laundromat vs. Home Calculator
            </Link>
            <Link
              href="/gear/"
              className="inline-flex items-center rounded-xl border border-[#dce4ec] bg-[#f6f8fa] px-4 py-2.5 text-xs font-semibold text-[#0f172a] transition hover:border-[#0c4a6e] hover:text-[#0c4a6e]"
            >
              Browse Appliance &amp; Rack Reviews
            </Link>
          </div>
        </section>

        {/* Section 3: Business Trajectory */}
        <section className="rounded-2xl border border-[#dce4ec] bg-white p-7 sm:p-8">
          <span className="inline-block rounded-full bg-[#ecfdf5] px-3 py-1 text-xs font-semibold text-[#0d9488]">
            Verified Business Background · LaundryCostGuide.com
          </span>
          <h2 className="font-display mt-3 text-2xl font-bold text-[#0f172a]">
            Commercial Brand Trajectory Backing LaundryCostGuide.com
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
            Charlie Lingan is a digital entrepreneur and builder of established brands. His
            multi-sector experience across digital publishing, consumer brand building, and
            cleaning-focused commercial operations underpins the disciplined methodology behind
            LaundryCostGuide.com.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {trajectoryItems.map((item) => (
              <div
                key={item.brand}
                className="rounded-xl border border-[#dce4ec] bg-[#f6f8fa] p-5"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0d9488]">
                  Brand Credential
                </span>
                <h3 className="font-display mt-1.5 text-lg font-bold text-[#0f172a]">
                  {item.brand}
                </h3>
                <div className="mt-1 text-xs font-semibold text-[#0c4a6e]">{item.focus}</div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#475569]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: Single External Dofollow Link */}
        <section className="rounded-2xl border border-[#dce4ec] bg-[#ebf0f5]/80 p-7 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-[#0f172a]">
            Further Publisher Information Outside LaundryCostGuide.com
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#334155] sm:text-base">
            Readers, journalists, and commercial partners looking to explore Charlie Lingan&apos;s
            broader portfolio of specialized consumer guides, digital tools, and entrepreneurial
            notes beyond LaundryCostGuide.com can visit the{" "}
            <a
              href="https://charlielingan.com"
              className="font-semibold text-[#0c4a6e] underline decoration-[#0d9488] decoration-2 underline-offset-4 hover:text-[#082f49]"
            >
              official website of Charlie Lingan
            </a>{" "}
            for centralized biographical and project information.
          </p>
        </section>

        {/* Section 5: Direct Contact */}
        <section className="rounded-2xl border border-[#0c4a6e] bg-[#082f49] p-7 text-[#e2e8f0] sm:p-8">
          <h2 className="font-display text-2xl font-bold text-white">
            Direct Reader &amp; Editorial Contact for LaundryCostGuide.com
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#cbd5e1] sm:text-base">
            Have a question about portable washer faucet compatibility, want to suggest a regional
            laundromat price update, flag an editorial correction, or discuss a commercial inquiry
            for LaundryCostGuide.com? Contact the publisher directly by email:
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#0c4a6e] bg-[#0c4a6e]/40 p-5">
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#5eead4]">
                Official Publisher Email
              </span>
              <a
                href="mailto:info@charlielingan.com"
                className="mt-1 inline-block text-lg font-bold text-white underline decoration-[#5eead4] underline-offset-4 hover:text-[#5eead4]"
              >
                info@charlielingan.com
              </a>
            </div>
            <div className="text-xs text-[#cbd5e1]">
              <div>
                <strong className="text-white">CARLOS EDEN LINGAN BORJA</strong>
              </div>
              <div>{LEGAL_OWNER.location}</div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-[#0c4a6e] pt-4 text-xs text-[#cbd5e1]">
            <Link href="/legal-notice/" className="hover:text-white">
              Legal Notice
            </Link>
            <Link href="/affiliate-disclosure/" className="hover:text-white">
              Amazon Affiliate Disclosure
            </Link>
            <Link href="/privacy-policy/" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service/" className="hover:text-white">
              Terms of Service
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
