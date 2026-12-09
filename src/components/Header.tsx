"use client";

import Link from "next/link";
import { useState } from "react";
import { openChat } from "@/lib/chat-constants";
import { SITE_NAME } from "@/lib/site";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#dce4ec] bg-[#f6f8fa]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#0c4a6e] text-sm font-bold text-white">
            LC
          </span>
          <div>
            <span className="font-display text-lg font-bold tracking-tight text-[#0f172a]">
              {SITE_NAME}
            </span>
            <span className="hidden text-[11px] font-medium uppercase tracking-wider text-[#475569] sm:block">
              US Apartment Laundry Cost &amp; Gear
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-[#0f172a] md:flex">
          <Link href="/calculator/" className="transition-colors hover:text-[#0d9488]">
            Calculator
          </Link>
          <Link href="/gear/" className="transition-colors hover:text-[#0d9488]">
            Washer Reviews
          </Link>
          <Link href="/guides/" className="transition-colors hover:text-[#0d9488]">
            Hookup &amp; Cost Guides
          </Link>
          <Link href="/category/portable-washers/" className="transition-colors hover:text-[#0d9488]">
            Portable Washers
          </Link>
          <Link href="/category/folding-drying-racks/" className="transition-colors hover:text-[#0d9488]">
            Drying Racks
          </Link>
          <button
            type="button"
            onClick={() => openChat("Can you help me calculate if a portable washer is worth it for my apartment?")}
            className="cursor-pointer rounded-full bg-[#0c4a6e] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#082f49]"
          >
            Ask Laundry Advisor
          </button>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          className="rounded-lg border border-[#dce4ec] p-2 text-[#0f172a] md:hidden"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-[#dce4ec] bg-[#f6f8fa] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-sm font-medium">
            <Link href="/calculator/" onClick={() => setMenuOpen(false)}>
              Laundromat vs. Home Calculator
            </Link>
            <Link href="/gear/" onClick={() => setMenuOpen(false)}>
              Washer &amp; Dryer Reviews
            </Link>
            <Link href="/guides/" onClick={() => setMenuOpen(false)}>
              Hookup &amp; Cost Guides
            </Link>
            <Link href="/category/portable-washers/" onClick={() => setMenuOpen(false)}>
              Portable Washers
            </Link>
            <Link href="/category/twin-tub-washers/" onClick={() => setMenuOpen(false)}>
              Twin-Tub Washers
            </Link>
            <Link href="/category/spin-and-portable-dryers/" onClick={() => setMenuOpen(false)}>
              Spin &amp; Portable Dryers
            </Link>
            <Link href="/category/folding-drying-racks/" onClick={() => setMenuOpen(false)}>
              Foldable Drying Racks
            </Link>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openChat("Can you help me pick a portable washer for my apartment?");
              }}
              className="mt-1 rounded-full bg-[#0c4a6e] px-4 py-2 text-left text-xs font-semibold text-white"
            >
              Ask Laundry Advisor
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
