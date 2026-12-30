/**
 * Robots.txt Generator
 *
 * Controls search engine crawler access.
 * Next.js automatically serves this at /robots.txt
 */

import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl =
    process.env.SITE_URL || "https://webinar.healtheazy.co.in";

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
