/**
 * Dynamic Sitemap Generator
 *
 * Generates XML sitemap for search engine crawlers.
 * Next.js automatically serves this at /sitemap.xml
 */

import type { MetadataRoute } from "next";


export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.SITE_URL || "https://webinar.healtheazy.co.in";

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/#masterclass`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];
}
