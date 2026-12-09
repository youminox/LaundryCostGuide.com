import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Legal Notice",
  description: `Legal Notice and publisher ownership details for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/legal-notice/` },
};

export default function LegalNoticePage() {
  return (
    <div className="prose prose-slate mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1>Legal Notice</h1>
      <p>
        In accordance with applicable digital transparency standards, the following identifies the owner and publisher of <strong>{SITE_DOMAIN}</strong> ({SITE_URL}):
      </p>
      <ul>
        <li><strong>Website Owner:</strong> {LEGAL_OWNER.name}</li>
        <li><strong>Domicile:</strong> {LEGAL_OWNER.location}</li>
        <li><strong>Email:</strong> <a href={`mailto:${LEGAL_OWNER.email}`}>{LEGAL_OWNER.email}</a></li>
        <li><strong>Domain:</strong> {SITE_DOMAIN}</li>
      </ul>
      <p>
        All content on {SITE_DOMAIN} is published in English for informational and consumer comparison purposes.
      </p>
    </div>
  );
}
