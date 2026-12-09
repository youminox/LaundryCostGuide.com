import type { Metadata } from "next";
import LaundryCostCalculator from "@/components/LaundryCostCalculator";
import AmazonProductCard from "@/components/AmazonProductCard";
import { CLUSTER_DEFAULT_PRODUCTS } from "@/lib/amazon";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Laundromat vs. Portable Washer Cost & Payback Calculator",
  description:
    "Calculate your monthly US laundromat spending vs. running a portable washer at home, including electricity, water, drying method, and payback months.",
  alternates: { canonical: `${SITE_URL}/calculator/` },
};

export default function CalculatorPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-[#0f172a] sm:text-4xl">
        Apartment Laundry Cost &amp; Payback Calculator
      </h1>
      <p className="mt-3 text-base text-[#475569]">
        Enter your weekly laundry loads, local US laundromat wash/dry prices, and apartment utility rates to see your monthly savings and exact payback period.
      </p>

      <div className="mt-8">
        <LaundryCostCalculator />
      </div>

      <AmazonProductCard product={CLUSTER_DEFAULT_PRODUCTS["portable-washers"]} />
    </div>
  );
}
