import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Amazon Affiliate Disclosure",
  description: `Amazon Associates Affiliate Disclosure for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure/` },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="prose prose-slate mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1>Amazon Affiliate Disclosure</h1>
      <p>
        <strong>{SITE_DOMAIN}</strong>, owned and operated by <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.location}, <a href={`mailto:${LEGAL_OWNER.email}`}>{LEGAL_OWNER.email}</a>), is a participant in the Amazon Services LLC Associates Program and the Amazon EU Associates Programme.
      </p>
      <p>
        <strong>As an Amazon Associate, we earn from qualifying purchases.</strong>
      </p>
      <p>
        When you click our Amazon product recommendations and complete a purchase on Amazon.com (tracking ID <code>laundrycostguide-20</code>) or Amazon.es (tracking ID <code>laundrycostguide-21</code>), we may receive a small commission at zero additional cost to you. This helps keep our cost-per-load calculator and apartment laundry guides free.
      </p>
    </div>
  );
}
