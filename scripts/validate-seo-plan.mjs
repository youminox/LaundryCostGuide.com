#!/usr/bin/env node
/**
 * Validates data/seo-plan.json:
 * - Exact counts: 800 transactional + 100 informational = 900 total
 * - 0 duplicate slugs, primaryKeywords, or titles
 * - Strict image policy: requiresImage=true ONLY for transactional, false for informational
 * - Valid targetTransactionalSlug references
 */
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
if (!fs.existsSync(PLAN_PATH)) {
  console.error("Missing data/seo-plan.json");
  process.exit(1);
}

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const transactional = plan.filter((p) => p.type === "transactional");
const informational = plan.filter((p) => p.type === "informational");

const errors = [];
if (transactional.length !== 800) {
  errors.push(`Expected 800 transactional, got ${transactional.length}`);
}
if (informational.length !== 100) {
  errors.push(`Expected 100 informational, got ${informational.length}`);
}

const slugs = new Set();
const keywords = new Set();
const titles = new Set();
const transactionalSlugs = new Set(transactional.map((t) => t.slug));

for (const item of plan) {
  if (slugs.has(item.slug)) errors.push(`Duplicate slug: ${item.slug}`);
  slugs.add(item.slug);

  const kw = item.primaryKeyword.toLowerCase().trim();
  if (keywords.has(kw)) errors.push(`Duplicate primaryKeyword: ${kw}`);
  keywords.add(kw);

  const titleKey = item.title.toLowerCase().trim();
  if (titles.has(titleKey)) errors.push(`Duplicate title: ${item.title}`);
  titles.add(titleKey);

  if (item.type === "informational") {
    if (item.requiresImage !== false) errors.push(`Informational has requiresImage=true: ${item.slug}`);
    if (item.uniqueVisualBrief !== null) errors.push(`Informational has visual brief: ${item.slug}`);
    if (item.minWords !== 850) errors.push(`Informational minWords != 850: ${item.slug}`);
  } else if (item.type === "transactional") {
    if (item.requiresImage !== true) errors.push(`Transactional has requiresImage=false: ${item.slug}`);
    if (!item.uniqueVisualBrief) errors.push(`Transactional missing visual brief: ${item.slug}`);
    if (item.minWords !== 1100) errors.push(`Transactional minWords != 1100: ${item.slug}`);
  } else {
    errors.push(`Unknown type ${item.type} on ${item.slug}`);
  }

  if (!transactionalSlugs.has(item.targetTransactionalSlug)) {
    errors.push(`Invalid targetTransactionalSlug "${item.targetTransactionalSlug}" on ${item.slug}`);
  }
}

if (errors.length > 0) {
  console.error("SEO PLAN VALIDATION FAILED:\n" + errors.slice(0, 20).join("\n"));
  process.exit(1);
}

console.log(
  `SEO PLAN VALIDATED: ${plan.length} total (${transactional.length} transactional, ${informational.length} informational), 0 duplicates, 0 cannibalization, 100% valid image & target rules.`
);
