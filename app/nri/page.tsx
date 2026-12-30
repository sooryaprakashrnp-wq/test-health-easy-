import type { Metadata } from "next";
import NriProgramClient from "./NriProgramClient";
import { NRI_CONFIG } from "../../backend/src/config/nri.config";

export const metadata: Metadata = {
  title: NRI_CONFIG.metaTitle,
  description: NRI_CONFIG.metaDescription,
  openGraph: {
    title: NRI_CONFIG.metaTitle,
    description: NRI_CONFIG.metaDescription,
    type: "website",
    locale: "en_IN",
    url: "/nri",
    siteName: "HealthEazy",
  },
};

export default function NriPage() {
  return <NriProgramClient />;
}
