import type { MetadataRoute } from "next";
import { getAllArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "daily", priority: 1.0 },
    { url: `${SITE_URL}/calculator/`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/gear/`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/guides/`, lastModified: now, changeFrequency: "daily", priority: 0.85 },
    { url: `${SITE_URL}/privacy-policy/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms-of-service/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/affiliate-disclosure/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/legal-notice/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/contact/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/carlos-eden-lingan-borja/`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = CLUSTERS.map((c) => ({
    url: `${SITE_URL}/category/${c.id}/`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const articleRoutes: MetadataRoute.Sitemap = getAllArticleIndex().map((a) => ({
    url: `${SITE_URL}/${a.slug}/`,
    lastModified: a.updatedAt || now,
    changeFrequency: "monthly",
    priority: a.type === "transactional" ? 0.8 : 0.75,
  }));

  return [...staticRoutes, ...categoryRoutes, ...articleRoutes];
}
