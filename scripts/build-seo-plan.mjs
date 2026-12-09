#!/usr/bin/env node
/**
 * Generates data/seo-plan.json with EXACTLY 800 transactional + 100 informational entries (900 total)
 * across 7 non-overlapping apartment laundry clusters.
 * Output is compact (1 JSON object per line) to save tokens and disk space.
 */
import fs from "node:fs";
import path from "node:path";

const OUT_PATH = path.join(process.cwd(), "data", "seo-plan.json");
fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const plan = [];
const seenSlugs = new Set();
const seenKeywords = new Set();
const seenTitles = new Set();

function addEntry({
  type,
  cluster,
  slug,
  primaryKeyword,
  searchIntentSummary,
  title,
  targetTransactionalSlug,
  amazonProductFocus,
  uniqueVisualBrief,
}) {
  const s = slugify(slug);
  const kw = primaryKeyword.toLowerCase().trim();
  const t = title.trim();
  if (seenSlugs.has(s)) throw new Error(`Duplicate slug: ${s}`);
  if (seenKeywords.has(kw)) throw new Error(`Duplicate primaryKeyword: ${kw}`);
  if (seenTitles.has(t.toLowerCase())) throw new Error(`Duplicate title: ${t}`);
  seenSlugs.add(s);
  seenKeywords.add(kw);
  seenTitles.add(t.toLowerCase());

  plan.push({
    id: plan.length + 1,
    type,
    cluster,
    slug: s,
    primaryKeyword: kw,
    searchIntentSummary,
    title: t,
    targetTransactionalSlug: slugify(targetTransactionalSlug),
    amazonProductFocus,
    targetWords: type === "transactional" ? "1200-1800" : "900-1300",
    minWords: type === "transactional" ? 1100 : 850,
    requiresImage: type === "transactional",
    uniqueVisualBrief: type === "transactional" ? uniqueVisualBrief : null,
    status: "pending",
  });
}

// Helper to build exact count of unique transactional topics per cluster
function buildTransactionalCluster({
  cluster,
  anchorSlug,
  brands,
  capacitiesOrSizes,
  contexts,
  budgets,
  vsPairs,
  targetCount,
  baseSubject,
}) {
  const added = [];
  const tryPush = (slug, kw, title, intent, focus, brief) => {
    if (added.length >= targetCount) return false;
    const s = slugify(slug);
    const k = kw.toLowerCase().trim();
    if (seenSlugs.has(s) || seenKeywords.has(k) || seenTitles.has(title.toLowerCase())) {
      return false;
    }
    addEntry({
      type: "transactional",
      cluster,
      slug: s,
      primaryKeyword: k,
      searchIntentSummary: intent,
      title,
      targetTransactionalSlug: anchorSlug,
      amazonProductFocus: focus,
      uniqueVisualBrief: brief,
    });
    added.push(s);
    return true;
  };

  // 1. Anchor pillar transactional page
  tryPush(
    anchorSlug,
    `best ${baseSubject} for apartments`,
    `Best ${titleCase(baseSubject)} for US Apartments (Cost & Payback Tested)`,
    `Commercial buyer guide comparing top ${baseSubject} models for US apartment renters`,
    `${baseSubject} top picks`,
    `compact US apartment setup featuring ${baseSubject}`
  );

  // 2. Brand + Capacity / Size reviews
  for (const brand of brands) {
    for (const cap of capacitiesOrSizes) {
      tryPush(
        `${brand}-${cap}-${baseSubject}-review`,
        `${brand} ${cap} ${baseSubject} review`,
        `${titleCase(brand)} ${cap} ${titleCase(baseSubject)} Review: Worth the Space?`,
        `Single-model commercial review of ${brand} ${cap} ${baseSubject} for apartment laundry`,
        `${brand} ${cap} ${baseSubject}`,
        `${brand} ${cap} ${baseSubject} inside a realistic US apartment`
      );
    }
  }

  // 3. Head-to-head VS comparisons
  for (const [a, b] of vsPairs) {
    tryPush(
      `${a}-vs-${b}-${baseSubject}`,
      `${a} vs ${b} ${baseSubject}`,
      `${titleCase(a)} vs ${titleCase(b)} ${titleCase(baseSubject)}: Which Pays Back Faster?`,
      `Head-to-head commercial comparison between ${a} and ${b} ${baseSubject} models`,
      `${a} vs ${b} ${baseSubject}`,
      `side-by-side apartment comparison of ${a} and ${b} ${baseSubject}`
    );
  }

  // 4. Budget tiers x Capacities
  for (const budget of budgets) {
    for (const cap of capacitiesOrSizes) {
      tryPush(
        `best-${cap}-${baseSubject}-${budget}`,
        `best ${cap} ${baseSubject} ${budget}`,
        `Best ${cap} ${titleCase(baseSubject)} ${titleCase(budget)} for Renters`,
        `Budget-filtered commercial buyer guide for ${cap} ${baseSubject} ${budget}`,
        `${cap} ${baseSubject} ${budget}`,
        `${cap} ${baseSubject} (${budget}) in a US rental kitchen or bathroom`
      );
    }
  }

  // 5. Apartment Context x Brand
  for (const ctx of contexts) {
    for (const brand of brands) {
      tryPush(
        `${brand}-${baseSubject}-for-${ctx}`,
        `${brand} ${baseSubject} for ${ctx}`,
        `${titleCase(brand)} ${titleCase(baseSubject)} for ${titleCase(ctx)}`,
        `Commercial fit and buying guide for ${brand} ${baseSubject} tailored to ${ctx}`,
        `${brand} ${baseSubject} for ${ctx}`,
        `${brand} ${baseSubject} arranged for ${ctx}`
      );
    }
  }

  // 6. Apartment Context x Capacity
  for (const ctx of contexts) {
    for (const cap of capacitiesOrSizes) {
      tryPush(
        `best-${cap}-${baseSubject}-for-${ctx}`,
        `best ${cap} ${baseSubject} for ${ctx}`,
        `Best ${cap} ${titleCase(baseSubject)} for ${titleCase(ctx)}`,
        `Commercial buyer guide selecting ${cap} ${baseSubject} specifically for ${ctx}`,
        `${cap} ${baseSubject} for ${ctx}`,
        `${cap} ${baseSubject} staged in ${ctx}`
      );
    }
  }

  // 7. Apartment Context x Budget
  for (const ctx of contexts) {
    for (const budget of budgets) {
      tryPush(
        `best-${baseSubject}-${budget}-for-${ctx}`,
        `best ${baseSubject} ${budget} for ${ctx}`,
        `Best ${titleCase(baseSubject)} ${titleCase(budget)} for ${titleCase(ctx)}`,
        `Budget and space-constrained commercial roundup for ${ctx} ${budget}`,
        `${baseSubject} ${budget} for ${ctx}`,
        `${baseSubject} (${budget}) inside ${ctx}`
      );
    }
  }

  if (added.length !== targetCount) {
    throw new Error(
      `Cluster ${cluster} generated ${added.length} transactional entries, expected ${targetCount}`
    );
  }
}

function titleCase(str) {
  return str
    .split(/[\s-]+/)
    .map((w) => {
      if (["cu", "ft", "lb", "rpm", "110v", "he", "vs", "under", "for"].includes(w.toLowerCase())) {
        if (w.toLowerCase() === "vs") return "vs.";
        if (w.toLowerCase() === "110v") return "110V";
        if (w.toLowerCase() === "he") return "HE";
        if (w.toLowerCase() === "rpm") return "RPM";
        return w.toLowerCase();
      }
      return w.charAt(0).toUpperCase() + w.slice(1);
    })
    .join(" ");
}

// =====================================================================
// 1. PORTABLE WASHERS (200 transactional)
// =====================================================================
buildTransactionalCluster({
  cluster: "portable-washers",
  anchorSlug: "best-portable-washing-machine-for-apartments",
  baseSubject: "portable washing machine",
  targetCount: 200,
  brands: [
    "black-decker",
    "comfee",
    "panda",
    "giantex",
    "magic-chef",
    "danby",
    "rca",
    "kuppet",
    "costway",
    "equator",
    "avanti",
    "insignia",
    "nictemaw",
    "aureli",
  ],
  capacitiesOrSizes: [
    "0.9 cu ft",
    "1.0 cu ft",
    "1.3 cu ft",
    "1.6 cu ft",
    "1.7 cu ft",
    "2.0 cu ft",
    "2.1 cu ft",
    "2.4 cu ft",
  ],
  budgets: [
    "under 200",
    "under 250",
    "under 300",
    "under 350",
    "under 450",
  ],
  contexts: [
    "studio apartments",
    "galley kitchens",
    "small bathrooms",
    "high-rise apartments",
    "college dorms",
    "two-person households",
    "family bedding loads",
    "quiet night washing",
    "hardwood floors",
    "pull-out sink faucets",
  ],
  vsPairs: [
    ["black-decker", "comfee"],
    ["black-decker", "panda"],
    ["comfee", "giantex"],
    ["panda", "magic-chef"],
    ["danby", "rca"],
    ["kuppet", "costway"],
    ["magic-chef", "insignia"],
    ["equator", "avanti"],
    ["black-decker", "danby"],
    ["comfee", "magic-chef"],
  ],
});

// =====================================================================
// 2. TWIN-TUB WASHERS (120 transactional)
// =====================================================================
buildTransactionalCluster({
  cluster: "twin-tub-washers",
  anchorSlug: "best-twin-tub-portable-washer-for-apartments",
  baseSubject: "twin tub washer",
  targetCount: 120,
  brands: [
    "giantex",
    "kuppet",
    "costway",
    "super-deal",
    "zenstyle",
    "thinkgizmos",
    "best-choice",
    "homcom",
    "auertech",
    "rova",
  ],
  capacitiesOrSizes: [
    "11 lb",
    "13 lb",
    "15 lb",
    "18 lb",
    "20 lb",
    "24 lb",
    "26 lb",
    "28 lb",
  ],
  budgets: ["under 120", "under 150", "under 180", "under 220"],
  contexts: [
    "bathtub drainage",
    "kitchen sink hookups",
    "heavy work clothes",
    "pet blankets",
    "king bedsheets",
    "tight hall closets",
    "gravity drain setups",
    "built-in pump draining",
  ],
  vsPairs: [
    ["giantex", "kuppet"],
    ["giantex", "costway"],
    ["kuppet", "super-deal"],
    ["zenstyle", "homcom"],
    ["thinkgizmos", "auertech"],
    ["costway", "best-choice"],
  ],
});

// =====================================================================
// 3. SPIN DRYERS & PORTABLE ELECTRIC DRYERS (120 transactional)
// =====================================================================
buildTransactionalCluster({
  cluster: "spin-and-portable-dryers",
  anchorSlug: "best-portable-spin-dryer-for-apartments",
  baseSubject: "portable dryer",
  targetCount: 120,
  brands: [
    "panda",
    "laundry-alternative",
    "costway",
    "magic-chef",
    "black-decker",
    "euhomy",
    "rovsun",
    "r-w-flame",
    "coolski",
    "homlab",
  ],
  capacitiesOrSizes: [
    "3200 rpm spin",
    "1600 rpm spin",
    "1.5 cu ft",
    "2.6 cu ft",
    "3.5 cu ft",
    "compact 110v",
    "wall-mount 110v",
    "heated cabinet",
  ],
  budgets: ["under 120", "under 180", "under 250", "under 350"],
  contexts: [
    "windowless bathrooms",
    "studio closets",
    "winter indoor drying",
    "heavy denim jeans",
    "delicate activewear",
    "15-amp apartment circuits",
    "under-counter placement",
    "stacking over washers",
  ],
  vsPairs: [
    ["panda", "laundry-alternative"],
    ["euhomy", "costway"],
    ["magic-chef", "black-decker"],
    ["rovsun", "r-w-flame"],
    ["panda", "euhomy"],
    ["coolski", "homlab"],
  ],
});

// =====================================================================
// 4. FOLDABLE DRYING RACKS (120 transactional)
// =====================================================================
buildTransactionalCluster({
  cluster: "folding-drying-racks",
  anchorSlug: "best-foldable-drying-rack-for-apartments",
  baseSubject: "foldable drying rack",
  targetCount: 120,
  brands: [
    "songmics",
    "brabantia",
    "amazon-basics",
    "honey-can-do",
    "polder",
    "leifheit",
    "whitmor",
    "madesmart",
    "simplehuman",
    "joseph-joseph",
  ],
  capacitiesOrSizes: [
    "gullwing",
    "3-tier vertical",
    "4-tier rolling",
    "accordion wall",
    "over-door",
    "over-bathtub",
    "retractable line",
    "heated electric",
  ],
  budgets: ["under 30", "under 50", "under 80", "under 120"],
  contexts: [
    "tiny studio corners",
    "king sheets and duvets",
    "heavy wet towels",
    "humid bathrooms",
    "balcony railings",
    "under-bed storage",
    "zero-energy air drying",
    "closet rod hanging",
  ],
  vsPairs: [
    ["songmics", "brabantia"],
    ["polder", "leifheit"],
    ["amazon-basics", "honey-can-do"],
    ["whitmor", "songmics"],
    ["brabantia", "leifheit"],
    ["polder", "honey-can-do"],
  ],
});

// =====================================================================
// 5. HOOKUP ADAPTERS, HOSES & ACCESSORIES (100 transactional)
// =====================================================================
buildTransactionalCluster({
  cluster: "hookup-adapters-accessories",
  anchorSlug: "best-portable-washer-faucet-adapter-kit",
  baseSubject: "washer hookup kit",
  targetCount: 100,
  brands: [
    "camco",
    "danco",
    "neoperl",
    "eastman",
    "kelaro",
    "smart-choice",
    "whirlpool-part",
    "snappy-trap",
    "oxo-laundry",
  ],
  capacitiesOrSizes: [
    "brass quick-connect",
    "10-ft inlet hose",
    "12-ft drain hose",
    "locking dolly stand",
    "anti-vibration pad",
    "silicone leak pan",
    "mesh lint trap",
  ],
  budgets: ["under 20", "under 35", "under 60", "under 90"],
  contexts: [
    "pull-out kitchen faucets",
    "bathroom vanity faucets",
    "showerhead diverters",
    "hardwood floor protection",
    "upstairs noise reduction",
    "deep farmhouse sinks",
    "bathtub drain edges",
  ],
  vsPairs: [
    ["camco", "eastman"],
    ["danco", "neoperl"],
    ["kelaro", "smart-choice"],
    ["camco", "danco"],
  ],
});

// =====================================================================
// 6. APARTMENT DETERGENTS & STORAGE (70 transactional)
// =====================================================================
buildTransactionalCluster({
  cluster: "apartment-detergents-storage",
  anchorSlug: "best-he-detergent-for-portable-washers",
  baseSubject: "apartment laundry supply",
  targetCount: 70,
  brands: [
    "earth-breeze",
    "tide-clean",
    "persil-pro",
    "arm-hammer",
    "sevnth-gen",
    "ecos-plant",
    "affresh-tab",
    "simple-houseware",
  ],
  capacitiesOrSizes: [
    "low-suds sheets",
    "concentrated liquid",
    "cold-water pods",
    "drum cleaner tabs",
    "slim rolling hamper",
    "delicate mesh bags",
  ],
  budgets: ["under 15", "under 25", "under 40"],
  contexts: [
    "compact 1.0 cu ft tubs",
    "sensitive skin",
    "odor prevention",
    "narrow closet gaps",
    "hard apartment water",
  ],
  vsPairs: [
    ["earth-breeze", "ecos-plant"],
    ["tide-clean", "persil-pro"],
    ["arm-hammer", "sevnth-gen"],
  ],
});

// =====================================================================
// 7. MINI, ULTRASONIC & MANUAL WASHERS (70 transactional)
// =====================================================================
buildTransactionalCluster({
  cluster: "mini-manual-washers",
  anchorSlug: "best-mini-foldable-washer-for-apartments",
  baseSubject: "mini portable washer",
  targetCount: 70,
  brands: [
    "wonder-wash",
    "lavario",
    "scrubba",
    "moyoo",
    "kupp-mini",
    "nictemaw-mini",
    "comfee-mini",
    "breeze-mini",
  ],
  capacitiesOrSizes: [
    "6l foldable",
    "8l foldable",
    "11l foldable",
    "hand-crank",
    "foot-pedal",
    "ultrasonic turbine",
  ],
  budgets: ["under 50", "under 80", "under 120"],
  contexts: [
    "baby clothes",
    "underwear and socks",
    "gym activewear",
    "micro studios",
    "no-hookup closets",
  ],
  vsPairs: [
    ["wonder-wash", "lavario"],
    ["scrubba", "wonder-wash"],
    ["moyoo", "kupp-mini"],
  ],
});

// =====================================================================
// INFORMATIONAL ARTICLES (EXACTLY 100, NO IMAGES)
// =====================================================================
const informationalTopics = [
  // portable-washers (22)
  ["portable-washers", "how-to-calculate-laundry-cost-per-load-at-home", "how to calculate laundry cost per load at home", "How to Calculate Your Exact Laundry Cost per Load at Home (US Guide)", "best-portable-washing-machine-for-apartments"],
  ["portable-washers", "laundromat-vs-portable-washer-monthly-cost", "laundromat vs portable washer monthly cost", "Laundromat vs. Portable Washer: Monthly Cost Breakdown for US Renters", "best-portable-washing-machine-for-apartments"],
  ["portable-washers", "how-many-months-to-pay-off-portable-washer", "how many months to pay off portable washer", "How Many Months Does It Take for a Portable Washer to Pay for Itself?", "best-portable-washing-machine-for-apartments"],
  ["portable-washers", "how-much-electricity-does-a-portable-washer-use", "how much electricity does a portable washer use", "How Much Electricity Does a Portable Washing Machine Use per Load?", "best-portable-washing-machine-for-apartments"],
  ["portable-washers", "how-many-gallons-of-water-does-a-portable-washer-use", "how many gallons of water does a portable washer use", "How Many Gallons of Water Does a Portable Washer Use per Cycle?", "best-portable-washing-machine-for-apartments"],
  ["portable-washers", "are-portable-washing-machines-allowed-in-apartments", "are portable washing machines allowed in apartments", "Are Portable Washing Machines Allowed in US Apartments? Lease Rules Explained", "best-portable-washing-machine-for-apartments"],
  ["portable-washers", "can-portable-washers-wash-queen-and-king-sheets", "can portable washers wash queen and king sheets", "Can a Portable Washing Machine Wash Queen or King Bedsheets?", "best-portable-washing-machine-for-apartments"],
  ["portable-washers", "what-capacity-portable-washer-for-one-or-two-people", "what capacity portable washer for one or two people", "What Portable Washer Capacity (cu ft) Do You Need for 1 or 2 People?", "best-portable-washing-machine-for-apartments"],
  ["portable-washers", "portable-washer-weight-limits-and-apartment-floors", "portable washer weight limits and apartment floors", "Portable Washer Weight Loaded vs. Empty: Is It Safe on Upper Floors?", "best-portable-washing-machine-for-apartments"],
  ["portable-washers", "how-loud-is-a-portable-washing-machine-decibels", "how loud is a portable washing machine decibels", "How Loud Is a Portable Washing Machine in Decibels? Apartment Noise Guide", "best-portable-washing-machine-for-apartments"],
  ["portable-washers", "110v-15-amp-circuit-rules-for-portable-washers", "110v 15 amp circuit rules for portable washers", "Can You Plug a Portable Washer into a Standard 110V Apartment Outlet?", "best-portable-washing-machine-for-apartments"],
  ["portable-washers", "gfci-outlet-safety-for-bathroom-portable-washers", "gfci outlet safety for bathroom portable washers", "GFCI Outlet Safety When Running a Portable Washer in Your Bathroom", "best-portable-washing-machine-for-apartments"],
  ["portable-washers", "how-to-store-a-portable-washer-in-a-small-closet", "how to store a portable washer in a small closet", "How to Store and Roll a Portable Washer in a Small Apartment Closet", "best-portable-washing-machine-for-apartments"],
  ["portable-washers", "portable-washer-water-pressure-requirements-psi", "portable washer water pressure requirements psi", "Portable Washer Water Pressure (PSI) Requirements for Older Buildings", "best-portable-washing-machine-for-apartments"],
  ["portable-washers", "cold-water-vs-warm-hookup-for-portable-washers", "cold water vs warm hookup for portable washers", "Cold Water vs. Warm Faucet Hookup: Impact on Cleaning and Energy Bills", "best-portable-washing-machine-for-apartments"],
  ["portable-washers", "how-to-winterize-or-drain-a-portable-washer-completely", "how to drain a portable washer completely", "How to Drain Remaining Water From a Portable Washer Between Loads", "best-portable-washing-machine-for-apartments"],
  ["portable-washers", "portable-washer-spin-cycle-balance-error-fix", "portable washer spin cycle balance error fix", "Why Portable Washers Stop Mid-Spin (UE Error) and How to Balance Loads", "best-portable-washing-machine-for-apartments"],
  ["portable-washers", "cost-of-laundromat-drop-off-service-vs-portable-washer", "cost of laundromat drop off service vs portable washer", "Wash-and-Fold Drop-Off vs. Buying a Portable Washer: 12-Month Math", "best-portable-washing-machine-for-apartments"],
  ["portable-washers", "how-to-check-apartment-lease-for-portable-washer-clauses", "how to check apartment lease for portable washer clauses", "How to Read Your Apartment Lease for Portable Appliance Restrictions", "best-portable-washing-machine-for-apartments"],
  ["portable-washers", "do-portable-washers-use-more-water-than-hand-washing", "do portable washers use more water than hand washing", "Portable Washer vs. Hand Washing in a Sink: Water and Time Comparison", "best-portable-washing-machine-for-apartments"],
  ["portable-washers", "portable-washer-lifespan-and-cost-per-year", "portable washer lifespan and cost per year", "How Long Do Portable Washing Machines Last? Cost-per-Year Breakdown", "best-portable-washing-machine-for-apartments"],
  ["portable-washers", "renting-an-apartment-with-paid-water-laundry-savings", "renting an apartment with paid water laundry savings", "Why Landlord-Paid Water Cuts Your Home Laundry Cost to Under $0.05/Load", "best-portable-washing-machine-for-apartments"],

  // twin-tub-washers (12)
  ["twin-tub-washers", "twin-tub-vs-full-auto-portable-washer-cost", "twin tub vs full auto portable washer cost", "Twin-Tub vs. Full-Auto Portable Washer: Cost, Water & Time Compared", "best-twin-tub-portable-washer-for-apartments"],
  ["twin-tub-washers", "how-to-use-a-twin-tub-portable-washer-step-by-step", "how to use a twin tub portable washer step by step", "How to Use a Twin-Tub Portable Washing Machine Step by Step", "best-twin-tub-portable-washer-for-apartments"],
  ["twin-tub-washers", "gravity-drain-vs-drain-pump-twin-tub-washer", "gravity drain vs drain pump twin tub washer", "Gravity Drain vs. Built-In Drain Pump on Twin-Tub Washers: Which Works?", "best-twin-tub-portable-washer-for-apartments"],
  ["twin-tub-washers", "how-much-water-does-a-twin-tub-washer-need-manual-fill", "how much water does a twin tub washer need", "How Much Water Does a Twin-Tub Washer Use per Wash and Rinse?", "best-twin-tub-portable-washer-for-apartments"],
  ["twin-tub-washers", "can-you-reuse-wash-water-in-a-twin-tub-washer", "can you reuse wash water in a twin tub washer", "How to Reuse Wash Water Across Multiple Loads in a Twin-Tub Washer", "best-twin-tub-portable-washer-for-apartments"],
  ["twin-tub-washers", "how-to-load-a-twin-tub-spin-basket-without-shaking", "how to load a twin tub spin basket without shaking", "How to Pack a Twin-Tub Spin Basket Without Violent Shaking", "best-twin-tub-portable-washer-for-apartments"],
  ["twin-tub-washers", "twin-tub-washer-drain-hose-too-short-fix", "twin tub washer drain hose extension", "How to Safely Extend a Twin-Tub Washer Drain Hose to a Bathtub or Sink", "best-twin-tub-portable-washer-for-apartments"],
  ["twin-tub-washers", "how-to-rinse-clothes-faster-in-a-twin-tub-washer", "how to rinse clothes faster in a twin tub washer", "Spin-Rinse vs. Tub-Rinse: Cutting Twin-Tub Laundry Time in Half", "best-twin-tub-portable-washer-for-apartments"],
  ["twin-tub-washers", "twin-tub-washer-electricity-cost-per-month", "twin tub washer electricity cost per month", "Monthly Electricity Cost of Running a Twin-Tub Washer in a US Apartment", "best-twin-tub-portable-washer-for-apartments"],
  ["twin-tub-washers", "can-a-twin-tub-washer-handle-jeans-and-hoodies", "can a twin tub washer handle jeans and hoodies", "Washing Heavy Jeans and Hoodies in a Twin-Tub Portable Washer", "best-twin-tub-portable-washer-for-apartments"],
  ["twin-tub-washers", "how-to-clean-twin-tub-lint-filter-and-spinner", "how to clean twin tub lint filter", "How to Clean the Lint Filter and Spin Drum on a Twin-Tub Washer", "best-twin-tub-portable-washer-for-apartments"],
  ["twin-tub-washers", "twin-tub-washer-payback-period-vs-laundromat", "twin tub washer payback period vs laundromat", "Why a $130 Twin-Tub Washer Often Pays for Itself in Under 6 Weeks", "best-twin-tub-portable-washer-for-apartments"],

  // spin-and-portable-dryers (14)
  ["spin-and-portable-dryers", "how-a-3200-rpm-spin-dryer-saves-drying-cost", "how a 3200 rpm spin dryer saves drying cost", "How a 3200 RPM Spin Dryer Slashes Drying Time and Electricity Costs", "best-portable-spin-dryer-for-apartments"],
  ["spin-and-portable-dryers", "spin-dryer-vs-portable-electric-dryer-kwh-cost", "spin dryer vs portable electric dryer kwh cost", "Spin Dryer vs. 110V Electric Dryer: kWh Cost and Moisture Removal", "best-portable-spin-dryer-for-apartments"],
  ["spin-and-portable-dryers", "vented-vs-ventless-portable-dryer-for-apartments", "vented vs ventless portable dryer for apartments", "Vented vs. Ventless Portable Dryers: What Actually Works in Apartments?", "best-portable-spin-dryer-for-apartments"],
  ["spin-and-portable-dryers", "how-to-vent-a-portable-dryer-indoors-safely", "how to vent a portable dryer indoors safely", "Indoor Dryer Vent Kits vs. Window Kits: Humidity & Lint Safety Guide", "best-portable-spin-dryer-for-apartments"],
  ["spin-and-portable-dryers", "how-much-does-a-110v-portable-dryer-cost-per-load", "how much does a 110v portable dryer cost per load", "How Much Does a 110V Portable Electric Dryer Cost per Load in the US?", "best-portable-spin-dryer-for-apartments"],
  ["spin-and-portable-dryers", "can-you-run-a-portable-washer-and-dryer-on-same-outlet", "can you run a portable washer and dryer on same outlet", "Can You Run a Portable Washer and Dryer on the Same 15A Apartment Circuit?", "best-portable-spin-dryer-for-apartments"],
  ["spin-and-portable-dryers", "how-long-does-a-portable-110v-dryer-take-per-load", "how long does a portable 110v dryer take", "Why 110V Portable Dryers Take Longer Than 240V Units (And How to Speed Up)", "best-portable-spin-dryer-for-apartments"],
  ["spin-and-portable-dryers", "can-you-put-shoes-or-delicates-in-a-spin-dryer", "can you put delicates in a spin dryer", "What Fabrics Should (and Shouldn't) Go Into a 3200 RPM Spin Dryer?", "best-portable-spin-dryer-for-apartments"],
  ["spin-and-portable-dryers", "how-to-prevent-spin-dryer-walking-on-tile-floors", "how to prevent spin dryer walking on tile", "How to Stop a Spin Dryer From Walking or Vibrating on Apartment Floors", "best-portable-spin-dryer-for-apartments"],
  ["spin-and-portable-dryers", "are-heated-drying-cabinets-cheaper-than-tumble-dryers", "are heated drying cabinets cheaper than tumble dryers", "Heated Folding Drying Cabinets vs. Compact Tumble Dryers: Energy Math", "best-portable-spin-dryer-for-apartments"],
  ["spin-and-portable-dryers", "how-to-clean-portable-dryer-exhaust-and-lint-filters", "how to clean portable dryer lint filters", "Portable Dryer Lint Trap Maintenance to Prevent Overheating and High Bills", "best-portable-spin-dryer-for-apartments"],
  ["spin-and-portable-dryers", "stacking-a-portable-dryer-over-a-compact-washer", "stacking a portable dryer over a compact washer", "How to Safely Stack or Rack-Mount a Portable Dryer in a Closet", "best-portable-spin-dryer-for-apartments"],
  ["spin-and-portable-dryers", "laundromat-dryer-cost-per-quarter-vs-home-spin-dry", "laundromat dryer cost vs home spin dry", "Laundromat Dryer Quarters vs. Home Spin-and-Rack Drying: Annual Savings", "best-portable-spin-dryer-for-apartments"],
  ["spin-and-portable-dryers", "do-spin-dryers-wrinkle-clothes", "do spin dryers wrinkle clothes", "Do High-RPM Spin Dryers Wrinkle Shirts and How to Shake Out Creases?", "best-portable-spin-dryer-for-apartments"],

  // folding-drying-racks (14)
  ["folding-drying-racks", "how-much-money-air-drying-laundry-saves-per-year", "how much money air drying laundry saves per year", "How Much Money Does Air-Drying Laundry on a Folding Rack Save per Year?", "best-foldable-drying-rack-for-apartments"],
  ["folding-drying-racks", "how-to-dry-clothes-indoors-without-mold-or-humidity", "how to dry clothes indoors without mold or humidity", "How to Dry Laundry Indoors in an Apartment Without Raising Humidity or Mold", "best-foldable-drying-rack-for-apartments"],
  ["folding-drying-racks", "how-long-do-clothes-take-to-air-dry-indoors", "how long do clothes take to air dry indoors", "Indoor Air-Drying Times by Fabric (With and Without a Spin Dryer)", "best-foldable-drying-rack-for-apartments"],
  ["folding-drying-racks", "where-to-place-a-drying-rack-in-a-studio-apartment", "where to place a drying rack in a studio apartment", "7 Space-Saving Spots to Place a Folding Drying Rack in a Studio Apartment", "best-foldable-drying-rack-for-apartments"],
  ["folding-drying-racks", "how-to-keep-air-dried-towels-soft-not-stiff", "how to keep air dried towels soft", "Why Air-Dried Towels Feel Crunchy and How to Keep Them Soft", "best-foldable-drying-rack-for-apartments"],
  ["folding-drying-racks", "stainless-steel-vs-coated-wire-drying-racks", "stainless steel vs coated wire drying racks", "Stainless Steel vs. Epoxy-Coated Drying Racks: Rust & Weight Capacity", "best-foldable-drying-rack-for-apartments"],
  ["folding-drying-racks", "how-to-dry-bedsheets-on-a-small-folding-rack", "how to dry bedsheets on a small folding rack", "How to Fold and Hang Queen Sheets on a Compact Apartment Drying Rack", "best-foldable-drying-rack-for-apartments"],
  ["folding-drying-racks", "using-a-box-fan-or-dehumidifier-with-a-drying-rack", "using a box fan or dehumidifier with a drying rack", "Fan vs. Dehumidifier Cost When Air-Drying Winter Laundry Indoors", "best-foldable-drying-rack-for-apartments"],
  ["folding-drying-racks", "heated-drying-rack-electricity-cost-per-hour", "heated drying rack electricity cost per hour", "Heated Electric Drying Rack Wattage and Cost per Hour Explained", "best-foldable-drying-rack-for-apartments"],
  ["folding-drying-racks", "are-drying-racks-allowed-on-apartment-balconies", "are drying racks allowed on apartment balconies", "Apartment Balcony Drying Rules: HOA & Lease Restrictions in the US", "best-foldable-drying-rack-for-apartments"],
  ["folding-drying-racks", "how-much-weight-can-a-gullwing-drying-rack-hold", "how much weight can a gullwing drying rack hold", "How Much Wet Laundry Weight Can a Gullwing Drying Rack Hold Safely?", "best-foldable-drying-rack-for-apartments"],
  ["folding-drying-racks", "over-the-door-vs-wall-mounted-accordion-racks", "over the door vs wall mounted accordion racks", "Over-the-Door vs. Wall-Mounted Drying Racks for Renters (No-Drill Options)", "best-foldable-drying-rack-for-apartments"],
  ["folding-drying-racks", "how-to-prevent-musty-smell-on-air-dried-clothes", "how to prevent musty smell on air dried clothes", "Why Indoor Air-Dried Clothes Smell Musty (And How Airflow Fixes It)", "best-foldable-drying-rack-for-apartments"],
  ["folding-drying-racks", "gullwing-vs-vertical-tower-drying-rack-footprint", "gullwing vs vertical tower drying rack footprint", "Gullwing vs. 3-Tier Vertical Tower Drying Rack: Floor Footprint Math", "best-foldable-drying-rack-for-apartments"],

  // hookup-adapters-accessories (18)
  ["hookup-adapters-accessories", "what-connections-are-needed-for-a-portable-washer", "what connections are needed for a portable washer", "What Plumbing & Electrical Connections Are Needed for a Portable Washer?", "best-portable-washer-faucet-adapter-kit"],
  ["hookup-adapters-accessories", "how-to-measure-your-faucet-aerator-for-a-portable-washer", "how to measure faucet aerator for portable washer", "How to Measure Your US Sink Faucet Thread Size (55/64 vs 15/16) in 1 Minute", "best-portable-washer-faucet-adapter-kit"],
  ["hookup-adapters-accessories", "how-to-hook-up-a-portable-washer-to-a-pull-out-faucet", "how to hook up portable washer to pull out faucet", "Can You Hook Up a Portable Washer to a Pull-Out Spray Kitchen Faucet?", "best-portable-washer-faucet-adapter-kit"],
  ["hookup-adapters-accessories", "how-to-connect-a-portable-washer-to-a-showerhead", "how to connect portable washer to showerhead", "How to Connect a Portable Washing Machine to a Shower Arm Diverter", "best-portable-washer-faucet-adapter-kit"],
  ["hookup-adapters-accessories", "how-to-connect-a-portable-washer-under-the-sink-angle-stop", "connect portable washer under sink angle stop", "Under-Sink Tee-Valve Hookup for Portable Washers (When Faucets Don't Fit)", "best-portable-washer-faucet-adapter-kit"],
  ["hookup-adapters-accessories", "how-to-prevent-portable-washer-from-leaking-on-hardwood", "prevent portable washer leaking on hardwood", "How to Leak-Proof Your Apartment Floor Under a Portable Washer", "best-portable-washer-faucet-adapter-kit"],
  ["hookup-adapters-accessories", "how-to-drain-a-portable-washer-into-a-bathtub-or-toilet", "drain portable washer into bathtub or toilet", "Draining a Portable Washer Into a Bathtub, Sink, or Toilet Safely", "best-portable-washer-faucet-adapter-kit"],
  ["hookup-adapters-accessories", "why-quick-connect-faucet-adapters-pop-off-and-fix", "why quick connect faucet adapters pop off", "Why Snap-On Faucet Adapters Pop Off Under Pressure (And How to Fix It)", "best-portable-washer-faucet-adapter-kit"],
  ["hookup-adapters-accessories", "do-you-need-a-lint-catcher-on-portable-washer-drain-hose", "do you need a lint catcher on drain hose", "Why a $5 Drain Hose Lint Trap Prevents Expensive Apartment Sink Clogs", "best-portable-washer-faucet-adapter-kit"],
  ["hookup-adapters-accessories", "maximum-drain-hose-height-for-portable-washer-pumps", "maximum drain hose height for portable washers", "Maximum Drain Pump Lift Height: Why Your Sink Height Matters", "best-portable-washer-faucet-adapter-kit"],
  ["hookup-adapters-accessories", "portable-washer-anti-vibration-pads-vs-foam-mats", "portable washer anti vibration pads vs foam mats", "Rubber Anti-Vibration Pads vs. Foam Mats for Upstairs Apartments", "best-portable-washer-faucet-adapter-kit"],
  ["hookup-adapters-accessories", "how-to-use-a-wheeled-dolly-with-a-portable-washer", "how to use wheeled dolly with portable washer", "Using a Locking Appliance Dolly to Move a Portable Washer Without Scratches", "best-portable-washer-faucet-adapter-kit"],
  ["hookup-adapters-accessories", "can-you-use-an-extension-cord-with-a-portable-washer", "can you use extension cord with portable washer", "Can You Use an Extension Cord With a Portable Washer? NEC & Fire Safety", "best-portable-washer-faucet-adapter-kit"],
  ["hookup-adapters-accessories", "how-to-keep-sink-faucet-from-overheating-washer-valve", "keep sink faucet from overheating washer valve", "Cold vs. Hot Water Damage to Portable Washer Inlet Solenoid Valves", "best-portable-washer-faucet-adapter-kit"],
  ["hookup-adapters-accessories", "how-to-install-a-water-leak-alarm-for-apartment-washers", "install water leak alarm for apartment washer", "Smart vs. Audible Water Leak Alarms for Renters Running Portable Washers", "best-portable-washer-faucet-adapter-kit"],
  ["hookup-adapters-accessories", "brass-vs-plastic-faucet-adapters-for-portable-washers", "brass vs plastic faucet adapters for portable washers", "Chrome-Plated Brass vs. Plastic Faucet Adapters: Stripping & Leak Risk", "best-portable-washer-faucet-adapter-kit"],
  ["hookup-adapters-accessories", "how-to-protect-apartment-sink-rim-from-drain-hose-marks", "protect sink rim from drain hose", "Securing a Portable Washer Drain Hose Without Scratching Porcelain Sinks", "best-portable-washer-faucet-adapter-kit"],
  ["hookup-adapters-accessories", "how-to-hook-up-portable-washer-to-garden-hose-spigot", "hook up portable washer to garden hose spigot", "Connecting a Portable Washer to a 3/4-Inch Garden Hose or Laundry Valve", "best-portable-washer-faucet-adapter-kit"],

  // apartment-detergents-storage (10)
  ["apartment-detergents-storage", "how-much-detergent-to-use-in-a-portable-washer", "how much detergent to use in a portable washer", "How Much Detergent to Use in a Portable Washer (Preventing Oversudsing)", "best-he-detergent-for-portable-washers"],
  ["apartment-detergents-storage", "detergent-sheets-vs-liquid-cost-per-load-apartments", "detergent sheets vs liquid cost per load", "Laundry Detergent Sheets vs. Liquid HE: Cost per Load & Storage Math", "best-he-detergent-for-portable-washers"],
  ["apartment-detergents-storage", "why-regular-detergent-causes-errors-in-compact-washers", "why regular detergent causes errors in compact washers", "Why Non-HE Detergent Triggers Suds Errors and Leaks in Portable Washers", "best-he-detergent-for-portable-washers"],
  ["apartment-detergents-storage", "how-to-clean-and-descale-a-portable-washer-drum", "how to clean and descale a portable washer drum", "How to Clean, Deodorize, and Descale a Portable Washing Machine Monthly", "best-he-detergent-for-portable-washers"],
  ["apartment-detergents-storage", "cold-water-washing-savings-and-enzyme-detergents", "cold water washing savings and enzyme detergents", "How Much Does Cold-Water Washing Save per Year in a Portable Washer?", "best-he-detergent-for-portable-washers"],
  ["apartment-detergents-storage", "avoiding-fabric-softener-buildup-in-portable-washers", "avoiding fabric softener buildup in portable washers", "Why Liquid Fabric Softener Clogs Compact Washer Pumps (And Vinegar Alternatives)", "best-he-detergent-for-portable-washers"],
  ["apartment-detergents-storage", "how-to-sort-small-apartment-loads-for-faster-payback", "how to sort small apartment loads", "Smart Load Sorting for 1.0–1.6 cu ft Washers Without Wasting Water", "best-he-detergent-for-portable-washers"],
  ["apartment-detergents-storage", "hard-water-mineral-buildup-in-portable-washers", "hard water buildup in portable washers", "Dealing With Hard Water Residue in Apartment Portable Washing Machines", "best-he-detergent-for-portable-washers"],
  ["apartment-detergents-storage", "mesh-laundry-bags-for-delicates-in-impeller-washers", "mesh laundry bags for impeller washers", "Why Mesh Garment Bags Protect Delicate Fabrics in Impeller Portable Washers", "best-he-detergent-for-portable-washers"],
  ["apartment-detergents-storage", "hidden-cost-of-laundromat-vending-detergent-packets", "cost of laundromat vending detergent packets", "Laundromat Soap Vending Markups vs. Buying Bulk Detergent for Home", "best-he-detergent-for-portable-washers"],

  // mini-manual-washers (10)
  ["mini-manual-washers", "do-foldable-mini-washers-actually-clean-clothes", "do foldable mini washers actually clean clothes", "Do Foldable Mini Washing Machines Actually Clean Clothes? Honest Test", "best-mini-foldable-washer-for-apartments"],
  ["mini-manual-washers", "hand-crank-washer-vs-electric-mini-washer-cost", "hand crank washer vs electric mini washer cost", "Hand-Crank Off-Grid Washer vs. Electric Mini Washer: Cost & Effort", "best-mini-foldable-washer-for-apartments"],
  ["mini-manual-washers", "are-ultrasonic-turbine-washers-worth-it-for-apartments", "are ultrasonic turbine washers worth it", "Are Ultrasonic USB Laundry Turbines Worth Buying for Apartment Use?", "best-mini-foldable-washer-for-apartments"],
  ["mini-manual-washers", "best-water-temperature-for-manual-pressure-washers", "best water temperature for manual pressure washers", "How Pressure-Seal Manual Washers (Like Wonderwash) Clean Without Electricity", "best-mini-foldable-washer-for-apartments"],
  ["mini-manual-washers", "how-many-items-fit-in-an-8l-foldable-washer", "how many items fit in an 8l foldable washer", "What Actually Fits Inside an 8L or 11L Collapsible Mini Washer?", "best-mini-foldable-washer-for-apartments"],
  ["mini-manual-washers", "manual-washer-plus-spin-dryer-zero-plumbing-setup", "manual washer plus spin dryer setup", "The Zero-Plumbing Apartment Laundry Setup: Manual Washer + Spin Dryer", "best-mini-foldable-washer-for-apartments"],
  ["mini-manual-washers", "can-mini-foldable-washers-wash-cloth-diapers-or-baby-clothes", "can mini foldable washers wash baby clothes", "Using a Dedicated Mini Washer for Baby Clothes and Cloth Diapers", "best-mini-foldable-washer-for-apartments"],
  ["mini-manual-washers", "electricity-cost-of-mini-collapsible-washers", "electricity cost of mini collapsible washers", "How Much Electricity Does a 10W–40W Foldable Mini Washer Use?", "best-mini-foldable-washer-for-apartments"],
  ["mini-manual-washers", "mini-washer-drainage-into-bathroom-sink-or-shower", "mini washer drainage into bathroom sink", "Emptying and Draining a Mini Foldable Washer in a Tiny Studio Bathroom", "best-mini-foldable-washer-for-apartments"],
  ["mini-manual-washers", "when-a-mini-washer-makes-more-sense-than-a-full-portable", "when a mini washer makes more sense", "Mini Washer vs. 1.6 cu ft Portable Washer: When Small Wins", "best-mini-foldable-washer-for-apartments"],
];

for (const [cluster, slug, primaryKeyword, title, targetTransactionalSlug] of informationalTopics) {
  addEntry({
    type: "informational",
    cluster,
    slug,
    primaryKeyword,
    searchIntentSummary: `Educational US apartment guide answering "${primaryKeyword}" with cost math and setup instructions`,
    title,
    targetTransactionalSlug,
    amazonProductFocus: primaryKeyword,
    uniqueVisualBrief: null,
  });
}

// Write compact 1-object-per-line JSON array
const lines = plan.map((item) => JSON.stringify(item));
fs.writeFileSync(OUT_PATH, "[\n" + lines.join(",\n") + "\n]\n", "utf8");

const tCount = plan.filter((p) => p.type === "transactional").length;
const iCount = plan.filter((p) => p.type === "informational").length;
console.log(`Generated ${plan.length} entries (${tCount} transactional, ${iCount} informational) -> ${OUT_PATH}`);
