/**
 * Campaign & UTM Tracking Utility
 *
 * Captures, persists, and retrieves campaign tracking information from URL parameters.
 * Supports:
 * - ?campaign=youtube / ?campaign=meta
 * - ?utm_campaign=...
 * - ?utm_source=...
 * - ?source=... / ?ref=...
 *
 * Persistence Strategy:
 * 1. sessionStorage (active session)
 * 2. localStorage (retained across tabs/refreshes for 30 days)
 * 3. Cookie "he_campaign" (allows server/API route fallback)
 */

export interface CampaignParams {
  campaign: string;
  source?: string;
  medium?: string;
  term?: string;
  content?: string;
  capturedAt?: number;
}

const STORAGE_KEY_CAMPAIGN = "he_campaign";
const STORAGE_KEY_DATA = "he_campaign_data";
const COOKIE_NAME = "he_campaign";
const EXPIRY_DAYS = 30;

/** Sanitize campaign string to prevent malicious inputs or broken CSV/Sheets formatting */
function sanitizeCampaign(val: string | null | undefined): string {
  if (!val) return "";
  return val
    .trim()
    .replace(/[<>'"`;\r\n\t]/g, "")
    .slice(0, 100);
}

/** Read cookie in browser */
function getCookie(name: string): string {
  if (typeof document === "undefined") return "";
  const match = document.cookie.match(new RegExp("(^|;\\s*)(" + name + ")=([^;]*)"));
  return match ? decodeURIComponent(match[3]) : "";
}

/** Set cookie in browser with 30-day expiry */
function setCookie(name: string, value: string, days: number = EXPIRY_DAYS): void {
  if (typeof document === "undefined") return;
  const maxAge = days * 24 * 60 * 60;
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${maxAge}; SameSite=Lax`;
}

/**
 * Extracts campaign parameter and UTM params from a query string or URL
 */
export function extractCampaignFromSearch(searchStr: string): CampaignParams | null {
  if (!searchStr) return null;

  try {
    const rawSearch = searchStr.startsWith("?") ? searchStr.slice(1) : searchStr;
    const params = new URLSearchParams(rawSearch);

    // 1. Direct campaign parameter (highest priority: ?campaign=youtube / ?campaign=meta)
    const directCampaign = sanitizeCampaign(params.get("campaign"));

    // 2. Standard UTM parameters
    const utmCampaign = sanitizeCampaign(params.get("utm_campaign"));
    const utmSource = sanitizeCampaign(params.get("utm_source"));
    const utmMedium = sanitizeCampaign(params.get("utm_medium"));
    const utmTerm = sanitizeCampaign(params.get("utm_term"));
    const utmContent = sanitizeCampaign(params.get("utm_content"));

    // 3. Fallbacks
    const fallbackSource = sanitizeCampaign(params.get("source") || params.get("ref"));

    // Determine primary campaign name
    const primaryCampaign =
      directCampaign ||
      utmCampaign ||
      (utmSource && utmMedium ? `${utmSource}_${utmMedium}` : utmSource) ||
      fallbackSource;

    if (!primaryCampaign && !utmSource) {
      return null;
    }

    return {
      campaign: primaryCampaign || utmSource || "unknown",
      source: utmSource || fallbackSource || directCampaign || undefined,
      medium: utmMedium || undefined,
      term: utmTerm || undefined,
      content: utmContent || undefined,
      capturedAt: Date.now(),
    };
  } catch {
    return null;
  }
}

/**
 * Persists campaign parameters to sessionStorage, localStorage, and cookies.
 */
export function saveCampaignData(data: CampaignParams): void {
  if (typeof window === "undefined" || !data.campaign) return;

  try {
    // 1. sessionStorage
    sessionStorage.setItem(STORAGE_KEY_CAMPAIGN, data.campaign);
    sessionStorage.setItem(STORAGE_KEY_DATA, JSON.stringify(data));

    // 2. localStorage (with timestamp for 30-day retention)
    localStorage.setItem(STORAGE_KEY_CAMPAIGN, data.campaign);
    localStorage.setItem(STORAGE_KEY_DATA, JSON.stringify(data));

    // 3. Cookie (for cross-page / server awareness)
    setCookie(COOKIE_NAME, data.campaign);
  } catch (err) {
    console.warn("[CampaignTracker] Error persisting campaign data:", err);
  }
}

/**
 * Automatically captures campaign from the current window location if present.
 * Updates storage if a new campaign is detected.
 * Returns the active campaign name.
 */
export function captureCampaign(): string {
  if (typeof window === "undefined") return "";

  try {
    const search = window.location.search;
    const extracted = extractCampaignFromSearch(search);

    if (extracted && extracted.campaign) {
      saveCampaignData(extracted);
      return extracted.campaign;
    }

    return getStoredCampaign();
  } catch {
    return getStoredCampaign();
  }
}

/**
 * Retrieves the active campaign name with fallback hierarchy:
 * 1. Current URL search query (?campaign=... etc.)
 * 2. sessionStorage
 * 3. localStorage (valid for 30 days)
 * 4. document.cookie
 * 5. fallbackDefault ("Direct")
 */
export function getStoredCampaign(fallbackDefault: string = "Direct"): string {
  if (typeof window === "undefined") return fallbackDefault;

  try {
    // 1. Check current URL query params first
    if (window.location && window.location.search) {
      const extracted = extractCampaignFromSearch(window.location.search);
      if (extracted && extracted.campaign) {
        saveCampaignData(extracted);
        return extracted.campaign;
      }
    }

    // 2. Check sessionStorage
    const sessionCampaign = sessionStorage.getItem(STORAGE_KEY_CAMPAIGN);
    if (sessionCampaign && sessionCampaign.trim()) {
      return sanitizeCampaign(sessionCampaign);
    }

    // 3. Check localStorage (verify 30-day expiration)
    const localDataStr = localStorage.getItem(STORAGE_KEY_DATA);
    if (localDataStr) {
      try {
        const parsed = JSON.parse(localDataStr) as CampaignParams;
        const capturedAt = parsed.capturedAt || 0;
        const ageInDays = (Date.now() - capturedAt) / (1000 * 60 * 60 * 24);
        if (ageInDays <= EXPIRY_DAYS && parsed.campaign) {
          return sanitizeCampaign(parsed.campaign);
        }
      } catch {
        // Fallback to simple local string if json parse fails
        const localCampaign = localStorage.getItem(STORAGE_KEY_CAMPAIGN);
        if (localCampaign && localCampaign.trim()) {
          return sanitizeCampaign(localCampaign);
        }
      }
    }

    // 4. Check Cookie
    const cookieVal = getCookie(COOKIE_NAME);
    if (cookieVal && cookieVal.trim()) {
      return sanitizeCampaign(cookieVal);
    }
  } catch (err) {
    console.warn("[CampaignTracker] Error reading stored campaign:", err);
  }

  return fallbackDefault;
}

/**
 * Retrieves full campaign data if available
 */
export function getStoredCampaignData(): CampaignParams | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = sessionStorage.getItem(STORAGE_KEY_DATA) || localStorage.getItem(STORAGE_KEY_DATA);
    if (raw) {
      return JSON.parse(raw);
    }
    const campaign = getStoredCampaign("");
    if (campaign) {
      return { campaign };
    }
  } catch {
    return null;
  }

  return null;
}

