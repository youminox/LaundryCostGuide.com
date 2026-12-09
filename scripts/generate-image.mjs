#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for LaundryCostGuide.com
 * STRICT RULE: ONLY runs for items with type === "transactional" and requiresImage === true.
 * Calls Supabase Edge Function `laundrycostguide-images` (gpt-image-2.5-flare, quality="low", output_format="webp"),
 * optimizes via `sharp` to strictly < 100 KB (< 102,400 bytes), and enforces anti-similarity in data/used-image-prompts.json.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/laundrycostguide-images";
const TOKEN = "lcg-img-2026";
const MAX_BYTES = 100 * 1024; // 102,400 bytes strict ceiling (< 100 KB)

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm documentary eye-level framing inside a compact US apartment kitchen",
  "50mm shallow depth-of-field close-up on the washer control panel and stainless steel tub",
  "three-quarter wide angle showing a portable washer parked beside a bathroom vanity",
  "diagonal candid shot from an apartment hallway looking into a tidy laundry nook",
  "low-angle shot highlighting a wheeled appliance dolly and anti-vibration pads on hardwood floor",
  "eye-level side-profile of a foldable stainless steel drying rack loaded with fresh towels",
  "40mm clean studio apartment corner shot with natural window light",
  "tight 85mm detail of a brass quick-connect faucet adapter and braided inlet hose",
  "overhead three-quarter view of a twin-tub washer and spin dryer basket on tile floor",
  "eye-level framing of a compact 110V ventless dryer stacked on a sturdy utility stand",
];

const LIGHTINGS = [
  "soft morning sunlight streaming through apartment blinds",
  "crisp neutral 4500K indoor kitchen and bathroom LED lighting",
  "warm late-afternoon sun across a sunlit apartment living area",
  "bright overcast daylight filtering through a balcony sliding glass door",
  "clean natural window light with gentle ambient indoor shadows",
  "even soft white bathroom vanity lighting reflecting off white enamel",
];

const SETTINGS = [
  "galley kitchen in a New York City pre-war apartment with butcher block counter",
  "modern studio apartment bathroom with subway tile and compact pedestal sink",
  "sunny Chicago brick apartment utility nook with oak hardwood flooring",
  "compact Seattle apartment balcony alcove with sliding glass door",
  "clean Los Angeles one-bedroom apartment hallway closet laundry station",
  "bright Austin apartment kitchen corner beside a stainless steel single-basin sink",
  "minimalist Boston apartment bathroom with white ceramic tile and chrome fixtures",
  "cozy Denver apartment spare corner with warm laminate flooring and baseboards",
];

const PALETTES = [
  "crisp white appliance enamel, brushed stainless steel, warm oak wood, teal cotton towels",
  "slate gray chassis, chrome trim, white porcelain tile, soft ivory linen",
  "matte black accents, silver drum interior, warm beige floor, navy bath towels",
  "clean white frame, natural bamboo hamper, brass faucet fittings, sage green accents",
  "stainless steel rods, soft heather gray bedding, warm sunlight, white drywall",
  "pearl white body, smoked glass lid, charcoal anti-vibration mat, soft denim",
];

const ACTIONS = [
  "connected via quick-connect hose to a kitchen sink faucet during a quiet rinse cycle",
  "neatly parked on a locking caster dolly next to a folded drying rack",
  "open lid showing freshly spun damp towels ready to hang indoors",
  "loaded with neatly spaced cotton shirts and bedsheets on an open gullwing rack",
  "positioned beside a slim rolling laundry hamper in a space-saving corner",
  "hooked up over a bathtub rim with a secure U-shaped drain hose and lint trap",
];

export function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const parsed = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2), "utf8");
}

function hashIndex(str, mod, salt = 0) {
  let h = 2166136261 ^ salt;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h) % mod;
}

export function buildUniqueVisualMeta(item, usedList) {
  const existingSignatures = new Set(usedList.map((u) => u.signature));
  let attempt = 0;
  let meta;
  while (attempt < 50) {
    const angle = CAMERA_ANGLES[hashIndex(item.slug, CAMERA_ANGLES.length, attempt * 7 + 1)];
    const lighting = LIGHTINGS[hashIndex(item.slug, LIGHTINGS.length, attempt * 11 + 2)];
    const setting = SETTINGS[hashIndex(item.slug, SETTINGS.length, attempt * 13 + 3)];
    const palette = PALETTES[hashIndex(item.slug, PALETTES.length, attempt * 17 + 4)];
    const action = ACTIONS[hashIndex(item.slug, ACTIONS.length, attempt * 19 + 5)];
    const signature = `${angle}|${lighting}|${setting}|${palette}|${action}`;
    meta = {
      slug: item.slug,
      subject: item.uniqueVisualBrief || item.amazonProductFocus || item.primaryKeyword,
      action,
      setting,
      lighting,
      palette,
      cameraAngle: angle,
      signature,
    };
    if (!existingSignatures.has(signature)) break;
    attempt++;
  }
  return meta;
}

async function compressUnder100KB(inputBuffer) {
  const widths = [960, 860, 760, 680];
  const qualities = [76, 68, 58, 48, 38];

  for (const w of widths) {
    for (const q of qualities) {
      const out = await sharp(inputBuffer)
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: q, effort: 5 })
        .toBuffer({ resolveWithObject: true });
      if (out.data.length < MAX_BYTES) {
        return out;
      }
    }
  }
  const fallback = await sharp(inputBuffer)
    .resize({ width: 600, withoutEnlargement: true })
    .webp({ quality: 32, effort: 6 })
    .toBuffer({ resolveWithObject: true });
  return fallback;
}

export async function generateImageForItem(item, usedList) {
  if (item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(`BLOCKED: Cannot generate image for non-transactional item "${item.slug}"`);
  }

  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath)) {
    const stat = fs.statSync(outPath);
    if (stat.size > 0 && stat.size < MAX_BYTES) {
      const info = await sharp(outPath).metadata();
      return {
        image: `/images/articles/${item.slug}.webp`,
        bytes: stat.size,
        width: info.width || 960,
        height: info.height || 640,
        cached: true,
      };
    }
  }

  const meta = buildUniqueVisualMeta(item, usedList);
  const prompt = [
    `Subject: ${meta.subject}`,
    `Action: ${meta.action}`,
    `Setting: ${meta.setting}`,
    `Lighting: ${meta.lighting}`,
    `Color palette: ${meta.palette}`,
    `Camera: ${meta.cameraAngle}`,
    "100% realistic lifestyle photography for a US apartment laundry article, no text, no logos, no labels.",
  ].join(". ");

  let lastErr;
  for (let retry = 0; retry < 4; retry++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-lcg-token": TOKEN,
        },
        body: JSON.stringify({
          slug: item.slug,
          prompt,
          size: "landscape",
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok || !data.b64_json) {
        throw new Error(data.error || `HTTP ${res.status}`);
      }

      const rawBuf = Buffer.from(data.b64_json, "base64");
      const optimized = await compressUnder100KB(rawBuf);
      if (optimized.data.length >= MAX_BYTES) {
        throw new Error(`Compressed image still >= 100KB (${optimized.data.length} bytes)`);
      }

      fs.writeFileSync(outPath, optimized.data);
      const existingIdx = usedList.findIndex((u) => u.slug === item.slug);
      if (existingIdx >= 0) usedList[existingIdx] = meta;
      else usedList.push(meta);

      return {
        image: `/images/articles/${item.slug}.webp`,
        bytes: optimized.data.length,
        width: optimized.info.width,
        height: optimized.info.height,
        cached: false,
      };
    } catch (err) {
      lastErr = err;
      await new Promise((r) => setTimeout(r, 1500 * (retry + 1)));
    }
  }
  throw lastErr;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const targetSlug = process.argv[2];
  if (!targetSlug) {
    console.error("Usage: node scripts/generate-image.mjs <transactional-slug>");
    process.exit(1);
  }
  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const item = plan.find((p) => p.slug === targetSlug);
  if (!item) {
    console.error(`Slug not found in seo-plan.json: ${targetSlug}`);
    process.exit(1);
  }
  const used = loadUsedPrompts();
  const result = await generateImageForItem(item, used);
  saveUsedPrompts(used);
  console.log(JSON.stringify(result));
}
