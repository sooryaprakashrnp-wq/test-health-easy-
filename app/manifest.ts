/**
 * Web App Manifest
 *
 * Provides PWA-readiness metadata and SEO signals.
 * Next.js automatically serves this at /manifest.webmanifest
 */

import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "HealthEazy — India's 1st Leading Multi-Specialist Doctor-Led Lifestyle Remission Platform",
    short_name: "HealthEazy",
    description:
      "Reverse insulin resistance and take charge of your metabolic health with India's leading panel of diabetologists, specialists, and health coaches.",
    start_url: "/",
    display: "standalone",
    background_color: "#1C0F2E",
    theme_color: "#26215C",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
