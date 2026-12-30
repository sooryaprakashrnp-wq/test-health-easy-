"use client";

import { useEffect, useRef } from "react";
import { captureCampaign } from "../../lib/client/campaign";
import { FEATURE_FLAGS } from "../../lib/config/features";

/**
 * Lightweight campaign tracker that captures UTM/campaign query params
 * and defers Firebase Analytics (gtag.js) until user interaction (or disabled
 * via NEXT_PUBLIC_ENABLE_ANALYTICS=false) so initial Lighthouse load stays clean.
 */
export default function CampaignTracker() {
  const trackedRef = useRef<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const campaign = captureCampaign();
    if (!campaign || campaign === "Direct" || trackedRef.current === campaign) {
      return;
    }

    trackedRef.current = campaign;
    if (!FEATURE_FLAGS.enableAnalytics) return;

    let sent = false;
    const sendEvent = () => {
      if (sent) return;
      sent = true;
      import("../../lib/client/analytics")
        .then(({ trackEvent }) => {
          trackEvent("campaign_visit", {
            campaign_name: campaign,
            timestamp: Date.now(),
          });
        })
        .catch(() => {
          // Ignore analytics load failures
        });
    };

    const events = ["pointerdown", "scroll", "keydown"] as const;
    events.forEach((evt) =>
      window.addEventListener(evt, sendEvent, { once: true, passive: true })
    );
    const timer = globalThis.setTimeout(sendEvent, 5000);

    return () => {
      events.forEach((evt) => window.removeEventListener(evt, sendEvent));
      globalThis.clearTimeout(timer);
    };
  }, []);

  return null;
}
