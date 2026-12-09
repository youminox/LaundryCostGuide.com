import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/terms-of-service/` },
};

export default function TermsOfServicePage() {
  return (
    <div className="prose prose-slate mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1>Terms of Service</h1>
      <p>
        By accessing <strong>{SITE_DOMAIN}</strong>, operated by <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.location}), you agree to these Terms of Service.
      </p>
      <h2>1. Informational &amp; Estimator Purpose</h2>
      <p>
        Our laundromat vs. portable washer calculator, utility estimates, and installation guides are provided for general educational purposes for US apartment residents. Always verify your apartment lease terms, building plumbing rules, and electrical circuit ratings before installing any appliance.
      </p>
      <h2>2. Product Availability &amp; Pricing</h2>
      <p>
        Appliance prices, specifications, and availability on Amazon.com or Amazon.es change frequently. Final prices and shipping terms are confirmed directly on Amazon at checkout.
      </p>
      <h2>3. Intellectual Property</h2>
      <p>
        All original calculators, guides, comparison tables, and editorial reviews on {SITE_DOMAIN} belong to {LEGAL_OWNER.name}. Contact{" "}
        <a href={`mailto:${LEGAL_OWNER.email}`}>{LEGAL_OWNER.email}</a> for permissions.
      </p>
    </div>
  );
}
