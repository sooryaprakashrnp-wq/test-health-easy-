import { updateWhatsappTrackerAction } from "@/backend/src/utils/googleSheets";

export const dynamic = "force-dynamic";

/**
 * Helper to extract fields from multiple nested structures or casing formats
 * (e.g. OwnChat webhook payloads, standard JSON, URL search parameters)
 */

function extractPayload(body: any, searchParams?: URLSearchParams) {
  const getVal = (...keys: string[]): string => {
    for (const k of keys) {
      if (body && body[k] !== undefined && body[k] !== null && String(body[k]).trim() !== "") {
        return String(body[k]).trim();
      }
      if (body?.response && body.response[k] !== undefined && body.response[k] !== null && String(body.response[k]).trim() !== "") {
        return String(body.response[k]).trim();
      }
      if (body?.data && body.data[k] !== undefined && body.data[k] !== null && String(body.data[k]).trim() !== "") {
        return String(body.data[k]).trim();
      }
      if (searchParams && searchParams.get(k)) {
        return String(searchParams.get(k)).trim();
      }
    }
    return "";
  };

  const mobile = getVal("mobile", "Mobile", "phone", "Phone", "contact", "Contact", "whatsapp", "phone_number", "phoneNumber");
  const msgId = getVal("msgId", "msg_id", "messageId", "message_id", "wamid", "msgID", "MsgId");
  const action = getVal("action", "Action", "event", "Event", "type", "Type", "cta", "CTA");
  const source = getVal("source", "Source", "source_flow", "campaign", "flow") || "retargeting_campaign";
  const timestamp = getVal("timestamp", "Timestamp", "current_timestamp", "date", "time");
  const name = getVal("name", "Name", "full_name", "fullName", "userName");

  return { mobile, msgId, action, source, timestamp, name };
}

/**
 * GET /api/whatsapp-tracker
 * Health check & direct browser testing endpoint:
 * Example: /api/whatsapp-tracker?mobile=9876543210&action=NEED-HELP
 */
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const { mobile, msgId, action, source, timestamp, name } = extractPayload({}, searchParams);

    if ((mobile || msgId) && action) {
      console.log(`[WhatsApp Tracker API (GET Test)] Processing mobile=${mobile}, msgId=${msgId}, action=${action}`);
      const result = await updateWhatsappTrackerAction({
        mobile,
        msgId,
        action,
        source: source || "Browser_GET_Test",
        timestamp,
        name,
      });

      return Response.json(
        {
          success: true,
          message: "GET test executed successfully",
          result,
        },
        { status: 200 }
      );
    }

    return Response.json(
      {
        status: "online",
        endpoint: "HealthEazy WhatsApp Tracker API",
        sheetId: "1adnOUbvG0rVKyLIJHrXKRHYh4hEnWgCI1p7JkzraPYc",
        targetTab: "Whatsapp Tracker",
        expectedPayload: {
          mobile: "{{response.mobile}}",
          msgId: "{{response.msgId}}",
          action: "NEED-HELP",
          source: "retargeting_campaign",
          timestamp: "{{timestamp}}",
        },
        instructions: "Send POST request from OwnChat flow or test via GET ?mobile=9876543210&action=NEED-HELP",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[WhatsApp Tracker API GET] Error:", error);
    return Response.json(
      { error: "GET processing error", details: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}

/**
 * POST /api/whatsapp-tracker
 * Webhook handler for WhatsApp interactive button clicks & tracker events
 */
export async function POST(request: Request) {
  try {
    const url = new URL(request.url);

    let rawBody: any = {};
    try {
      rawBody = await request.json();
    } catch {
      rawBody = {};
    }

    console.log("[WhatsApp Tracker API] Incoming request headers:", Object.fromEntries(request.headers.entries()));
    console.log("[WhatsApp Tracker API] Incoming request body:", JSON.stringify(rawBody));

    // ── 1. Extract Fields ────────────────────────────────────────────
    let { mobile, msgId, action, source, timestamp, name } = extractPayload(rawBody, url.searchParams);

    // Check if OwnChat template variable was sent un-substituted
    if (mobile && (mobile.includes("{{") || mobile.includes("response."))) {
      console.warn(`[WhatsApp Tracker API] Unsubstituted template variable in mobile: '${mobile}'`);
      return Response.json(
        {
          error: `Unsubstituted OwnChat variable in mobile: '${mobile}'. Please test with an actual phone number or check variable mapping.`,
        },
        { status: 400 }
      );
    }

    if (msgId && (msgId.includes("{{") || msgId.includes("response."))) {
      console.warn(`[WhatsApp Tracker API] Unsubstituted template variable in msgId: '${msgId}', clearing.`);
      msgId = "";
    }

    // Must have an action
    if (!action) {
      console.warn("[WhatsApp Tracker API] Missing action in payload:", rawBody);
      return Response.json(
        {
          error: "Missing required field: 'action'",
          receivedBody: rawBody,
        },
        { status: 400 }
      );
    }

    // Must have at least mobile or msgId to locate the recipient
    if (!mobile && !msgId) {
      console.warn("[WhatsApp Tracker API] Missing both mobile and msgId in payload:", rawBody);
      return Response.json(
        {
          error: "Missing required identifier: provide 'mobile' or 'msgId'",
          receivedBody: rawBody,
        },
        { status: 400 }
      );
    }

    console.log(
      `[WhatsApp Tracker API] Updating Sheet for: Mobile='${mobile || "N/A"}', MsgId='${msgId || "N/A"}', Action='${action}', Source='${source}'`
    );

    // ── 2. Update Google Sheet ("Whatsapp Tracker" tab) ──────────────
    const result = await updateWhatsappTrackerAction({
      mobile,
      msgId,
      action,
      source,
      timestamp,
      name,
    });

    console.log("[WhatsApp Tracker API] Sheet update result:", result);

    if (!result.success) {
      return Response.json(
        {
          success: false,
          error: result.message,
        },
        { status: 500 }
      );
    }

    return Response.json(
      {
        success: true,
        message: result.message,
        action: result.action,
        mobile: mobile || null,
        msgId: msgId || null,
        matchedBy: result.matchedBy,
        targetRow: result.targetRow,
        updatedRange: result.updatedRange,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[WhatsApp Tracker API] Unexpected error:", error);
    return Response.json(
      {
        error: "Failed to process WhatsApp tracker action",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
