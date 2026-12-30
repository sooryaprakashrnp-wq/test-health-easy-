import { WEBINAR_CONFIG } from "@/backend/src/config/webinar.config";

interface WhatsAppNotificationData {

  phone: string;

  name: string;

  bookingId: string;

  eventDate: string;

  eventTime: string;
}

function normalizeWhatsAppPhone(phone: string): string {
  const trimmed = (phone || "").trim();
  const digits = trimmed.replace(/\D/g, "");
  if (!digits) return "";
  if (trimmed.startsWith("+") || digits.length > 10) {
    return digits;
  }
  return `91${digits}`;
}

export async function sendWhatsAppNotification(
  data: WhatsAppNotificationData
): Promise<{ success: boolean; error?: string }> {
  const apiKey = process.env.OWNCHAT_API_KEY;
  const apiSecret = process.env.OWNCHAT_API_SECRET;
  const templateName = process.env.OWNCHAT_TEMPLATE_NAME;
  const apiUrl =
    process.env.OWNCHAT_API_URL ||
    "https://api.ownchat.app/apis/v1/chat/send-message";

  if (
    !apiKey ||
    !templateName ||
    apiKey.includes("your_ownchat_api") ||
    templateName.includes("your_approved_template")
  ) {
    console.warn(
      "[OwnChat] Missing API key or template name (or using placeholders) — skipping WhatsApp notification"
    );
    return { success: false, error: "Missing or placeholder OwnChat configuration" };
  }

  const formattedPhone = normalizeWhatsAppPhone(data.phone);

  const headerParamCount = process.env.OWNCHAT_HEADER_PARAMS_COUNT || "0";
  let headerParameters: Array<{ type: string; text: string }> = [];

  if (headerParamCount === "1") {
    headerParameters = [{ type: "text", text: data.name }];
  }

  const bodyParamCount = process.env.OWNCHAT_BODY_PARAMS_COUNT || "0";
  let parameters: Array<{ type: string; text: string }> = [];

  if (bodyParamCount === "1" || bodyParamCount === "name") {
    parameters = [{ type: "text", text: data.name }];
  } else if (bodyParamCount === "2") {
    parameters = [
      { type: "text", text: data.name },
      { type: "text", text: `${data.eventDate} at ${data.eventTime}` },
    ];
  } else if (bodyParamCount === "4") {
    parameters = [
      { type: "text", text: data.name },
      { type: "text", text: data.bookingId },
      { type: "text", text: data.eventDate },
      { type: "text", text: data.eventTime },
    ];
  } else {

    parameters = [];
  }

  try {
    const buttonUrlParam =
      process.env.OWNCHAT_BUTTON_URL_PARAM || "";

    const components: Array<Record<string, unknown>> = [];

    if (headerParameters.length > 0) {
      components.push({
        type: "header",
        parameters: headerParameters,
      });
    }

    if (parameters.length > 0) {
      components.push({
        type: "body",
        parameters,
      });
    }

    if (buttonUrlParam) {
      components.push({
        type: "button",
        sub_type: "url",
        index: "0",
        parameters: [
          {
            type: "text",
            text: buttonUrlParam,
          },
        ],
      });
    }

    const payload: Record<string, unknown> = {
      messaging_product: "whatsapp",
      recipient_type: "individual",
      recipient_name: data.name,
      to: formattedPhone,
      type: "template",
      template: {
        name: templateName,
        language: {
          code: process.env.OWNCHAT_TEMPLATE_LANG || "en_US",
        },
        components,
      },
    };

    console.log(
      `[OwnChat] Sending template '${templateName}' to ${formattedPhone} — header params: ${headerParameters.length}, body params: ${parameters.length}`
    );

    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "OWNCHAT-API-KEY": apiKey,
        "OWNCHAT-API-SECRET": apiSecret || "",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.error("[OwnChat] API error:", response.status, errorBody);
      return {
        success: false,
        error: `OwnChat API returned ${response.status}`,
      };
    }

    const result = await response.json();
    console.log("[OwnChat] WhatsApp message sent successfully:", result);
    return { success: true };
  } catch (error) {
    console.error("[OwnChat] Failed to send WhatsApp notification:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

export interface OwnChatWebhookData {

  name: string;

  age?: string | number;

  location?: string;

  phone: string;

  email?: string;

  occupation?: string;
  profession?: string;

  registerId?: string;
  bookingId?: string;

  paymentId?: string;

  eventDate?: string;
  masterclassDate?: string;

  eventTime?: string;
  masterclassTime?: string;

  whatsappCommunityUrl?: string;

  registeredAt?: string;

  status: "registered" | "dropped" | string;
}

const DEFAULT_OWNCHAT_WEBHOOK_URL =
  "https://api.ownchat.app/apps/6aaccd43511b03849684c9e1/events/6aaccd43511b03849684c9e2";

export async function sendToOwnChatWebhook(
  data: OwnChatWebhookData,
  customWebhookUrl?: string
): Promise<{ success: boolean; error?: string }> {
  const webhookUrl = (
    customWebhookUrl ||
    process.env.OWNCHAT_WEBHOOK_URL ||
    DEFAULT_OWNCHAT_WEBHOOK_URL
  ).trim();

  const formattedPhone = normalizeWhatsAppPhone(data.phone || "");

  const occupation = data.occupation || data.profession || "";
  const registerId = data.registerId || data.bookingId || "";
  const paymentId = data.paymentId || "";
  const whatsappCommunityUrl =
    data.whatsappCommunityUrl ||
    process.env.NEXT_PUBLIC_WHATSAPP_COMMUNITY_URL ||
    WEBINAR_CONFIG.whatsappCommunityUrl ||
    "";

  let masterclassDateTime = "23 Sep 2026, 7:00 PM";
  let masterclassDateTimeISO: string = WEBINAR_CONFIG.eventDateISO || "";
  try {
    const isoSource =
      data.masterclassDate ||
      data.eventDate ||
      WEBINAR_CONFIG.eventStartIST ||
      WEBINAR_CONFIG.eventDateISO;
    const d = new Date(isoSource);
    if (!isNaN(d.getTime())) {
      masterclassDateTimeISO = d.toISOString();
      const day = d.toLocaleDateString("en-US", { timeZone: "Asia/Kolkata", day: "numeric" });
      const month = d.toLocaleDateString("en-US", { timeZone: "Asia/Kolkata", month: "short" });
      const year = d.toLocaleDateString("en-US", { timeZone: "Asia/Kolkata", year: "numeric" });
      const time = d
        .toLocaleTimeString("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        })
        .toUpperCase();
      masterclassDateTime = `${day} ${month} ${year}, ${time}`;
    }
  } catch {
    const startTime = (WEBINAR_CONFIG.eventTime || "7:00 PM").split(/[–-]/)[0].trim();
    const cleanDate = (WEBINAR_CONFIG.eventDate || "Sep 23, 2026")
      .replace(/^(Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday),\s*/i, "");
    const dateMatch = cleanDate.match(/^([A-Za-z]+)\s+(\d+),\s*(\d+)$/);
    if (dateMatch) {
      masterclassDateTime = `${dateMatch[2]} ${dateMatch[1]} ${dateMatch[3]}, ${startTime}`;
    } else {
      masterclassDateTime = `${cleanDate}, ${startTime}`;
    }
  }

  const now = new Date();
  let timestamp = now.toISOString();
  if (data.registeredAt) {
    try {
      timestamp = new Date(data.registeredAt).toISOString();
    } catch {
      timestamp = now.toISOString();
    }
  }

  const payload = {
    "Name": data.name || "",
    "Age": data.age !== undefined && data.age !== null ? String(data.age) : "",
    "Location": data.location || "",
    "Occupation": occupation,
    "Mobile": String(formattedPhone || ""),
    "Email Id": data.email || "",
    "Register Id": registerId,
    "Payment Id": paymentId,
    "Masterclass DateTime": masterclassDateTime,
    "Masterclass DateTime ISO": masterclassDateTimeISO,
    "Registered At": timestamp,
    "WhatsApp Community Link": whatsappCommunityUrl,
    "Status": String(data.status || "").toUpperCase(),
  };

  try {
    console.log(
      `[OwnChat Webhook] Sending [${data.status.toUpperCase()}] for ${data.name} (${formattedPhone}) to ${webhookUrl}`
    );

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => "");
      console.error(
        `[OwnChat Webhook] HTTP ${response.status} error:`,
        errorText
      );
      return {
        success: false,
        error: `Webhook returned HTTP ${response.status}`,
      };
    }

    const responseText = await response.text().catch(() => "OK");
    console.log(
      `[OwnChat Webhook] Successfully sent ${data.status} data for ${data.name}:`,
      responseText
    );
    return { success: true };
  } catch (error) {
    console.error("[OwnChat Webhook] Failed to deliver webhook:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

export async function sendToOwnChatFreeWebhook(
  data: OwnChatWebhookData
): Promise<{ success: boolean; error?: string }> {
  const freeUrl =
    process.env.OWNCHAT_FREE_WEBHOOK_URL ||
    process.env.OWNCHAT_WEBHOOK_URL ||
    DEFAULT_OWNCHAT_WEBHOOK_URL;
  return sendToOwnChatWebhook(data, freeUrl);
}

export async function sendToOwnChatPaidWebhook(
  data: OwnChatWebhookData
): Promise<{ success: boolean; error?: string }> {
  const paidUrl =
    process.env.OWNCHAT_PAID_WEBHOOK_URL ||
    process.env.OWNCHAT_WEBHOOK_URL ||
    DEFAULT_OWNCHAT_WEBHOOK_URL;
  return sendToOwnChatWebhook(data, paidUrl);
}

export interface MorningExpertSessionPayload {

  phone: string;

  name?: string;

  sessionData?: {
    date: string;
    challenge?: string;
    activity?: string;
    mindsetNugget?: string;
    sessionBy?: string;
    expertId?: string;
    notification6PM?: string;
    notification9PM?: string;
    rowIndex?: number;
    rawRow?: Record<string, string>;
  };

  challengeData?: {
    date: string;
    challenge?: string;
    activity?: string;
    mindsetNugget?: string;
    sessionBy?: string;
    expertId?: string;
    notification6PM?: string;
    notification9PM?: string;
    rowIndex?: number;
    rawRow?: Record<string, string>;
  };

  templateName?: string;

  templateLang?: string;

  notificationType?: "6pm" | "9pm" | "custom" | string;

  customParameters?: string[];

  headerParameters?: string[];

  buttonUrlParam?: string;
}

export type ChallengeWhatsAppPayload = MorningExpertSessionPayload;

const DEFAULT_EXPERT_SESSION_TEMPLATE_NAME = "experts_morning_session_reminder";
const DEFAULT_CHALLENGE_TEMPLATE_NAME = DEFAULT_EXPERT_SESSION_TEMPLATE_NAME;

export async function sendMorningExpertSessionNotification(
  payload: MorningExpertSessionPayload
): Promise<{ success: boolean; result?: unknown; error?: string; payloadSent?: unknown }> {
  const apiKey = process.env.OWNCHAT_API_KEY;
  const apiSecret = process.env.OWNCHAT_API_SECRET;
  const templateName =
    payload.templateName ||
    process.env.OWNCHAT_EXPERT_SESSION_TEMPLATE_NAME ||
    process.env.OWNCHAT_CHALLENGE_TEMPLATE_NAME ||
    DEFAULT_EXPERT_SESSION_TEMPLATE_NAME;

  const apiUrl =
    process.env.OWNCHAT_API_URL ||
    "https://api.ownchat.app/apis/v1/chat/send-message";

  if (
    !apiKey ||
    !templateName ||
    apiKey.includes("your_ownchat_api") ||
    templateName.includes("your_approved_template")
  ) {
    console.warn(
      "[OwnChat Morning Session] Missing API key or template name — skipping WhatsApp notification"
    );
    return {
      success: false,
      error: "Missing or placeholder OwnChat API key or template name",
    };
  }

  const rawPhone = payload.phone.replace(/\D/g, "").slice(-10);
  if (!rawPhone || rawPhone.length < 10) {
    return { success: false, error: `Invalid recipient phone number: ${payload.phone}` };
  }
  const formattedPhone = `91${rawPhone}`;
  const recipientName = payload.name?.trim() || "Expert";

  const sessionData = payload.sessionData || payload.challengeData || {
    date: "",
    challenge: "",
    activity: "",
    mindsetNugget: "",
    sessionBy: "",
    expertId: "",
    notification6PM: "",
    notification9PM: "",
  };
  const { notificationType } = payload;

  let headerParams: Array<{ type: string; text: string }> = [];
  if (payload.headerParameters && payload.headerParameters.length > 0) {
    headerParams = payload.headerParameters.map((t) => ({ type: "text", text: String(t || "") }));
  } else if (process.env.OWNCHAT_EXPERT_SESSION_HEADER_COUNT === "1") {
    headerParams = [{ type: "text", text: recipientName }];
  }

  let bodyParamTexts: string[] = [];

  if (payload.customParameters && payload.customParameters.length > 0) {
    bodyParamTexts = payload.customParameters;
  } else {

    bodyParamTexts = [
      recipientName,
      sessionData.challenge?.trim() || "N/A",
      sessionData.activity?.trim() || "N/A",
      sessionData.mindsetNugget?.trim() || "N/A",
    ];
  }

  const bodyParameters = bodyParamTexts.map((text) => {

    const cleaned = String(text !== undefined && text !== null ? text : "")
      .replace(/[\r\n\t]+/g, " ")
      .replace(/ {4,}/g, "   ")
      .trim();
    return {
      type: "text",
      text: cleaned || "N/A",
    };
  });

  const components: Array<Record<string, unknown>> = [];

  if (headerParams.length > 0) {
    components.push({
      type: "header",
      parameters: headerParams,
    });
  }

  if (bodyParameters.length > 0) {
    components.push({
      type: "body",
      parameters: bodyParameters,
    });
  }

  const buttonUrl = payload.buttonUrlParam || process.env.OWNCHAT_BUTTON_URL_PARAM;
  if (buttonUrl) {
    components.push({
      type: "button",
      sub_type: "url",
      index: "0",
      parameters: [
        {
          type: "text",
          text: buttonUrl,
        },
      ],
    });
  }

  const requestBody = {
    messaging_product: "whatsapp",
    recipient_type: "individual",
    recipient_name: recipientName,
    to: formattedPhone,
    type: "template",
    template: {
      name: templateName,
      language: {
        code: payload.templateLang || process.env.OWNCHAT_TEMPLATE_LANG || "en_US",
      },
      components,
    },
  };

  try {
    console.log(
      `[OwnChat Morning Session] Sending template '${templateName}' to ${formattedPhone} (${recipientName}) with ${bodyParameters.length} vars`
    );

    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "OWNCHAT-API-KEY": apiKey,
        "OWNCHAT-API-SECRET": apiSecret || "",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.error("[OwnChat Morning Session] API error:", response.status, errorBody);
      return {
        success: false,
        error: `OwnChat API returned ${response.status}: ${errorBody}`,
        payloadSent: requestBody,
      };
    }

    const result = await response.json();
    console.log(`[OwnChat Morning Session] Success response for ${formattedPhone}:`, result);
    return { success: true, result, payloadSent: requestBody };
  } catch (error) {
    console.error("[OwnChat Morning Session] Network / API error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
      payloadSent: requestBody,
    };
  }
}

export const sendChallengeWhatsAppNotification = sendMorningExpertSessionNotification;

export function formatISTDateTime(dateSource?: Date | string | number): string {
  try {
    const d = dateSource ? new Date(dateSource) : new Date();
    const validDate = isNaN(d.getTime()) ? new Date() : d;

    const parts = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).formatToParts(validDate);

    const day = parts.find((p) => p.type === "day")?.value || "";
    const month = parts.find((p) => p.type === "month")?.value || "";
    const year = parts.find((p) => p.type === "year")?.value || "";
    const hour = parts.find((p) => p.type === "hour")?.value || "";
    const minute = parts.find((p) => p.type === "minute")?.value || "";
    const dayPeriod = (parts.find((p) => p.type === "dayPeriod")?.value || "PM").toUpperCase();

    return `${day}-${month}-${year} ${hour}:${minute} ${dayPeriod}`;
  } catch {
    const now = new Date();
    return `${now.getDate().toString().padStart(2, "0")}-${(now.getMonth() + 1).toString().padStart(2, "0")}-${now.getFullYear()} ${now.toLocaleTimeString("en-US", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: true })}`;
  }
}

export function getNotifyTeamNumbers(): string[] {
  const configList = (((WEBINAR_CONFIG as unknown) as Record<string, unknown>).notifyTeam || []) as readonly string[];
  const envList = (
    process.env.NOTIFY_TEAM_NUMBERS ||
    process.env.OWNCHAT_NOTIFY_TEAM_NUMBERS ||
    ""
  )
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const combined = [...configList, ...envList];
  const uniqueNumbers = Array.from(
    new Set(
      combined
        .map((p) => String(p || "").replace(/\D/g, ""))
        .filter((p) => p.length >= 10)
        .map((p) => (p.length === 10 ? `91${p}` : p))
    )
  );

  return uniqueNumbers;
}

const recentDispatches = new Map<string, number>();
const DEDUPE_TTL_MS = 5 * 60 * 1000;

export function shouldSkipDuplicateNotification(templateName: string, phone: string, dedupeKey?: string): boolean {
  if (!dedupeKey || !dedupeKey.trim()) return false;
  const cleanPhone = phone.replace(/\D/g, "").slice(-10);
  const cleanKey = dedupeKey.trim();
  const cacheKey = `${templateName}:${cleanPhone}:${cleanKey}`;
  const now = Date.now();
  const lastSent = recentDispatches.get(cacheKey);

  if (lastSent && now - lastSent < DEDUPE_TTL_MS) {
    return true;
  }

  recentDispatches.set(cacheKey, now);

  if (recentDispatches.size > 2000) {
    for (const [k, time] of recentDispatches.entries()) {
      if (now - time > DEDUPE_TTL_MS * 2) {
        recentDispatches.delete(k);
      }
    }
  }

  return false;
}

export async function sendOwnChatRawTemplate(options: {
  phone: string;
  recipientName?: string;
  templateName: string;
  templateLang?: string;
  category?: string;
  bodyParameters: string[];
  headerParameters?: string[];
  buttonUrlParam?: string;
  dedupeKey?: string;
  logTag?: string;
}): Promise<{ success: boolean; result?: unknown; error?: string; payloadSent?: unknown }> {
  const apiKey = process.env.OWNCHAT_API_KEY;
  const apiSecret = process.env.OWNCHAT_API_SECRET;
  const templateName = options.templateName;
  const logTag = options.logTag || "[OwnChat]";

  const apiUrl =
    process.env.OWNCHAT_API_URL ||
    "https://api.ownchat.app/apis/v1/chat/send-message";

  if (
    !apiKey ||
    !templateName ||
    apiKey.includes("your_ownchat_api") ||
    templateName.includes("your_approved_template")
  ) {
    console.warn(
      `${logTag} Missing API key or template name — skipping WhatsApp notification`
    );
    return {
      success: false,
      error: "Missing or placeholder OwnChat API key or template name",
    };
  }

  const trimmedOptPhone = (options.phone || "").trim();
  const rawPhone = trimmedOptPhone.replace(/\D/g, "");
  if (!rawPhone || rawPhone.length < 6) {
    return { success: false, error: `Invalid recipient phone number: ${options.phone}` };
  }
  const formattedPhone = normalizeWhatsAppPhone(trimmedOptPhone);
  const recipientName = (options.recipientName || "").trim() || "Participant";

  if (options.dedupeKey && shouldSkipDuplicateNotification(templateName, formattedPhone, options.dedupeKey)) {
    console.log(
      `${logTag} Skipped duplicate dispatch of '${templateName}' to ${formattedPhone} (Dedupe Key: '${options.dedupeKey}' already sent)`
    );
    return { success: true, result: { status: "duplicate_skipped", dedupeKey: options.dedupeKey } };
  }

  let headerComponents: Array<{ type: string; text: string }> = [];
  if (options.headerParameters && options.headerParameters.length > 0) {
    headerComponents = options.headerParameters.map((t) => ({ type: "text", text: String(t ?? "") }));
  }

  const bodyComponents = (options.bodyParameters || []).map((t) => ({
    type: "text",
    text: String(t !== undefined && t !== null ? t : ""),
  }));

  const components: Array<Record<string, unknown>> = [];
  if (headerComponents.length > 0) {
    components.push({ type: "header", parameters: headerComponents });
  }
  if (bodyComponents.length > 0) {
    components.push({ type: "body", parameters: bodyComponents });
  }
  if (options.buttonUrlParam) {
    components.push({
      type: "button",
      sub_type: "url",
      index: "0",
      parameters: [{ type: "text", text: options.buttonUrlParam }],
    });
  }

  const primaryLang =
    options.templateLang ||
    process.env.OWNCHAT_TEMPLATE_LANG ||
    "en_US";

  const languagesToTry = [primaryLang];
  if (primaryLang === "en_US") {
    languagesToTry.push("en", "en_GB");
  } else if (primaryLang === "en") {
    languagesToTry.push("en_US", "en_GB");
  }

  let lastError = "";
  let lastStatus = 0;
  let lastRequestBody: unknown = null;

  for (const lang of languagesToTry) {
    const requestBody = {
      messaging_product: "whatsapp",
      recipient_type: "individual",
      recipient_name: recipientName,
      to: formattedPhone,
      type: "template",
      template: {
        name: templateName,
        language: { code: lang },
        components,
      },
    };
    lastRequestBody = requestBody;

    try {
      console.log(
        `${logTag} Sending template '${templateName}' (lang: '${lang}') to ${formattedPhone} with ${bodyComponents.length} vars: [${options.bodyParameters.join(", ")}]`
      );

      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "OWNCHAT-API-KEY": apiKey,
          "OWNCHAT-API-SECRET": apiSecret || "",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      if (response.ok) {
        const result = await response.json().catch(() => ({}));
        console.log(`${logTag} Success response (lang: '${lang}') for ${formattedPhone}:`, result);
        return { success: true, result, payloadSent: requestBody };
      }

      const errorBody = await response.text();
      lastError = errorBody;
      lastStatus = response.status;
      console.warn(`${logTag} API returned ${response.status} with lang '${lang}':`, errorBody);

      if (!errorBody.includes("category") && !errorBody.includes("null") && !errorBody.includes("not found")) {
        break;
      }
    } catch (error) {
      lastError = error instanceof Error ? error.message : "Unknown error";
      console.error(`${logTag} Network error for lang '${lang}':`, error);
      break;
    }
  }

  return {
    success: false,
    error: `OwnChat API returned ${lastStatus}: ${lastError}. (Please check template name '${templateName}' and language in OwnChat dashboard)`,
    payloadSent: lastRequestBody,
  };
}

export const TEMPLATE_L1_USER_SUCCESS = "l1_registration_success";
const getDefaultL1FeeStr = () => String(WEBINAR_CONFIG.l1ProgramFee || 1499);

export interface L1RegistrationSuccessPayload {

  phone: string;

  name: string;

  paymentId: string;

  amount?: string | number;

  supportContact?: string;

  orderId?: string;
  bookingId?: string;

  contact?: string;

  paidAt?: string;

  templateName?: string;

  templateLang?: string;

  customParameters?: string[];

  headerParameters?: string[];

  buttonUrlParam?: string;
}

export async function sendL1RegistrationSuccessNotification(
  payload: L1RegistrationSuccessPayload
): Promise<{ success: boolean; result?: unknown; error?: string; payloadSent?: unknown }> {
  const templateName = payload.templateName || TEMPLATE_L1_USER_SUCCESS;
  const recipientName = (payload.name || "").trim() || "Participant";
  const paymentId = payload.paymentId || "N/A";
  const fallbackFee = getDefaultL1FeeStr();
  const amountVal =
    payload.amount !== undefined && payload.amount !== null
      ? String(payload.amount).replace(/[^0-9]/g, "") || fallbackFee
      : fallbackFee;
  const supportContact =
    payload.supportContact ||
    process.env.OWNCHAT_L1_SUPPORT_CONTACT ||
    process.env.OWNCHAT_SUPPORT_CONTACT ||
    process.env.NEXT_PUBLIC_SUPPORT_PHONE ||
    "+91 80566 53254";

  const bodyParameters =
    payload.customParameters && payload.customParameters.length > 0
      ? payload.customParameters
      : [recipientName, paymentId, amountVal, supportContact];

  return sendOwnChatRawTemplate({
    phone: payload.phone,
    recipientName,
    templateName,
    templateLang: payload.templateLang || "en_US",
    bodyParameters,
    headerParameters: payload.headerParameters,
    buttonUrlParam: payload.buttonUrlParam,
    dedupeKey: payload.orderId || payload.paymentId || payload.bookingId,
    logTag: "[OwnChat L1 User Success]",
  });
}

export const TEMPLATE_L1_USER_DROPPED = "l1_registration_dropped";

export interface L1UserDroppedPayload {

  phone: string;

  name: string;

  orderId?: string;
  bookingId?: string;
  paymentId?: string;

  amount?: string | number;

  resumeUrl?: string;
  paymentUrl?: string;

  supportContact?: string;

  reason?: string;

  templateName?: string;

  templateLang?: string;

  customParameters?: string[];

  headerParameters?: string[];

  buttonUrlParam?: string;
}

export async function sendL1UserDroppedNotification(
  payload: L1UserDroppedPayload
): Promise<{ success: boolean; result?: unknown; error?: string; payloadSent?: unknown }> {
  const templateName =
    payload.templateName ||
    process.env.OWNCHAT_L1_DROPPED_TEMPLATE_NAME ||
    TEMPLATE_L1_USER_DROPPED;

  const recipientName = (payload.name || "").trim() || "Participant";
  const fallbackFee = getDefaultL1FeeStr();
  const rawAmount =
    payload.amount !== undefined && payload.amount !== null
      ? String(payload.amount).replace(/[^0-9]/g, "") || fallbackFee
      : fallbackFee;
  const orderId = payload.orderId || payload.bookingId || "L1";
  const resumeLink = payload.resumeUrl || payload.paymentUrl || "https://webinar.healtheazy.co.in/21-days-revival-program";
  const supportContact =
    payload.supportContact ||
    process.env.OWNCHAT_L1_SUPPORT_CONTACT ||
    process.env.OWNCHAT_SUPPORT_CONTACT ||
    process.env.NEXT_PUBLIC_SUPPORT_PHONE ||
    "+91 80566 53254";

  const paramCount = process.env.OWNCHAT_L1_DROPPED_PARAMS_COUNT || "4";
  let bodyParameters: string[] = [];

  if (payload.customParameters && payload.customParameters.length > 0) {
    bodyParameters = payload.customParameters;
  } else if (paramCount === "1") {
    bodyParameters = [recipientName];
  } else if (paramCount === "2") {
    bodyParameters = [recipientName, resumeLink];
  } else if (paramCount === "3") {
    bodyParameters = [recipientName, resumeLink, supportContact];
  } else {

    bodyParameters = [recipientName, orderId, resumeLink, supportContact];
  }

  return sendOwnChatRawTemplate({
    phone: payload.phone,
    recipientName,
    templateName,
    templateLang: payload.templateLang || process.env.OWNCHAT_L1_DROPPED_TEMPLATE_LANG || "en_US",
    category: "MARKETING",
    bodyParameters,
    headerParameters: payload.headerParameters,
    buttonUrlParam: payload.buttonUrlParam || process.env.OWNCHAT_L1_DROPPED_BUTTON_URL_PARAM,
    dedupeKey: payload.orderId || payload.paymentId || payload.bookingId,
    logTag: "[OwnChat L1 User Dropped]",
  });
}

export const sendL1UserFailedNotification = sendL1UserDroppedNotification;

export const TEMPLATE_L1_TEAM_SUCCESS = "l1_registration_success_notifier";
export const TEMPLATE_L1_TEAM_DROPPED = "l1_registration_dropped_notifier";
export const TEMPLATE_L1_TEAM_FAILED = "l1_registration_failed_notifier";

export interface L1RegistrationSuccessNotifierPayload {

  phone: string;

  name: string;

  contact?: string;

  amount?: string | number;

  paymentId: string;

  paidAt?: string;

  orderId?: string;
  bookingId?: string;

  templateName?: string;

  templateLang?: string;

  customParameters?: string[];

  headerParameters?: string[];

  buttonUrlParam?: string;
}

export async function sendL1RegistrationSuccessNotifier(
  payload: L1RegistrationSuccessNotifierPayload
): Promise<{ success: boolean; result?: unknown; error?: string; payloadSent?: unknown }> {
  const templateName = payload.templateName || TEMPLATE_L1_TEAM_SUCCESS;

  const rawContact = payload.contact || payload.phone || "";
  const cleanContact = rawContact.replace(/\D/g, "").slice(-10);
  const formattedContact = cleanContact ? `+91 ${cleanContact}` : rawContact || "N/A";

  const fallbackFee = getDefaultL1FeeStr();
  const rawAmount =
    payload.amount !== undefined && payload.amount !== null
      ? String(payload.amount).replace(/[^0-9]/g, "") || fallbackFee
      : fallbackFee;

  const paidAt = payload.paidAt || formatISTDateTime();

  const bodyParameters =
    payload.customParameters && payload.customParameters.length > 0
      ? payload.customParameters
      : [
          (payload.name || "").trim() || "Participant",
          formattedContact,
          rawAmount,
          payload.paymentId || "N/A",
          paidAt,
        ];

  return sendOwnChatRawTemplate({
    phone: payload.phone,
    recipientName: payload.name || "Team Member",
    templateName,
    templateLang: payload.templateLang || "en_US",
    bodyParameters,
    headerParameters: payload.headerParameters,
    buttonUrlParam: payload.buttonUrlParam,
    dedupeKey: payload.orderId || payload.paymentId || payload.bookingId,
    logTag: "[OwnChat L1 Team Success Notifier]",
  });
}

export interface L1RegistrationDroppedPayload {

  phone: string;

  name: string;

  contact?: string;

  droppedAt?: string;

  reason?: string;

  orderId?: string;
  bookingId?: string;

  templateName?: string;

  templateLang?: string;

  customParameters?: string[];

  headerParameters?: string[];

  buttonUrlParam?: string;
}

export async function sendL1RegistrationDroppedNotification(
  payload: L1RegistrationDroppedPayload
): Promise<{ success: boolean; result?: unknown; error?: string; payloadSent?: unknown }> {
  const templateName = payload.templateName || TEMPLATE_L1_TEAM_DROPPED;

  const rawContact = payload.contact || payload.phone || "";
  const cleanContact = rawContact.replace(/\D/g, "").slice(-10);
  const formattedContact = cleanContact ? `+91 ${cleanContact}` : rawContact || "N/A";

  const droppedAt = payload.droppedAt || formatISTDateTime();
  const cleanReason = payload.reason?.trim() || "Payment window dismissed before completing transaction";

  const bodyParameters =
    payload.customParameters && payload.customParameters.length > 0
      ? payload.customParameters
      : [
          (payload.name || "").trim() || "Participant",
          formattedContact,
          droppedAt,
          cleanReason,
        ];

  return sendOwnChatRawTemplate({
    phone: payload.phone,
    recipientName: payload.name || "Team Member",
    templateName,
    templateLang: payload.templateLang || "en_US",
    bodyParameters,
    headerParameters: payload.headerParameters,
    buttonUrlParam: payload.buttonUrlParam,
    dedupeKey: payload.orderId || payload.bookingId,
    logTag: "[OwnChat L1 Dropped]",
  });
}

export interface L1RegistrationFailedPayload {

  phone: string;

  name: string;

  contact?: string;

  amount?: string | number;

  time?: string;

  reason?: string;

  orderId?: string;
  paymentId?: string;

  templateName?: string;

  templateLang?: string;

  customParameters?: string[];

  headerParameters?: string[];

  buttonUrlParam?: string;
}

export async function sendL1RegistrationFailedNotification(
  payload: L1RegistrationFailedPayload
): Promise<{ success: boolean; result?: unknown; error?: string; payloadSent?: unknown }> {
  const templateName = payload.templateName || TEMPLATE_L1_TEAM_FAILED;

  const rawContact = payload.contact || payload.phone || "";
  const cleanContact = rawContact.replace(/\D/g, "").slice(-10);
  const formattedContact = cleanContact ? `+91 ${cleanContact}` : rawContact || "N/A";

  const fallbackFee = getDefaultL1FeeStr();
  const rawAmount =
    payload.amount !== undefined && payload.amount !== null
      ? String(payload.amount).replace(/[^0-9]/g, "") || fallbackFee
      : fallbackFee;

  const time = payload.time || formatISTDateTime();
  const cleanReason = payload.reason?.trim() || "Transaction declined or failed by bank";

  const bodyParameters =
    payload.customParameters && payload.customParameters.length > 0
      ? payload.customParameters
      : [
          (payload.name || "").trim() || "Participant",
          formattedContact,
          rawAmount,
          time,
          cleanReason,
        ];

  return sendOwnChatRawTemplate({
    phone: payload.phone,
    recipientName: payload.name || "Team Member",
    templateName,
    templateLang: payload.templateLang || process.env.OWNCHAT_L1_FAILED_TEMPLATE_LANG || "en_US",
    bodyParameters,
    headerParameters: payload.headerParameters,
    buttonUrlParam: payload.buttonUrlParam,
    dedupeKey: payload.orderId || payload.paymentId,
    logTag: "[OwnChat L1 Failed]",
  });
}

export async function notifyTeamL1Success(data: {
  name: string;
  phone: string;
  paymentId: string;
  amount?: string | number;
  paidAt?: string;
  orderId?: string;
}): Promise<{ total: number; sent: number; errors: Array<{ phone: string; error: string }> }> {
  const teamNumbers = getNotifyTeamNumbers();
  if (teamNumbers.length === 0) {
    console.log("[OwnChat Team Notification] No phone numbers configured in WEBINAR_CONFIG.notifyTeam. Skipping team alert.");
    return { total: 0, sent: 0, errors: [] };
  }

  console.log(
    `[OwnChat Team Notification] Broadcasting L1 SUCCESS alert for ${data.name} (+91 ${data.phone}) to ${teamNumbers.length} team number(s)...`
  );

  let sentCount = 0;
  const errors: Array<{ phone: string; error: string }> = [];

  for (const teamPhone of teamNumbers) {
    const res = await sendL1RegistrationSuccessNotifier({
      phone: teamPhone,
      name: data.name,
      contact: data.phone,
      amount: data.amount || WEBINAR_CONFIG.l1ProgramFee || 1499,
      paymentId: data.paymentId,
      paidAt: data.paidAt || formatISTDateTime(),
      orderId: data.orderId,
    });

    if (res.success) {
      sentCount++;
    } else {
      errors.push({ phone: teamPhone, error: res.error || "Unknown error" });
    }

    await new Promise((r) => setTimeout(r, 150));
  }

  return { total: teamNumbers.length, sent: sentCount, errors };
}

export async function notifyTeamL1Dropped(data: {
  name: string;
  phone: string;
  droppedAt?: string;
  reason?: string;
  orderId?: string;
}): Promise<{ total: number; sent: number; errors: Array<{ phone: string; error: string }> }> {
  const teamNumbers = getNotifyTeamNumbers();
  if (teamNumbers.length === 0) {
    console.log("[OwnChat Team Notification] No phone numbers configured in WEBINAR_CONFIG.notifyTeam. Skipping team alert.");
    return { total: 0, sent: 0, errors: [] };
  }

  console.log(
    `[OwnChat Team Notification] Broadcasting L1 DROPPED alert for ${data.name} (+91 ${data.phone}) to ${teamNumbers.length} team number(s)...`
  );

  let sentCount = 0;
  const errors: Array<{ phone: string; error: string }> = [];

  for (const teamPhone of teamNumbers) {
    const res = await sendL1RegistrationDroppedNotification({
      phone: teamPhone,
      name: data.name,
      contact: data.phone,
      droppedAt: data.droppedAt || formatISTDateTime(),
      reason: data.reason || "Payment window dismissed before completing transaction",
      orderId: data.orderId,
    });

    if (res.success) {
      sentCount++;
    } else {
      errors.push({ phone: teamPhone, error: res.error || "Unknown error" });
    }

    await new Promise((r) => setTimeout(r, 150));
  }

  return { total: teamNumbers.length, sent: sentCount, errors };
}

export async function notifyTeamL1Failed(data: {
  name: string;
  phone: string;
  amount?: string | number;
  time?: string;
  reason?: string;
  orderId?: string;
  paymentId?: string;
}): Promise<{ total: number; sent: number; errors: Array<{ phone: string; error: string }> }> {
  const teamNumbers = getNotifyTeamNumbers();
  if (teamNumbers.length === 0) {
    console.log("[OwnChat Team Notification] No phone numbers configured in WEBINAR_CONFIG.notifyTeam. Skipping team alert.");
    return { total: 0, sent: 0, errors: [] };
  }

  console.log(
    `[OwnChat Team Notification] Broadcasting L1 FAILED alert for ${data.name} (+91 ${data.phone}) to ${teamNumbers.length} team number(s)...`
  );

  let sentCount = 0;
  const errors: Array<{ phone: string; error: string }> = [];

  for (const teamPhone of teamNumbers) {
    const res = await sendL1RegistrationFailedNotification({
      phone: teamPhone,
      name: data.name,
      contact: data.phone,
      amount: data.amount || WEBINAR_CONFIG.l1ProgramFee || 1499,
      time: data.time || formatISTDateTime(),
      reason: data.reason || "Transaction declined or failed by bank",
      orderId: data.orderId,
      paymentId: data.paymentId,
    });

    if (res.success) {
      sentCount++;
    } else {
      errors.push({ phone: teamPhone, error: res.error || "Unknown error" });
    }

    await new Promise((r) => setTimeout(r, 150));
  }

  return { total: teamNumbers.length, sent: sentCount, errors };
}

export interface DroppedLeadNotificationPayload {

  phone: string;

  name: string;

  orderId?: string;
  bookingId?: string;

  resumeUrl?: string;

  supportContact?: string;

  status?: string;

  amount?: string | number;

  reason?: string;

  templateName?: string;

  templateLang?: string;

  category?: string;

  buttonUrlParam?: string;

  customParameters?: string[];

  headerParameters?: string[];
}

export async function sendDroppedLeadNotification(
  payload: DroppedLeadNotificationPayload
): Promise<{ success: boolean; result?: unknown; error?: string; payloadSent?: unknown }> {
  const templateName =
    payload.templateName ||
    process.env.OWNCHAT_DROPPED_TEMPLATE_NAME ||
    "dropped";

  const recipientName = (payload.name || "").trim() || "Participant";
  const orderId = payload.orderId || payload.bookingId || "N/A";
  const resumeLink =
    payload.resumeUrl ||
    `${(process.env.SITE_URL || "https://webinar.healtheazy.co.in").replace(/\/+$/, "")}/`;
  const supportContact =
    payload.supportContact ||
    process.env.OWNCHAT_SUPPORT_CONTACT ||
    process.env.NEXT_PUBLIC_SUPPORT_PHONE ||
    "+91 93608 08833";

  const bodyParameters =
    payload.customParameters && payload.customParameters.length > 0
      ? payload.customParameters
      : [recipientName, orderId, resumeLink, supportContact];

  return sendOwnChatRawTemplate({
    phone: payload.phone,
    recipientName,
    templateName,
    templateLang: payload.templateLang || process.env.OWNCHAT_DROPPED_TEMPLATE_LANG || "en_US",
    bodyParameters,
    headerParameters: payload.headerParameters,
    buttonUrlParam: payload.buttonUrlParam || process.env.OWNCHAT_DROPPED_BUTTON_URL_PARAM,
    logTag: "[OwnChat Dropped Lead]",
  });
}

