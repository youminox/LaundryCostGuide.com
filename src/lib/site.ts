export const SITE_NAME = "LaundryCostGuide";
export const SITE_DOMAIN = "LaundryCostGuide.com";
export const SITE_URL = "https://laundrycostguide.com";
export const SITE_TAGLINE = "US Apartment Laundromat vs. Portable Washer Cost Calculator & Gear Guide";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  location: "Lima, Peru",
  email: "info@charlielingan.com",
};

export interface ClusterDef {
  id: string;
  name: string;
  shortName: string;
  description: string;
  transactionalTarget: number;
  informationalTarget: number;
}

export const CLUSTERS: ClusterDef[] = [
  {
    id: "portable-washers",
    name: "Full-Auto Portable Washing Machines",
    shortName: "Portable Washers",
    description:
      "Single-tub automatic apartment washers from 0.8 to 2.5 cu ft, faucet hookups, top-load vs front-load comparisons, and brand reviews.",
    transactionalTarget: 200,
    informationalTarget: 22,
  },
  {
    id: "twin-tub-washers",
    name: "Twin-Tub & Semi-Automatic Washers",
    shortName: "Twin-Tub Washers",
    description:
      "Dual-compartment wash and spin machines from 11 to 28+ lb capacity, gravity vs built-in pump drain models, and heavy-duty apartment picks.",
    transactionalTarget: 120,
    informationalTarget: 12,
  },
  {
    id: "spin-and-portable-dryers",
    name: "Spin Dryers & Portable Electric Dryers",
    shortName: "Spin & Portable Dryers",
    description:
      "High-RPM centrifugal spin dryers, 110V ventless and vented compact dryers, wall-mount units, and collapsible heated drying cabinets.",
    transactionalTarget: 120,
    informationalTarget: 14,
  },
  {
    id: "folding-drying-racks",
    name: "Foldable Drying Racks & Air-Drying",
    shortName: "Drying Racks",
    description:
      "Gullwing, vertical tower, wall-mounted accordion, over-door, and heavy-duty stainless steel drying racks for zero-energy apartment drying.",
    transactionalTarget: 120,
    informationalTarget: 14,
  },
  {
    id: "hookup-adapters-accessories",
    name: "Faucet Adapters, Hoses & Hookups",
    shortName: "Adapters & Hoses",
    description:
      "Quick-connect sink adapters, pull-out faucet solutions, long fill and drain hoses, wheeled washer dollies, anti-vibration pads, and leak pans.",
    transactionalTarget: 100,
    informationalTarget: 18,
  },
  {
    id: "apartment-detergents-storage",
    name: "Apartment Detergents & Organization",
    shortName: "Detergents & Storage",
    description:
      "Low-suds HE liquid detergents, concentrated laundry sheets, cold-water formulas, slim rolling hampers, and washer drum cleaning tablets.",
    transactionalTarget: 70,
    informationalTarget: 10,
  },
  {
    id: "mini-manual-washers",
    name: "Mini, Ultrasonic & Manual Washers",
    shortName: "Mini & Manual",
    description:
      "Foldable mini washers for delicates and baby clothes, hand-crank and foot-pedal off-grid units, and compact ultrasonic turbines.",
    transactionalTarget: 70,
    informationalTarget: 10,
  },
];

export function getClusterById(id: string): ClusterDef | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
