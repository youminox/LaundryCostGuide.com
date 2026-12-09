import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact the editorial team at ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/contact/` },
};

export default function ContactPage() {
  return (
    <div className="prose prose-slate mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1>Contact {SITE_DOMAIN}</h1>
      <p>
        Have a question about portable washer faucet adapters, apartment lease compliance, or our laundromat payback calculator? Reach out directly:
      </p>
      <ul>
        <li><strong>Publisher / Owner:</strong> {LEGAL_OWNER.name}</li>
        <li><strong>Location:</strong> {LEGAL_OWNER.location}</li>
        <li><strong>Email:</strong> <a href={`mailto:${LEGAL_OWNER.email}`}>{LEGAL_OWNER.email}</a></li>
      </ul>
      <p>
        For instant help sizing a portable washer or calculating your monthly laundry savings, you can also click the <strong>Laundry Cost Advisor</strong> chat button in the bottom-right corner of any page.
      </p>
    </div>
  );
}
