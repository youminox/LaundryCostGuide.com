import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_DOMAIN}, operated by ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="prose prose-slate mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1>Privacy Policy</h1>
      <p>
        This Privacy Policy explains how <strong>{SITE_DOMAIN}</strong> ({SITE_URL}), owned and operated by <strong>{LEGAL_OWNER.name}</strong>, domiciled in {LEGAL_OWNER.location} ({LEGAL_OWNER.email}), collects, uses, and protects information when you visit our website.
      </p>
      <h2>1. Information We Collect</h2>
      <p>
        We do not require account registration to use our laundromat vs. portable washer calculator or read our guides. When you use the optional online chat advisor, your questions and a pseudonymous browser visitor identifier are stored in our database so we can respond and improve our answers.
      </p>
      <h2>2. Cookies, Analytics &amp; Advertising</h2>
      <p>
        {SITE_DOMAIN} uses Google AdSense (publisher ID <code>ca-pub-1070738569472471</code>) to serve advertisements. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites. You may opt out of personalized advertising by visiting Google Ads Settings.
      </p>
      <h2>3. Amazon Associates Program</h2>
      <p>
        When you click product links to Amazon.com or Amazon.es, Amazon may set cookies to track qualifying referrals under our Amazon Associates IDs (<code>laundrycostguide-20</code> and <code>laundrycostguide-21</code>).
      </p>
      <h2>4. Your Rights &amp; Contact</h2>
      <p>
        You may request deletion of any chat session data or ask privacy questions by emailing{" "}
        <a href={`mailto:${LEGAL_OWNER.email}`}>{LEGAL_OWNER.email}</a>.
      </p>
    </div>
  );
}
