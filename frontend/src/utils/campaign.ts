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

function sanitizeCampaign(val: string | null | undefined): string {
  if (!val) return "";
  return val
    .trim()
    .replace(/[<>'"`;\r\n\t]/g, "")
    .slice(0, 100);
}

function getCookie(name: string): string {
  if (typeof document === "undefined") return "";
  const match = document.cookie.match(new RegExp("(^|;\\s*)(" + name + ")=([^;]*)"));
  return match ? decodeURIComponent(match[3]) : "";
}

function setCookie(name: string, value: string, days: number = EXPIRY_DAYS): void {
  if (typeof document === "undefined") return;
  const maxAge = days * 24 * 60 * 60;
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${maxAge}; SameSite=Lax`;
}

export function extractCampaignFromSearch(searchStr: string): CampaignParams | null {
  if (!searchStr) return null;

  try {
    const rawSearch = searchStr.startsWith("?") ? searchStr.slice(1) : searchStr;
    const params = new URLSearchParams(rawSearch);

    const directCampaign = sanitizeCampaign(params.get("campaign"));

    const utmCampaign = sanitizeCampaign(params.get("utm_campaign"));
    const utmSource = sanitizeCampaign(params.get("utm_source"));
    const utmMedium = sanitizeCampaign(params.get("utm_medium"));
    const utmTerm = sanitizeCampaign(params.get("utm_term"));
    const utmContent = sanitizeCampaign(params.get("utm_content"));

    const fallbackSource = sanitizeCampaign(params.get("source") || params.get("ref"));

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

export function saveCampaignData(data: CampaignParams): void {
  if (typeof window === "undefined" || !data.campaign) return;

  try {

    sessionStorage.setItem(STORAGE_KEY_CAMPAIGN, data.campaign);
    sessionStorage.setItem(STORAGE_KEY_DATA, JSON.stringify(data));

    localStorage.setItem(STORAGE_KEY_CAMPAIGN, data.campaign);
    localStorage.setItem(STORAGE_KEY_DATA, JSON.stringify(data));

    setCookie(COOKIE_NAME, data.campaign);
  } catch (err) {
    console.warn("[CampaignTracker] Error persisting campaign data:", err);
  }
}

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

export function getStoredCampaign(fallbackDefault: string = "Direct"): string {
  if (typeof window === "undefined") return fallbackDefault;

  try {

    if (window.location && window.location.search) {
      const extracted = extractCampaignFromSearch(window.location.search);
      if (extracted && extracted.campaign) {
        saveCampaignData(extracted);
        return extracted.campaign;
      }
    }

    const sessionCampaign = sessionStorage.getItem(STORAGE_KEY_CAMPAIGN);
    if (sessionCampaign && sessionCampaign.trim()) {
      return sanitizeCampaign(sessionCampaign);
    }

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

        const localCampaign = localStorage.getItem(STORAGE_KEY_CAMPAIGN);
        if (localCampaign && localCampaign.trim()) {
          return sanitizeCampaign(localCampaign);
        }
      }
    }

    const cookieVal = getCookie(COOKIE_NAME);
    if (cookieVal && cookieVal.trim()) {
      return sanitizeCampaign(cookieVal);
    }
  } catch (err) {
    console.warn("[CampaignTracker] Error reading stored campaign:", err);
  }

  return fallbackDefault;
}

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

