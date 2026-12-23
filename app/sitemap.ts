import type { MetadataRoute } from "next";
import { guides } from "@/lib/data/guides";
import {
  getPublishedProducts,
  getPublishedTutorials,
} from "@/lib/services/catalog";
import { SITE_URL } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: `${SITE_URL}/courses`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/notes`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/tutorials`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/resources`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/faq`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: `${SITE_URL}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/refund-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const guideRoutes: MetadataRoute.Sitemap = guides.map((guide) => ({
    url: `${SITE_URL}/guides/${guide.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  let productRoutes: MetadataRoute.Sitemap = [];
  let tutorialRoutes: MetadataRoute.Sitemap = [];

  if (process.env.MONGODB_URI) {
    try {
      const [products, tutorials] = await Promise.all([
        getPublishedProducts(),
        getPublishedTutorials(),
      ]);

      productRoutes = products.map((product) => ({
        url: `${SITE_URL}/products/${product.slug}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.8,
      }));

      tutorialRoutes = tutorials.map((tutorial) => ({
        url: `${SITE_URL}/tutorials/${tutorial.slug}`,
        lastModified: tutorial.publishedAt
          ? new Date(tutorial.publishedAt)
          : now,
        changeFrequency: "monthly",
        priority: 0.7,
      }));
    } catch {
      // Keep the static URLs when the database is not reachable.
    }
  }

  return [...staticRoutes, ...guideRoutes, ...productRoutes, ...tutorialRoutes];
}
