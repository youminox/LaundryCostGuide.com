import fs from "node:fs";
import path from "node:path";

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ArticleProduct {
  name: string;
  badge?: string;
  bestFor: string;
  keySpecs: string[];
  pros: string[];
  cons: string[];
  analysis: string;
  queryUS: string;
  queryES: string;
  asinUS?: string;
  asinES?: string;
  priceRange?: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ArticleTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface ArticleData {
  slug: string;
  type: "informational" | "transactional";
  cluster: string;
  title: string;
  metaDescription: string;
  primaryKeyword: string;
  searchIntentSummary: string;
  targetTransactionalSlug: string;
  amazonProductFocus: string;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  wordCount: number;
  image?: string | null;
  imageAlt?: string | null;
  imageWidth?: number | null;
  imageHeight?: number | null;
  directAnswer: string;
  comparisonTable?: ArticleTable;
  products?: ArticleProduct[];
  sections: ArticleSection[];
  buyersGuide?: {
    heading: string;
    paragraphs: string[];
  };
  faqs: ArticleFaq[];
  relatedSlugs?: string[];
}

export interface ArticleIndexEntry {
  slug: string;
  type: "informational" | "transactional";
  cluster: string;
  title: string;
  metaDescription: string;
  primaryKeyword: string;
  targetTransactionalSlug: string;
  wordCount: number;
  image?: string | null;
  readTime: string;
  updatedAt: string;
}

const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");

export function getAllArticleSlugs(): string[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  return fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => f.replace(/\.json$/, ""));
}

export function getArticleBySlug(slug: string): ArticleData | null {
  const filePath = path.join(ARTICLES_DIR, `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8")) as ArticleData;
  } catch {
    return null;
  }
}

let cachedIndex: ArticleIndexEntry[] | null = null;

export function getAllArticleIndex(): ArticleIndexEntry[] {
  if (cachedIndex) return cachedIndex;
  const slugs = getAllArticleSlugs();
  const list: ArticleIndexEntry[] = [];
  for (const slug of slugs) {
    const a = getArticleBySlug(slug);
    if (!a) continue;
    list.push({
      slug: a.slug,
      type: a.type,
      cluster: a.cluster,
      title: a.title,
      metaDescription: a.metaDescription,
      primaryKeyword: a.primaryKeyword,
      targetTransactionalSlug: a.targetTransactionalSlug,
      wordCount: a.wordCount,
      image: a.type === "transactional" ? a.image || null : null,
      readTime: a.readTime,
      updatedAt: a.updatedAt,
    });
  }
  cachedIndex = list;
  return list;
}

export function getArticlesByCluster(clusterId: string): ArticleIndexEntry[] {
  return getAllArticleIndex().filter((a) => a.cluster === clusterId);
}

export function getArticlesByType(type: "informational" | "transactional"): ArticleIndexEntry[] {
  return getAllArticleIndex().filter((a) => a.type === type);
}

export function getRelatedArticles(article: ArticleData, limit = 4): ArticleIndexEntry[] {
  const all = getAllArticleIndex();
  const bySlug = new Map(all.map((a) => [a.slug, a]));
  const result: ArticleIndexEntry[] = [];
  const seen = new Set<string>([article.slug]);

  if (article.targetTransactionalSlug && !seen.has(article.targetTransactionalSlug)) {
    const target = bySlug.get(article.targetTransactionalSlug);
    if (target) {
      result.push(target);
      seen.add(target.slug);
    }
  }

  for (const rs of article.relatedSlugs || []) {
    if (result.length >= limit) break;
    if (seen.has(rs)) continue;
    const item = bySlug.get(rs);
    if (item) {
      result.push(item);
      seen.add(item.slug);
    }
  }

  for (const item of all) {
    if (result.length >= limit) break;
    if (seen.has(item.slug)) continue;
    if (item.cluster === article.cluster) {
      result.push(item);
      seen.add(item.slug);
    }
  }

  return result.slice(0, limit);
}
