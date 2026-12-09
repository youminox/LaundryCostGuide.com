"use client";

import AmazonButton from "@/components/AmazonButton";
import { type AmazonProductRecommendation } from "@/lib/amazon";

export default function AmazonProductCard({
  product,
  compact = false,
}: {
  product: AmazonProductRecommendation;
  compact?: boolean;
}) {
  return (
    <aside
      aria-label={`Recommended product: ${product.title}`}
      className="my-8 rounded-2xl border border-[#dce4ec] bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-full bg-[#ecfdf5] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#0d9488]">
          {product.badge}
        </span>
        <span className="text-xs font-medium text-[#475569]">
          Amazon Associate Pick
        </span>
      </div>

      <h3 className="mt-3 font-display text-xl font-bold text-[#0f172a]">
        {product.title}
      </h3>
      <p className="mt-1 text-sm text-[#475569]">{product.subtitle}</p>

      {!compact && product.features.length > 0 && (
        <ul className="mt-4 space-y-1.5 text-sm text-[#0f172a]">
          {product.features.map((feat, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-1 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#0d9488]" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#ebf0f5] pt-4">
        <span className="text-xs text-[#475569]">
          Auto-routed to Amazon US or Amazon Spain based on your region
        </span>
        <AmazonButton
          queryUS={product.queryUS}
          queryES={product.queryES}
          asinUS={product.asinUS}
          asinES={product.asinES}
          label={product.ctaLabel}
        />
      </div>
    </aside>
  );
}
