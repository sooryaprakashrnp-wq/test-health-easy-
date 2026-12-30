import { logEvent, setUserProperties } from "firebase/analytics";
import { getFirebaseAnalytics } from "./firebase";

export type CTASource =
  | "hero cta"
  | "sticky cta"
  | "menu cta"
  | "masterclass cta"
  | "transformation cta"
  | "doctor cta"
  | "testimonial cta";

export type SectionViewEvent =
  | "hero viewed"
  | "masterclass viewed"
  | "experts viewed"
  | "testimonial viewed"
  | "footer reached";

/** Backward-compatible alias */
export type CheckpointName = SectionViewEvent;

/**
 * Generic safe event logger
 */
export async function trackEvent(
  eventName: string,
  eventParams?: Record<string, string | number | boolean | undefined>
) {
  try {
    const analytics = await getFirebaseAnalytics();
    if (analytics) {
      logEvent(analytics, eventName, eventParams);
    }
  } catch (error) {
    console.warn(`[Firebase Analytics] Failed to log event "${eventName}":`, error);
  }
}

/**
 * Set user language preference property
 */
export async function setUserLanguageProperty(language: string) {
  try {
    const analytics = await getFirebaseAnalytics();
    if (analytics) {
      setUserProperties(analytics, {
        preferred_language: language,
      });
    }
  } catch (error) {
    console.warn("[Firebase Analytics] Failed to set user properties:", error);
  }
}

/**
 * Track 5 key section views on the landing page:
 * "hero viewed" | "masterclass viewed" | "experts viewed" | "testimonial viewed" | "footer reached"
 */
export function trackSectionView(section: SectionViewEvent, language: string) {
  trackEvent(section, {
    section_name: section,
    language,
    timestamp: Date.now(),
  });
}

/** Backward-compatible alias */
export const trackCheckpoint = trackSectionView;

/**
 * Track CTA button clicks with exact requested names:
 * "hero cta", "sticky cta", "menu cta", "masterclass cta", "transformation cta", "doctor cta", "testimonial cta"
 */
export function trackCTAClick(source: CTASource, ctaName: string, language: string) {
  // Fire specific event with exact CTA name
  trackEvent(source, {
    cta_name: ctaName,
    language,
    timestamp: Date.now(),
  });

  // Also fire standardized cta_click with source
  trackEvent("cta_click", {
    cta_source: source,
    cta_name: ctaName,
    language,
  });
}

/**
 * Track user switching language (eng to tam / tamil to eng)
 * Fires exact direction events as well as "language switched" count
 */
export function trackLanguageSwitch(fromLang: string, toLang: string) {
  const switchType = fromLang === "en" && toLang === "ta" ? "eng to tam" : "tamil to eng";

  // Specific event for exact counts: "eng to tam" or "tamil to eng"
  trackEvent(switchType, {
    from_language: fromLang,
    to_language: toLang,
    timestamp: Date.now(),
  });

  // General "language switched" count event
  trackEvent("language switched", {
    from_language: fromLang,
    to_language: toLang,
    direction: switchType,
    timestamp: Date.now(),
  });

  setUserLanguageProperty(toLang);
}

/**
 * Track which language user views/uses the site in:
 * "tamil viewed" or "eng viewed"
 */
export function trackLanguageView(language: string) {
  const eventName = language === "ta" ? "tamil viewed" : "eng viewed";

  trackEvent(eventName, {
    language,
    timestamp: Date.now(),
  });

  setUserLanguageProperty(language);
}

/**
 * Track when the doctor explainer video is played
 */
export function trackDoctorVideoPlay(language: string) {
  trackEvent("doctor video played", {
    video_name: "Dr Praveen Raj Explainer",
    language,
    timestamp: Date.now(),
  });

  if (typeof window !== "undefined") {
    const fbqFn =
      (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq ||
      (typeof fbq === "function" ? fbq : undefined);
    if (fbqFn) {
      fbqFn("trackCustom", "DoctorVideoPlayed", {
        content_name: "Dr Praveen Raj Explainer Video",
        language,
      });
    }
  }
}

/**
 * Track clicks to WhatsApp support
 */
export function trackWhatsAppClick(source: "footer" | "post_registration", language: string) {
  trackEvent("whatsapp_support_click", {
    source,
    language,
  });
}

/**
 * Funnel Step 1: Registration modal opened from CTA
 */
export function trackRegistrationOpen(ctaSource: string, language: string) {
  trackEvent("registration_modal_open", {
    cta_source: ctaSource,
    language,
  });
}

/**
 * Funnel Step 2: User clicked Proceed / submitted the registration form
 */
export function trackRegistrationAttempt(language: string, hasEmail: boolean) {
  trackEvent("registration_attempt", {
    language,
    has_email: hasEmail,
  });
}

/**
 * Funnel Step 3A: Registration & Payment completed successfully
 */
export function trackRegistrationSuccess(bookingId: string, language: string, amount: number = 99) {
  trackEvent("registration_success", {
    booking_id: bookingId,
    language,
    value: amount,
    currency: "INR",
  });
}

/**
 * Funnel Step 3B: Payment failed (Razorpay error or transaction failure)
 */
export function trackRegistrationFailed(reason: string, language: string, code?: string) {
  trackEvent("registration_failed", {
    reason,
    code: code || "UNKNOWN",
    language,
  });
}

/**
 * Funnel Step 3C: User dropped off (closed modal, dismissed payment dialog, or verification aborted)
 */
export function trackRegistrationDrop(stage: string, reason: string, language: string) {
  trackEvent("registration_drop", {
    stage,
    reason,
    language,
  });
}
