"use client";

import Script from "next/script";

/**
 * MetaPixel — Client-side Facebook/Meta Pixel Component
 *
 * Initializes the Meta Pixel on every page and tracks PageView.
 * Add this component to the root layout for global tracking.
 *
 * Use the exported `trackEvent()` helper to fire custom events
 * from anywhere in the app (Lead, Purchase, ViewContent, etc.)
 */

const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || "23953719637570571";

export default function MetaPixel() {
  return (
    <>
      {/* Meta Pixel Base Code (lazyOnload to keep initial render fast) */}
      <Script id="meta-pixel-init" strategy="lazyOnload">
        {`
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${PIXEL_ID}');
          fbq('track', 'PageView');
        `}
      </Script>

      {/* NoScript fallback for browsers with JS disabled */}
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          src={`https://www.facebook.com/tr?id=${PIXEL_ID}&ev=PageView&noscript=1`}
          alt=""
        />
      </noscript>
    </>
  );
}

/**
 * Fire a custom Meta Pixel event from the browser.
 *
 * @param eventName — Standard event name (e.g., 'Lead', 'Purchase', 'ViewContent')
 * @param params — Optional event parameters
 * @param eventId — Optional event ID for server/browser deduplication
 *
 * @example
 * ```tsx
 * trackEvent('Lead', { content_name: 'Masterclass Registration' }, 'lead_12345');
 * trackEvent('Purchase', { value: 99, currency: 'INR' }, 'purchase_12345');
 * ```
 */
export function trackEvent(
  eventName: string,
  params?: Record<string, unknown>,
  eventId?: string
) {
  if (typeof window === "undefined") return;

  const fbq = (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq;
  if (!fbq) {
    console.warn("[MetaPixel] fbq not loaded yet — event skipped:", eventName);
    return;
  }

  if (eventId) {
    // With event ID for deduplication with server-side Conversion API
    fbq("track", eventName, params || {}, { eventID: eventId });
  } else {
    fbq("track", eventName, params || {});
  }
}
