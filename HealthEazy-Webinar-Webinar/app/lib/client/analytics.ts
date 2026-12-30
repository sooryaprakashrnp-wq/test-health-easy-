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

export type CheckpointName = SectionViewEvent;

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

export function trackSectionView(section: SectionViewEvent, language: string) {
  trackEvent(section, {
    section_name: section,
    language,
    timestamp: Date.now(),
  });
}

export const trackCheckpoint = trackSectionView;

export function trackCTAClick(source: CTASource, ctaName: string, language: string) {

  trackEvent(source, {
    cta_name: ctaName,
    language,
    timestamp: Date.now(),
  });

  trackEvent("cta_click", {
    cta_source: source,
    cta_name: ctaName,
    language,
  });
}

export function trackLanguageSwitch(fromLang: string, toLang: string) {
  const switchType = fromLang === "en" && toLang === "ta" ? "eng to tam" : "tamil to eng";

  trackEvent(switchType, {
    from_language: fromLang,
    to_language: toLang,
    timestamp: Date.now(),
  });

  trackEvent("language switched", {
    from_language: fromLang,
    to_language: toLang,
    direction: switchType,
    timestamp: Date.now(),
  });

  setUserLanguageProperty(toLang);
}

export function trackLanguageView(language: string) {
  const eventName = language === "ta" ? "tamil viewed" : "eng viewed";

  trackEvent(eventName, {
    language,
    timestamp: Date.now(),
  });

  setUserLanguageProperty(language);
}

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

export function trackWhatsAppClick(source: "footer" | "post_registration", language: string) {
  trackEvent("whatsapp_support_click", {
    source,
    language,
  });
}

export function trackRegistrationOpen(ctaSource: string, language: string) {
  trackEvent("registration_modal_open", {
    cta_source: ctaSource,
    language,
  });
}

export function trackRegistrationAttempt(language: string, hasEmail: boolean) {
  trackEvent("registration_attempt", {
    language,
    has_email: hasEmail,
  });
}

export function trackRegistrationSuccess(bookingId: string, language: string, amount: number = 99) {
  trackEvent("registration_success", {
    booking_id: bookingId,
    language,
    value: amount,
    currency: "INR",
  });
}

export function trackRegistrationFailed(reason: string, language: string, code?: string) {
  trackEvent("registration_failed", {
    reason,
    code: code || "UNKNOWN",
    language,
  });
}

export function trackRegistrationDrop(stage: string, reason: string, language: string) {
  trackEvent("registration_drop", {
    stage,
    reason,
    language,
  });
}
