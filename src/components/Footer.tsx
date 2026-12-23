import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-[#dce4ec] bg-[#082f49] text-[#e2e8f0]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <p className="font-display text-xl font-bold text-white">{SITE_DOMAIN}</p>
            <p className="mt-3 text-sm leading-relaxed text-[#cbd5e1]">
              Real cost-per-load math, payback calculators, and apartment-tested reviews for US renters comparing laundromats against portable washers, spin dryers, and foldable drying racks.
            </p>
            <p className="mt-4 text-xs text-[#94a3b8]">
              As an Amazon Associate, we earn from qualifying purchases at no extra cost to you.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Tools &amp; Hubs</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#cbd5e1]">
              <li><Link href="/calculator/" className="hover:text-white">Laundromat vs. Home Calculator</Link></li>
              <li><Link href="/gear/" className="hover:text-white">All Appliance &amp; Rack Reviews</Link></li>
              <li><Link href="/guides/" className="hover:text-white">Hookup &amp; Cost Guides</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Laundry Categories</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#cbd5e1]">
              {CLUSTERS.map((c) => (
                <li key={c.id}>
                  <Link href={`/category/${c.id}/`} className="hover:text-white">
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Legal &amp; Policies</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#cbd5e1]">
              <li><Link href="/privacy-policy/" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/terms-of-service/" className="hover:text-white">Terms of Service</Link></li>
              <li><Link href="/affiliate-disclosure/" className="hover:text-white">Amazon Affiliate Disclosure</Link></li>
              <li><Link href="/legal-notice/" className="hover:text-white">Legal Notice</Link></li>
              <li><Link href="/contact/" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#0c4a6e] pt-6 text-xs text-[#94a3b8] sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p>
              This website is owned by{" "}
              <Link
                href="/carlos-eden-lingan-borja/"
                className="font-semibold text-white underline underline-offset-2 hover:text-[#5eead4]"
              >
                CARLOS EDEN LINGAN BORJA
              </Link>
              .
            </p>
            <p>© {new Date().getFullYear()} {SITE_DOMAIN}. All rights reserved.</p>
          </div>
          <p>
            Contact: <a href={`mailto:${LEGAL_OWNER.email}`} className="underline hover:text-white">{LEGAL_OWNER.email}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
