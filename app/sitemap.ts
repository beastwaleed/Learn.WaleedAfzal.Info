import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "https://learn.waleedafzal.info";

  const staticRoutes = [
    "",
    "/courses",
    "/notes",
    "/resources",
    "/tutorials",
    "/about",
    "/contact",
    "/faq",
    "/terms",
    "/privacy",
    "/refund-policy",
  ];

  return staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
