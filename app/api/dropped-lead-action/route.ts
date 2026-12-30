import { updateDroppedLeadAction } from "@/backend/src/utils/googleSheets";

export const dynamic = "force-dynamic";

const DEFAULT_BEARER_TOKEN = "v05pPmEqZpL7EQWDZJZO4LHfuBZz55QEySn5Dj4bUzU";

/**
 * Helper to extract fields from any casing or nested structure (OwnChat / Webhook)
 */
function extractLeadPayload(body: any, searchParams?: URLSearchParams) {
  const getVal = (...keys: string[]): string => {
    for (const k of keys) {
      if (body && body[k] !== undefined && body[k] !== null && String(body[k]).trim() !== "") {
        return String(body[k]).trim();
      }
      if (body?.response && body.response[k] !== undefined && body.response[k] !== null) {
        return String(body.response[k]).trim();
      }
      if (body?.data && body.data[k] !== undefined && body.data[k] !== null) {
        return String(body.data[k]).trim();
      }
      if (searchParams && searchParams.get(k)) {
        return String(searchParams.get(k)).trim();
      }
    }
    return "";
  };

  const name = getVal("name", "Name", "full_name", "fullName", "userName");
  const phone = getVal("mobile", "Mobile", "phone", "Phone", "contact", "Contact", "whatsapp", "phone_number", "phoneNumber");
  const action = getVal("action", "Action", "event", "Event", "type", "Type");
  const source = getVal("source", "Source", "source_flow") || "HealthEazy_Masterclass_Dropped_Flow";
  const timestamp = getVal("timestamp", "Timestamp", "current_timestamp", "date");

  return { name, phone, action, source, timestamp };
}

/**
 * GET /api/dropped-lead-action
 * Allows health check & direct browser URL testing with query params:
 * e.g., /api/dropped-lead-action?mobile=9876543210&action=REQUEST_CALLBACK&name=TestUser
 */
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const mobile = searchParams.get("mobile") || searchParams.get("phone");
    const action = searchParams.get("action");
    const name = searchParams.get("name") || "Test Lead";

    if (mobile && action) {
      console.log(`[Dropped Action API (GET Test)] Processing mobile=${mobile}, action=${action}`);
      const result = await updateDroppedLeadAction({
        name,
        phone: mobile,
        action,
        source: "Browser_GET_Test",
      });

      return Response.json(
        {
          status: "success",
          message: "GET test executed successfully",
          result,
        },
        { status: 200 }
      );
    }

    return Response.json(
      {
        status: "online",
        endpoint: "HealthEazy Dropped Lead Action API",
        instructions: "Send POST request from OwnChat flow or test via GET ?mobile=9876543210&action=REQUEST_CALLBACK",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[Dropped Action API GET] Error:", error);
    return Response.json(
      { error: "GET processing error", details: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}

/**
 * POST /api/dropped-lead-action
 * Webhook handler for OwnChat flow events
 */
export async function POST(request: Request) {
  try {
    const url = new URL(request.url);
    const authHeader =
      request.headers.get("authorization") ||
      request.headers.get("Authorization") ||
      request.headers.get("x-api-key") ||
      "";

    let rawBody: any = {};
    try {
      rawBody = await request.json();
    } catch {
      rawBody = {};
    }

    console.log("[Dropped Action API] Incoming request headers:", Object.fromEntries(request.headers.entries()));
    console.log("[Dropped Action API] Incoming request body:", JSON.stringify(rawBody));

    // ── 1. Token Validation (Flexible) ───────────────────────────────
    const expectedToken = (
      process.env.OWNCHAT_WEBHOOK_BEARER_TOKEN || DEFAULT_BEARER_TOKEN
    ).trim();

    const providedToken = (
      authHeader.replace(/^Bearer\s+/i, "").trim() ||
      url.searchParams.get("token") ||
      url.searchParams.get("apiKey") ||
      rawBody?.token ||
      ""
    ).trim();

    // If a token was provided and doesn't match, or in production without token
    if (providedToken && expectedToken && providedToken !== expectedToken) {
      console.warn(`[Dropped Action API] Bearer token mismatch: received='${providedToken}', expected='${expectedToken}'`);
      return Response.json(
        { error: "Unauthorized: Invalid Bearer token" },
        { status: 401 }
      );
    }

    // ── 2. Extract Lead Info ─────────────────────────────────────────
    const { name, phone, action, source, timestamp } = extractLeadPayload(rawBody, url.searchParams);

    // Check if OwnChat template variable was sent raw/unsubstituted
    if (phone.includes("{{") || phone.includes("response.")) {
      console.warn(`[Dropped Action API] Unsubstituted template variable received: '${phone}'`);
      return Response.json(
        {
          error: `Unsubstituted OwnChat variable in phone: '${phone}'. Please check variable mapping in OwnChat flow.`,
        },
        { status: 400 }
      );
    }

    if (!phone) {
      console.warn("[Dropped Action API] Missing phone/mobile in payload:", rawBody);
      return Response.json(
        {
          error: "Missing required field: 'mobile' or 'phone'",
          receivedBody: rawBody,
        },
        { status: 400 }
      );
    }

    const effectiveAction = action || "REQUEST_CALLBACK";

    console.log(
      `[Dropped Action API] Updating Sheet for: Name='${name || "N/A"}', Phone='${phone}', Action='${effectiveAction}', Source='${source}'`
    );

    // ── 3. Update Google Sheets ("Dropped" tab) ──────────────────────
    const result = await updateDroppedLeadAction({
      name,
      phone,
      action: effectiveAction,
      source,
      timestamp,
    });

    console.log("[Dropped Action API] Sheet update result:", result);

    return Response.json(
      {
        success: true,
        message: result.message,
        action: effectiveAction,
        phone,
        updatedRange: result.updatedRange,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[Dropped Action API] Unexpected error:", error);
    return Response.json(
      {
        error: "Failed to process dropped lead action",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
