"use client";

import { useEffect, useRef } from "react";
import { captureCampaign } from "../../lib/campaign";
import { trackEvent } from "../../lib/analytics";

/**
 * Invisible tracker component that inspects incoming URL query parameters
 * (e.g. ?campaign=youtube, ?campaign=meta, ?utm_campaign=..., ?utm_source=...)
 * and persists the campaign in browser storage/cookies so registrations can trace attribution.
 *
 * Uses native window.location.search inside useEffect to avoid Next.js useSearchParams
 * prerender / SSG bailouts during production build on Vercel.
 */
export default function CampaignTracker() {
  const trackedRef = useRef<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const campaign = captureCampaign();

    if (campaign && campaign !== "Direct" && trackedRef.current !== campaign) {
      trackedRef.current = campaign;
      console.log(`[CampaignTracker] Detected campaign: ${campaign}`);

      // Track in Firebase Analytics
      trackEvent("campaign_visit", {
        campaign_name: campaign,
        timestamp: Date.now(),
      });
    }
  }, []);

  return null;
}
