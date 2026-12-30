import {
  getMorningExpertSessionData,
  updateMorningExpertSessionStatus,
  MorningExpertSessionData,
} from "@/backend/src/utils/googleSheets";
import {
  sendMorningExpertSessionNotification,
} from "@/backend/src/utils/ownchat";
import {
  resolveExpertsFromSheet,
  ExpertInfo,
} from "@/backend/src/config/experts.config";

export const dynamic = "force-dynamic";

const DEFAULT_BEARER_TOKEN = "v05pPmEqZpL7EQWDZJZO4LHfuBZz55QEySn5Dj4bUzU";

/** Helper to delay execution (prevents throttling during multi-expert sends) */
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Resolves notification type: if not explicitly provided, auto-detects based on current IST time.
 *   - 17:00 – 19:59 IST → "6pm"
 *   - 20:00 – 23:59 IST → "9pm"
 *   - Other times → "6pm" (default evening reminder)
 */
function resolveNotificationType(typeParam?: string | null): string {
  if (typeParam && typeParam.trim()) {
    return typeParam.trim().toLowerCase();
  }
  try {
    const now = new Date();
    const istHourStr = now.toLocaleTimeString("en-US", {
      timeZone: "Asia/Kolkata",
      hour: "numeric",
      hour12: false,
    });
    const istHour = parseInt(istHourStr, 10);
    if (istHour >= 17 && istHour <= 19) {
      return "6pm";
    }
    if (istHour >= 20 && istHour <= 23) {
      return "9pm";
    }
  } catch {
    // Ignore timezone conversion errors
  }
  return "6pm";
}

interface ProcessRowsOptions {
  spreadsheetId?: string;
  tabName?: string;
  matchedRows: MorningExpertSessionData[];
  notificationType: string;
  isForce?: boolean;
  templateName?: string;
  templateLang?: string;
  buttonUrlParam?: string;
  customParameters?: any;
  headerParameters?: any;
}

/**
 * Iterates through all matched session rows for the target date.
 * Each row has its own session content, challenge, activity, and assigned expert(s).
 * Sends reminders to assigned experts for each row and updates Google Sheet per row.
 */
async function processAllMatchedSessionRows(opts: ProcessRowsOptions) {
  const {
    spreadsheetId,
    tabName,
    matchedRows,
    notificationType,
    isForce,
    templateName,
    templateLang,
    buttonUrlParam,
    customParameters,
    headerParameters,
  } = opts;

  console.log(
    `[Morning Expert Session API] Processing ${matchedRows.length} matched row(s) [${notificationType.toUpperCase()}]`
  );

  const rowResults: Array<{
    rowIndex: number;
    sessionDate: string;
    challenge: string;
    activity: string;
    mindsetNugget: string;
    sessionBy: string;
    expertId: string;
    skipped: boolean;
    skipReason?: string;
    expertCount: number;
    dispatches: Array<{
      expertId: string;
      name: string;
      phone: string;
      role?: string;
      success: boolean;
      error?: string;
    }>;
    sheetStatusUpdate?: any;
  }> = [];

  let totalDispatched = 0;
  let totalSuccess = 0;

  for (const row of matchedRows) {
    // Per-row deduplication check
    const isAlreadySent =
      (notificationType === "6pm" || notificationType.includes("6"))
        ? row.status6PM === true
        : (notificationType === "9pm" || notificationType.includes("9"))
        ? row.status9PM === true
        : false;

    if (!isForce && isAlreadySent) {
      console.log(
        `[Morning Expert Session API] Row ${row.rowIndex} (${row.date} - ${row.challenge}) already marked TRUE for ${notificationType}. Skipping.`
      );
      rowResults.push({
        rowIndex: row.rowIndex,
        sessionDate: row.date,
        challenge: row.challenge,
        activity: row.activity,
        mindsetNugget: row.mindsetNugget,
        sessionBy: row.sessionBy,
        expertId: row.expertId,
        skipped: true,
        skipReason: `${notificationType.toUpperCase()} reminder already marked TRUE in Google Sheet. (Pass force=true to bypass)`,
        expertCount: 0,
        dispatches: [],
      });
      continue;
    }

    const rowExperts: ExpertInfo[] = resolveExpertsFromSheet(row.expertId);
    if (rowExperts.length === 0) {
      console.log(
        `[Morning Expert Session API] Row ${row.rowIndex} has no valid experts assigned (raw: '${row.expertId}'). Skipping.`
      );
      rowResults.push({
        rowIndex: row.rowIndex,
        sessionDate: row.date,
        challenge: row.challenge,
        activity: row.activity,
        mindsetNugget: row.mindsetNugget,
        sessionBy: row.sessionBy,
        expertId: row.expertId,
        skipped: true,
        skipReason: `No valid expert assigned in 'Expert Id' column (value: '${row.expertId}').`,
        expertCount: 0,
        dispatches: [],
      });
      continue;
    }

    console.log(
      `[Morning Expert Session Dispatch] Row ${row.rowIndex}: Sending to ${rowExperts.length} expert(s) for '${row.challenge}'...`
    );

    const dispatches: Array<{
      expertId: string;
      name: string;
      phone: string;
      role?: string;
      success: boolean;
      error?: string;
    }> = [];

    for (const expert of rowExperts) {
      const sendRes = await sendMorningExpertSessionNotification({
        phone: expert.phone,
        name: expert.name,
        sessionData: row,
        templateName,
        templateLang,
        notificationType,
        buttonUrlParam,
        customParameters,
        headerParameters,
      });

      totalDispatched++;
      if (sendRes.success) {
        totalSuccess++;
      }

      dispatches.push({
        expertId: expert.id,
        name: expert.name,
        phone: expert.phone,
        role: expert.role,
        success: sendRes.success,
        error: sendRes.error,
      });

      await sleep(150);
    }

    // Update Google Sheet status for this specific row
    const anyExpertSent = dispatches.some((d) => d.success);
    let sheetUpdateResult = null;
    if (anyExpertSent) {
      sheetUpdateResult = await updateMorningExpertSessionStatus({
        spreadsheetId,
        tabName,
        rowIndex: row.rowIndex,
        notificationType,
        status: true,
      });
    }

    rowResults.push({
      rowIndex: row.rowIndex,
      sessionDate: row.date,
      challenge: row.challenge,
      activity: row.activity,
      mindsetNugget: row.mindsetNugget,
      sessionBy: row.sessionBy,
      expertId: row.expertId,
      skipped: false,
      expertCount: rowExperts.length,
      dispatches,
      sheetStatusUpdate: sheetUpdateResult,
    });
  }

  const allSkipped = rowResults.length > 0 && rowResults.every((r) => r.skipped);
  const anySuccess = totalSuccess > 0;

  return {
    success: anySuccess || allSkipped,
    totalDispatched,
    totalSuccess,
    allSkipped,
    rowResults,
  };
}

/**
 * GET /api/send-morning-expert-session
 *
 * Flow:
 *   - Triggered at 6 PM & 9 PM IST daily via Cron/Automation.
 *   - Reads TOMORROW's session rows (T + 1 day in IST) from the Capitalized Month Tab in Google Sheets.
 *   - If multiple rows exist on the same date (different sessions/experts), ALL rows are triggered!
 *   - Identifies the assigned Expert(s) for each row from the 'Expert Id' column.
 *   - Sends WhatsApp template reminder exclusively to those assigned experts (No participants).
 *   - Marks '6 PM Sent' or '9 PM Sent' as TRUE per row in Google Sheets.
 *
 * Query Parameters:
 *   - ?date=2026-09-22 (Target session date, defaults to TOMORROW)
 *   - ?tab=September (Google Sheet tab name, auto-detects month if omitted)
 *   - ?type=6pm | 9pm (Notification type, auto-detects if omitted)
 *   - ?phone=9876543210 (Optional test phone override)
 *   - ?force=true (Bypass deduplication check even if already marked TRUE in sheet)
 *   - ?dryRun=true (Preview matched sheet rows & template variables without sending)
 *   - ?send=true (Execute send to assigned experts)
 */
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const phone = searchParams.get("phone") || searchParams.get("mobile");
    const testName = searchParams.get("name") || "Expert";
    const date = searchParams.get("date") || undefined;
    const day = searchParams.get("day") || undefined;
    const rowStr = searchParams.get("row") || searchParams.get("rowIndex");
    const rowIndex = rowStr ? parseInt(rowStr, 10) : undefined;
    const tabName =
      searchParams.get("tab") ||
      searchParams.get("tabName") ||
      searchParams.get("sheetTab") ||
      undefined;
    const spreadsheetId =
      searchParams.get("sheetId") ||
      searchParams.get("spreadsheetId") ||
      undefined;

    const rawType = searchParams.get("type") || searchParams.get("notificationType");
    const notificationType = resolveNotificationType(rawType);

    // Default to tomorrow (+1 day offset in IST) for 6 PM & 9 PM reminders
    const offsetParam = searchParams.get("offset") || searchParams.get("daysOffset");
    const targetModeParam = searchParams.get("targetDateMode");
    const daysOffset =
      offsetParam !== null
        ? parseInt(offsetParam, 10)
        : targetModeParam === "today"
        ? 0
        : 1; // Default to tomorrow (+1 day)

    const templateName = searchParams.get("template") || searchParams.get("templateName") || undefined;
    const templateLang = searchParams.get("lang") || searchParams.get("templateLang") || undefined;
    const buttonUrlParam = searchParams.get("buttonUrl") || undefined;

    const dryRunParam = searchParams.get("dryRun");
    const isDryRun = dryRunParam === "true" || dryRunParam === "1";
    const forceParam = searchParams.get("force");
    const isForce = forceParam === "true" || forceParam === "1";
    const sendParam = searchParams.get("send") || searchParams.get("action");
    const isExplicitSend = sendParam === "true" || sendParam === "now" || Boolean(phone);

    // 1. Fetch Session Data from Google Sheets
    const sheetResult = await getMorningExpertSessionData({
      spreadsheetId,
      tabName,
      date,
      day,
      rowIndex,
      daysOffset,
    });

    if (!sheetResult.success) {
      return Response.json(
        {
          success: false,
          error: "Failed to read Google Sheet",
          details: sheetResult.error,
          tabName: sheetResult.tabName,
        },
        { status: 500 }
      );
    }

    const matchedRows =
      sheetResult.matchedRows && sheetResult.matchedRows.length > 0
        ? sheetResult.matchedRows
        : sheetResult.matchedRow
        ? [sheetResult.matchedRow]
        : [];

    if (matchedRows.length === 0) {
      return Response.json(
        {
          success: false,
          error: `No session row matched for date '${sheetResult.targetDateQueried || date || "tomorrow"}'.`,
          tabName: sheetResult.tabName,
          queriedTargetDate: sheetResult.targetDateQueried,
          daysOffset,
          availableDatesInSheet: sheetResult.availableDates,
          totalRowsInSheet: sheetResult.allRows.length,
          instructions: "Check if the dates in your Google Sheet match the expected format (DD/MM/YYYY or YYYY-MM-DD).",
        },
        { status: 404 }
      );
    }

    // 2. Default Preview Mode if accessed directly in browser without ?send=true or ?phone=...
    if (!isExplicitSend && !isDryRun && searchParams.size === 0) {
      const rowsPreview = matchedRows.map((row) => {
        const rowExperts = resolveExpertsFromSheet(row.expertId);
        return {
          rowIndex: row.rowIndex,
          date: row.date,
          challenge: row.challenge,
          activity: row.activity,
          mindsetNugget: row.mindsetNugget,
          sessionBy: row.sessionBy,
          expertId: row.expertId,
          matchedExperts: rowExperts,
          deliveryStatusInSheet: {
            "6 PM Notification": row.status6PM,
            "9 PM Notification": row.status9PM,
          },
          templateVariablesPreview: {
            "{{1}} Expert Name": rowExperts[0]?.name || "Doctor / Expert",
            "{{2}} Challenge": row.challenge,
            "{{3}} Activity": row.activity,
            "{{4}} Mindset Nugget": row.mindsetNugget,
          },
          renderedWhatsAppMessage: `Dear ${rowExperts[0]?.name || "Doctor / Expert"}, 😊\nThis is a gentle reminder regarding tomorrow’s session: 📅\n\n🎯 *Challenge*: \n${row.challenge || "[Challenge Title]"}\n\n✍️ *Activity*:\n${row.activity || "[Activity Task]"}\n\n*💡 Mindset Nugget:*\n${row.mindsetNugget || "[Mindset Nugget]"}\n\nLooking forward to an impactful session with you! ✨\n\nRegards,\n*Healtheazy System 🌿*`,
        };
      });

      return Response.json(
        {
          status: "online",
          target: "assigned_experts_only",
          message:
            `Matched ${matchedRows.length} session row(s) for tomorrow. Trigger via cron, add &send=true to dispatch to assigned experts, or &phone=9876543210 for test dispatch.`,
          sheetTab: sheetResult.tabName,
          sessionDate: matchedRows[0].date,
          queriedDate: sheetResult.targetDateQueried,
          daysOffset,
          resolvedNotificationType: notificationType,
          totalMatchedRows: matchedRows.length,
          matchedSessionRows: rowsPreview,
        },
        { status: 200 }
      );
    }

    // 3. Dry-run Mode
    if (isDryRun) {
      const dryRunRows = matchedRows.map((row) => {
        const rowExperts = resolveExpertsFromSheet(row.expertId);
        const isAlreadySent =
          (notificationType === "6pm" || notificationType.includes("6"))
            ? row.status6PM === true
            : (notificationType === "9pm" || notificationType.includes("9"))
            ? row.status9PM === true
            : false;

        return {
          rowIndex: row.rowIndex,
          date: row.date,
          challenge: row.challenge,
          activity: row.activity,
          mindsetNugget: row.mindsetNugget,
          sessionBy: row.sessionBy,
          expertId: row.expertId,
          matchedExperts: rowExperts,
          status6PM: row.status6PM,
          status9PM: row.status9PM,
          willSkipBecauseAlreadySent: !isForce && isAlreadySent,
        };
      });

      return Response.json(
        {
          status: "success",
          mode: "dry_run_only",
          message: phone
            ? `Dry run simulation for test phone: ${phone}`
            : `Dry run simulation for ${matchedRows.length} matched session row(s)`,
          target: phone ? { phone, name: testName } : "assigned_experts_only",
          notificationType,
          sessionDate: matchedRows[0].date,
          templateName:
            templateName ||
            process.env.OWNCHAT_EXPERT_SESSION_TEMPLATE_NAME ||
            "experts_morning_session_reminder",
          totalMatchedRows: matchedRows.length,
          rows: dryRunRows,
        },
        { status: 200 }
      );
    }

    // 4. Test Mode with Single Phone Override (?phone=9876543210)
    if (phone) {
      const targetRow = matchedRows[0];
      const targetExperts = resolveExpertsFromSheet(targetRow.expertId);
      const sendResult = await sendMorningExpertSessionNotification({
        phone,
        name: testName || targetExperts[0]?.name || "Expert",
        sessionData: targetRow,
        templateName,
        templateLang,
        notificationType,
        buttonUrlParam,
      });

      return Response.json(
        {
          success: sendResult.success,
          mode: "single_phone_test",
          recipient: { phone, name: testName },
          rowIndex: targetRow.rowIndex,
          sessionDate: targetRow.date,
          challenge: targetRow.challenge,
          activity: targetRow.activity,
          mindsetNugget: targetRow.mindsetNugget,
          sessionBy: targetRow.sessionBy,
          notificationType,
          result: sendResult.result,
          error: sendResult.error,
        },
        { status: sendResult.success ? 200 : 500 }
      );
    }

    // 5. Multi-Row Expert Dispatch
    const dispatchResult = await processAllMatchedSessionRows({
      spreadsheetId,
      tabName: sheetResult.tabName,
      matchedRows,
      notificationType,
      isForce,
      templateName,
      templateLang,
      buttonUrlParam,
    });

    return Response.json(
      {
        success: dispatchResult.success,
        target: "assigned_experts_only",
        notificationType,
        totalMatchedRows: matchedRows.length,
        totalDispatched: dispatchResult.totalDispatched,
        totalSuccess: dispatchResult.totalSuccess,
        allSkipped: dispatchResult.allSkipped,
        rows: dispatchResult.rowResults,
      },
      { status: dispatchResult.success ? 200 : 500 }
    );
  } catch (error) {
    console.error("[Morning Expert Session API GET] Unexpected error:", error);
    return Response.json(
      {
        success: false,
        error: "Internal server error",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

/**
 * POST /api/send-morning-expert-session
 *
 * Webhook / Cron / Automation Trigger
 * Exclusively sends reminders to assigned Experts for tomorrow's morning sessions.
 * Iterates through all matched rows on the target date.
 *
 * Body JSON (all optional):
 *   {
 *     "date": "2026-09-22",
 *     "notificationType": "6pm" | "9pm",
 *     "force": false,
 *     "dryRun": false,
 *     "phone": "9876543210" // Optional test phone
 *   }
 */
export async function POST(request: Request) {
  try {
    const url = new URL(request.url);
    const authHeader =
      request.headers.get("authorization") ||
      request.headers.get("Authorization") ||
      request.headers.get("x-api-key") ||
      "";

    // Optional Bearer token validation if provided
    const configuredToken =
      process.env.OWNCHAT_WEBHOOK_BEARER_TOKEN || DEFAULT_BEARER_TOKEN;

    if (authHeader) {
      const cleanAuth = authHeader.replace(/^Bearer\s+/i, "").trim();
      if (cleanAuth !== configuredToken) {
        console.warn("[Morning Expert Session API POST] Unauthorized token attempt:", cleanAuth);
        return Response.json({ error: "Unauthorized" }, { status: 401 });
      }
    }

    let body: any = {};
    try {
      body = await request.json();
    } catch {
      body = {};
    }

    const phone =
      body.phone ||
      body.mobile ||
      body.contact ||
      body.whatsapp ||
      url.searchParams.get("phone") ||
      url.searchParams.get("mobile");

    const testName =
      body.name ||
      body.fullName ||
      body.userName ||
      url.searchParams.get("name") ||
      "Expert";

    const date = body.date || url.searchParams.get("date") || undefined;
    const day = body.day || url.searchParams.get("day") || undefined;
    const rowIndex = body.rowIndex || body.row || undefined;
    const tabName =
      body.tabName || body.tab || body.sheetTab || url.searchParams.get("tab") || undefined;
    const spreadsheetId =
      body.spreadsheetId || body.sheetId || url.searchParams.get("sheetId") || undefined;

    const rawType = body.notificationType || body.type || url.searchParams.get("type");
    const notificationType = resolveNotificationType(rawType);

    const offsetParam = body.daysOffset || body.offset || url.searchParams.get("offset");
    const targetModeParam = body.targetDateMode || url.searchParams.get("targetDateMode");
    const daysOffset =
      offsetParam !== undefined && offsetParam !== null
        ? parseInt(String(offsetParam), 10)
        : targetModeParam === "today"
        ? 0
        : 1; // Default to tomorrow (+1 day offset)

    const templateName = body.templateName || body.template || url.searchParams.get("template") || undefined;
    const templateLang = body.templateLang || body.lang || url.searchParams.get("lang") || undefined;
    const customParameters = body.customParameters || body.vars || body.parameters || undefined;
    const headerParameters = body.headerParameters || undefined;
    const buttonUrlParam = body.buttonUrlParam || body.buttonUrl || undefined;

    const isDryRun = body.dryRun === true || url.searchParams.get("dryRun") === "true";
    const isForce = body.force === true || url.searchParams.get("force") === "true";

    // 1. Fetch Session Data from Google Sheets
    const sheetResult = await getMorningExpertSessionData({
      spreadsheetId,
      tabName,
      date,
      day,
      rowIndex,
      daysOffset,
    });

    if (!sheetResult.success) {
      return Response.json(
        {
          success: false,
          error: "Failed to read Google Sheet",
          details: sheetResult.error,
          tabName: sheetResult.tabName,
        },
        { status: 500 }
      );
    }

    const matchedRows =
      sheetResult.matchedRows && sheetResult.matchedRows.length > 0
        ? sheetResult.matchedRows
        : sheetResult.matchedRow
        ? [sheetResult.matchedRow]
        : [];

    if (matchedRows.length === 0) {
      return Response.json(
        {
          success: false,
          error: `No session row matched for date '${sheetResult.targetDateQueried || date || "tomorrow"}'.`,
          tabName: sheetResult.tabName,
          queriedTargetDate: sheetResult.targetDateQueried,
          daysOffset,
          availableDatesInSheet: sheetResult.availableDates,
          totalRowsInSheet: sheetResult.allRows.length,
        },
        { status: 404 }
      );
    }

    // 2. Dry run preview
    if (isDryRun) {
      const dryRunRows = matchedRows.map((row) => {
        const rowExperts = resolveExpertsFromSheet(row.expertId);
        const isAlreadySent =
          (notificationType === "6pm" || notificationType.includes("6"))
            ? row.status6PM === true
            : (notificationType === "9pm" || notificationType.includes("9"))
            ? row.status9PM === true
            : false;

        return {
          rowIndex: row.rowIndex,
          date: row.date,
          challenge: row.challenge,
          activity: row.activity,
          mindsetNugget: row.mindsetNugget,
          sessionBy: row.sessionBy,
          expertId: row.expertId,
          matchedExperts: rowExperts,
          status6PM: row.status6PM,
          status9PM: row.status9PM,
          willSkipBecauseAlreadySent: !isForce && isAlreadySent,
        };
      });

      return Response.json(
        {
          status: "success",
          mode: "dry_run_only",
          message: phone
            ? `Dry run simulation for test phone: ${phone}`
            : `Dry run simulation for ${matchedRows.length} matched session row(s)`,
          target: phone ? { phone, name: testName } : "assigned_experts_only",
          notificationType,
          sessionDate: matchedRows[0].date,
          templateName:
            templateName ||
            process.env.OWNCHAT_EXPERT_SESSION_TEMPLATE_NAME ||
            "experts_morning_session_reminder",
          customParameters: customParameters || null,
          totalMatchedRows: matchedRows.length,
          rows: dryRunRows,
        },
        { status: 200 }
      );
    }

    // 3. Test Single Phone Dispatch
    if (phone) {
      const targetRow = matchedRows[0];
      const targetExperts = resolveExpertsFromSheet(targetRow.expertId);
      const sendResult = await sendMorningExpertSessionNotification({
        phone,
        name: testName || targetExperts[0]?.name || "Expert",
        sessionData: targetRow,
        templateName,
        templateLang,
        notificationType,
        customParameters,
        headerParameters,
        buttonUrlParam,
      });

      return Response.json(
        {
          success: sendResult.success,
          mode: "single_phone_test",
          recipient: { phone, name: testName },
          rowIndex: targetRow.rowIndex,
          sessionDate: targetRow.date,
          challenge: targetRow.challenge,
          activity: targetRow.activity,
          mindsetNugget: targetRow.mindsetNugget,
          sessionBy: targetRow.sessionBy,
          notificationType,
          result: sendResult.result,
          error: sendResult.error,
        },
        { status: sendResult.success ? 200 : 500 }
      );
    }

    // 4. Multi-Row Expert Dispatch
    const dispatchResult = await processAllMatchedSessionRows({
      spreadsheetId,
      tabName: sheetResult.tabName,
      matchedRows,
      notificationType,
      isForce,
      templateName,
      templateLang,
      buttonUrlParam,
      customParameters,
      headerParameters,
    });

    return Response.json(
      {
        success: dispatchResult.success,
        target: "assigned_experts_only",
        notificationType,
        totalMatchedRows: matchedRows.length,
        totalDispatched: dispatchResult.totalDispatched,
        totalSuccess: dispatchResult.totalSuccess,
        allSkipped: dispatchResult.allSkipped,
        rows: dispatchResult.rowResults,
      },
      { status: dispatchResult.success ? 200 : 500 }
    );
  } catch (error) {
    console.error("[Morning Expert Session API POST] Unexpected error:", error);
    return Response.json(
      {
        success: false,
        error: "Internal server error",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
