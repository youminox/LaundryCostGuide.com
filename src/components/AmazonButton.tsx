"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";

interface AmazonButtonProps {
  queryUS: string;
  queryES: string;
  asinUS?: string;
  asinES?: string;
  label?: string;
  className?: string;
}

export default function AmazonButton({
  queryUS,
  queryES,
  asinUS,
  asinES,
  label = "Check Price on Amazon",
  className = "",
}: AmazonButtonProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const href = buildAmazonUrl({ queryUS, queryES, asinUS, asinES }, region);

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#0d9488] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0f766e] ${className}`}
    >
      <span>{label}</span>
      <span aria-hidden="true" className="text-xs opacity-90">
        ({region === "ES" ? "amazon.es" : "amazon.com"}) ↗
      </span>
    </a>
  );
}
