import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Outfit } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { LanguageProvider } from "../frontend/src/context/LanguageContext";
import { Analytics } from "@vercel/analytics/next";
import MetaPixel from "../frontend/src/components/metapixel";
import CampaignTracker from "../frontend/src/components/campaigntracker";
import { WEBINAR_CONFIG } from "../backend/src/config/webinar.config";
import { FEATURE_FLAGS } from "../frontend/src/config/features";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const meeraInimai = localFont({
  src: "../public/fonts/MeeraInimai-Regular.ttf",
  variable: "--font-meera-inimai",
  display: "swap",
  preload: false,
  weight: "400",
  style: "normal",
});

const siteUrl = process.env.SITE_URL || "https://webinar.healtheazy.co.in";
const IS_PAID = process.env.IS_PAID === "true";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "HealthEazy | Live Diabetes Management Masterclass",
    template: "%s | HealthEazy",
  },
  description:
    "Join Dr. Praveen Raj and the HealthEazy multidisciplinary team for a live Tamil & English diabetes masterclass on evidence-based blood sugar management, nutrition, and sustainable daily habits.",
  keywords: [
    "HealthEazy",
    "Diabetes Masterclass",
    "Diabetes Management Webinar",
    "Blood Sugar Control Tamil",
    "Dr Praveen Raj",
    "Type 2 Diabetes Guidance",
    "சர்க்கரை நோய் வழிகாட்டுதல்",
  ],
  authors: [{ name: "HealthEazy", url: siteUrl }],
  openGraph: {
    title: "HealthEazy — Live Diabetes Management Masterclass",
    description:
      "Evidence-based guidance for adults aged 30–50 on managing blood sugar, South Indian meal sequencing, and daily habits alongside your doctor.",
    type: "website",
    locale: "ta_IN",
    url: siteUrl,
    siteName: "HealthEazy",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: "HealthEazy Diabetes Management Live Masterclass",
  description:
    "Live 2-hour educational masterclass with Dr. Praveen Raj and multidisciplinary specialists on blood sugar management, nutrition, and daily habits.",
  startDate: WEBINAR_CONFIG.eventStartIST,
  endDate: WEBINAR_CONFIG.eventEndIST,
  eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  organizer: {
    "@type": "Organization",
    name: "HealthEazy",
    url: siteUrl,
  },
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "INR",
    url: siteUrl,
  },
  location: {
    "@type": "VirtualLocation",
    url: "https://zoom.us",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ta"
      data-lang="ta"
      className={`${plusJakarta.variable} ${outfit.variable} ${meeraInimai.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body data-paid={IS_PAID ? "true" : "false"}>
        {FEATURE_FLAGS.enableCampaignTracker ? <CampaignTracker /> : null}
        {FEATURE_FLAGS.enableMetaPixel ? <MetaPixel /> : null}
        <LanguageProvider isPaid={IS_PAID}>
          {children}
        </LanguageProvider>
        {FEATURE_FLAGS.enableAnalytics ? <Analytics /> : null}
      </body>
    </html>
  );
}
