import { WEBINAR_CONFIG } from "@/app/webinar.config";

export interface NeoDoveFreeLeadData {
  name: string;
  phone?: string;
  mobile?: string | number;
  email?: string;
  age?: string | number;
  occupation?: string;
  profession?: string;
  location?: string;
  city?: string;
  bookingId?: string;
  registerId?: string;
  paymentId?: string;
  registeredAt?: string | Date;
  contactListName?: string;
  welcomeCall?: string;
  whatsapp?: string;
  reminderCallStatus?: string;
  reminderRemarks?: string;
  remarks?: string;
  painPoint?: string;
  dbHistory?: string;
  medication?: string;
  registeredFor?: string;
  hba1cDb?: string;
  remark?: string;
  remarkDate?: string;
}

/**
 * Clean and format 10-digit mobile number as integer
 */
function cleanMobileNumber(raw: string | number | undefined): number | string {
  if (!raw) return "";
  const digits = String(raw).replace(/\D/g, "").slice(-10);
  const num = Number(digits);
  return !isNaN(num) && digits.length === 10 ? num : digits;
}

/**
 * Format registration date to IST readable format: "4 Oct 2026, 6:57 AM"
 */
function formatNeoDoveRegisteredAt(dateSource?: Date | string | number): string {
  try {
    const d = dateSource ? new Date(dateSource) : new Date();
    const validDate = isNaN(d.getTime()) ? new Date() : d;

    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).formatToParts(validDate);

    const day = parts.find((p) => p.type === "day")?.value || "";
    const month = parts.find((p) => p.type === "month")?.value || "";
    const year = parts.find((p) => p.type === "year")?.value || "";
    const hour = parts.find((p) => p.type === "hour")?.value || "";
    const minute = parts.find((p) => p.type === "minute")?.value || "";
    const dayPeriod = (parts.find((p) => p.type === "dayPeriod")?.value || "AM").toUpperCase();

    return `${day} ${month} ${year}, ${hour}:${minute} ${dayPeriod}`;
  } catch {
    const now = new Date();
    return now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" });
  }
}

/**
 * Send Free Webinar registration form details to NeoDove CRM Custom Webhook
 */
export async function sendSuccessLeadToNeoDove(
  data: NeoDoveFreeLeadData
): Promise<{ success: boolean; error?: string }> {
  const webhookUrl = (
    process.env.NEODOVE_WEBHOOK_URL ||
    WEBINAR_CONFIG.neodoveWebhookUrl ||
    ""
  ).trim();

  if (!webhookUrl) {
    console.warn("[NeoDove CRM] Webhook URL not configured. Skipping.");
    return { success: false, error: "NEODOVE_WEBHOOK_URL not configured" };
  }

  const name = (data.name || "").trim();
  const mobile = cleanMobileNumber(data.mobile || data.phone);
  const email = (data.email || "").trim();
  const age =
    data.age !== undefined && data.age !== null && String(data.age).trim() !== ""
      ? String(data.age).trim()
      : "";
  const occupation = (data.occupation || data.profession || "").trim();
  const location = (data.location || data.city || "").trim();
  const registerId = (data.registerId || data.bookingId || "").trim();
  const paymentId = (data.paymentId || "FREE").trim();
  const registeredAt = formatNeoDoveRegisteredAt(data.registeredAt);

  // Exact payload mapping for NeoDove lead structure (All dynamic content):
  // 1. Lead Core: name, mobile
  // 2. Custom Contact Properties: Occupation, Register No, Age, Town/City, Email Id, Payment Id, Registered At, Welcome Call, Whatsapp, Reminder Call Status, Reminder remarks, Remarks, Pain point, DB History, Medication, Registered For, HBA1C/DB
  const payload: Record<string, unknown> = {
    name,
    mobile,

    // Custom Details
    "Occupation": occupation || "-",
    "Register No": registerId || "-",
    "Age": age || "-",
    "Town/City": location || "-",

    // Other Details
    "Email Id": email || "-",
    "Payment Id": paymentId || "FREE",
    "Registered At": registeredAt || "-",
    "Welcome Call": data.welcomeCall || "-",
    "Whatsapp": data.whatsapp || "-",
    "Reminder Call Status": data.reminderCallStatus || "-",
    "Reminder remarks": data.reminderRemarks || "-",
    "Remarks": data.remarks || "-",
    "Pain point": data.painPoint || "-",
    "DB History": data.dbHistory || "-",
    "Medication": data.medication || "-",
    "Registered For": data.registeredFor || "-",
    "HBA1C/DB": data.hba1cDb || "-",
  };

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);

  try {
    console.log(
      `[NeoDove CRM] 🚀 Sending Free Webinar Lead: ${name} (${mobile}) | RegID: ${registerId} | Age: ${age || "N/A"} | Occ: ${occupation || "N/A"} | Loc: ${location || "N/A"}`
    );

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json, text/plain, */*",
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorText = await response.text().catch(() => "");
      console.error(
        `[NeoDove CRM] ❌ HTTP ${response.status} error from webhook:`,
        errorText
      );
      return {
        success: false,
        error: `NeoDove webhook returned HTTP ${response.status}: ${errorText.slice(0, 200)}`,
      };
    }

    const resText = await response.text().catch(() => "OK");
    console.log(
      `[NeoDove CRM] ✅ Lead successfully delivered to NeoDove for ${name} (${registerId}):`,
      resText.slice(0, 200)
    );
    return { success: true };
  } catch (error: unknown) {
    clearTimeout(timeoutId);
    if (error instanceof Error && error.name === "AbortError") {
      console.warn("[NeoDove CRM] ⏱️ Webhook request timed out after 8s");
      return { success: false, error: "NeoDove webhook request timed out" };
    }
    console.error("[NeoDove CRM] ❌ Webhook dispatch failed:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

