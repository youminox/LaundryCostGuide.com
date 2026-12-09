export const AMAZON_TAG_US = "laundrycostguide-20";
export const AMAZON_TAG_ES = "laundrycostguide-21";

export type AmazonStoreRegion = "ES" | "US";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  categoryType:
    | "portable-washer"
    | "twin-tub"
    | "spin-dryer"
    | "drying-rack"
    | "adapter"
    | "detergent"
    | "mini-washer";
  asinUS?: string;
  asinES?: string;
  queryUS: string;
  queryES: string;
  ctaLabel: string;
}

/**
 * Generates an official Amazon Affiliate link with automatic geolocation store support:
 * - USA & Americas (default SSR): amazon.com with tag=laundrycostguide-20
 * - Spain (ES): amazon.es with tag=laundrycostguide-21
 */
export function buildAmazonUrl(
  product: Pick<AmazonProductRecommendation, "asinUS" | "asinES" | "queryUS" | "queryES">,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    const q = encodeURIComponent(product.queryES);
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }

  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  const q = encodeURIComponent(product.queryUS);
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

/**
 * Detects whether the user is browsing from Spain/Europe or the Americas (US default).
 */
export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "US";
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();

    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Africa/Ceuta" ||
      lang === "es-es" ||
      lang.startsWith("ca-") ||
      lang.startsWith("eu-") ||
      lang.startsWith("gl-")
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export const CLUSTER_DEFAULT_PRODUCTS: Record<string, AmazonProductRecommendation> = {
  "portable-washers": {
    id: "portable-full-auto",
    badge: "Best Apartment Seller",
    title: "1.6–2.0 cu ft Full-Auto Portable Washing Machine (110V)",
    subtitle: "Stainless steel inner tub with sink quick-connect adapter & drain pump",
    features: [
      "Standard 110V/120V US apartment outlet compatible",
      "Built-in drain pump reaches kitchen or bathroom sinks",
      "Includes quick-connect faucet adapter and inlet hose",
    ],
    categoryType: "portable-washer",
    queryUS: "portable washing machine 1.6 cu ft full automatic apartment",
    queryES: "lavadora portatil automatica apartamento",
    ctaLabel: "Check Price on Amazon",
  },
  "twin-tub-washers": {
    id: "twin-tub-pump",
    badge: "Fastest Payback",
    title: "18–26 lb Twin-Tub Portable Washer & Spin Dryer",
    subtitle: "Separate wash and high-RPM spin tubs for faster indoor drying",
    features: [
      "Washes and spins simultaneously in 15-minute cycles",
      "Built-in drain pump or gravity hose options",
      "Lightweight footprint stores easily in a hall closet",
    ],
    categoryType: "twin-tub",
    queryUS: "twin tub portable washing machine with drain pump",
    queryES: "lavadora centrifugadora doble cubeta portatil",
    ctaLabel: "Check Price on Amazon",
  },
  "spin-and-portable-dryers": {
    id: "spin-dryer-3200",
    badge: "Energy Saver",
    title: "3200 RPM Portable Spin Dryer or 110V Compact Dryer",
    subtitle: "Extracts up to 90% of water in 3 minutes before air-drying",
    features: [
      "Uses a fraction of the electricity of a heated dryer",
      "Cuts folding rack dry time from 24 hours to 2–4 hours",
      "110V plug-and-play with zero exterior venting needed",
    ],
    categoryType: "spin-dryer",
    queryUS: "portable spin dryer 3200 rpm stainless steel apartment",
    queryES: "centrifugadora ropa portatil alta velocidad",
    ctaLabel: "Check Price on Amazon",
  },
  "folding-drying-racks": {
    id: "gullwing-rack",
    badge: "Zero Energy Drying",
    title: "Heavy-Duty Stainless Steel Foldable Gullwing Drying Rack",
    subtitle: "Collapses flat to 3 inches for closet or under-bed storage",
    features: [
      "Holds 2 full portable washer loads without sagging",
      "Rust-resistant stainless steel rods for damp bathrooms",
      "Zero monthly electricity cost—maximizes laundromat savings",
    ],
    categoryType: "drying-rack",
    queryUS: "heavy duty stainless steel foldable laundry drying rack gullwing",
    queryES: "tendedero plegable acero inoxidable resistente",
    ctaLabel: "Check Price on Amazon",
  },
  "hookup-adapters-accessories": {
    id: "faucet-adapter-kit",
    badge: "Lease-Safe Hookup",
    title: "Universal Brass Sink Faucet Snap-On Adapter & Drain Pan",
    subtitle: "No-plumbing hookup kit with anti-vibration pads and leak tray",
    features: [
      "Fits standard 55/64-27 and 15/16-27 male/female US aerators",
      "Snap-on quick coupler attaches in 5 seconds without tools",
      "Silicone drain pan & pads protect apartment hardwood floors",
    ],
    categoryType: "adapter",
    queryUS: "portable washing machine faucet adapter quick connect brass kit",
    queryES: "adaptador grifo lavadora portatil conexion rapida",
    ctaLabel: "Check Price on Amazon",
  },
  "apartment-detergents-storage": {
    id: "he-detergent-sheets",
    badge: "Low-Suds HE",
    title: "Concentrated Low-Suds HE Laundry Detergent Sheets",
    subtitle: "Pre-measured for compact tubs—no heavy jugs or oversudsing",
    features: [
      "Half-sheet dosing prevents residue in small 1.0–1.8 cu ft tubs",
      "Zero plastic jugs to haul up apartment stairs",
      "Cold-water active to save electricity on every load",
    ],
    categoryType: "detergent",
    queryUS: "laundry detergent sheets HE low suds cold water",
    queryES: "tiras detergente lavadora baja espuma",
    ctaLabel: "Check Price on Amazon",
  },
  "mini-manual-washers": {
    id: "mini-collapsible-washer",
    badge: "Ultra-Compact",
    title: "Foldable Mini Washer or Hand-Crank Off-Grid Washer",
    subtitle: "Ideal for studio apartments, delicates, gym gear, and baby clothes",
    features: [
      "Folds down to under 5 inches tall for under-sink storage",
      "Uses under 2 gallons of water per quick 10-minute cycle",
      "No faucet pressure required for manual fill models",
    ],
    categoryType: "mini-washer",
    queryUS: "foldable mini portable washing machine apartment delicates",
    queryES: "mini lavadora plegable portatil ropa delicada",
    ctaLabel: "Check Price on Amazon",
  },
};
