/**
 * Google Sheets API — Registration Data Logger
 *
 * Appends a new registration row to the configured Google Sheet
 * using Service Account authentication (no OAuth consent needed).
 *
 * Tab 1 ("Success"): Name | Age | Location | Occupation | Mobile No (Whatsapp) | Email Id | Register Id | Payment Id | Registered At
 * Tab 2 ("Dropped"): Name | Age | Location | Occupation | Mobile No (Whatsapp) | Email Id | Payment Id | Dropped At | Reason
 */

import { google } from "googleapis";
import { WEBINAR_CONFIG } from "../../webinar.config";

interface RegistrationData {
  name: string;
  age?: string;
  location?: string;
  phone: string;
  email: string;
  profession?: string;
  bookingId: string;
  paymentId: string;
  campaign?: string;
}

interface DroppedData {
  name: string;
  phone: string;
  email?: string;
  age?: string;
  location?: string;
  profession?: string;
  orderId?: string;
  /** e.g. "modal_dismissed", "payment_failed", "verification_failed" */
  reason: string;
  campaign?: string;
}

export interface DroppedLeadActionData {
  name?: string;
  phone: string;
  action: string;
  source?: string;
  timestamp?: string;
}

/** Helper to convert 0-indexed column number to Sheets letter (0 -> A, 25 -> Z, 26 -> AA) */
function colToLetter(colIndex: number): string {
  let temp = colIndex;
  let letter = "";
  while (temp >= 0) {
    letter = String.fromCharCode((temp % 26) + 65) + letter;
    temp = Math.floor(temp / 26) - 1;
  }
  return letter || "A";
}

/**
 * Create an authenticated Google Sheets client using Service Account credentials
 * stored in environment variables (no JSON file on disk needed).
 */
function getAuthClient() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY;

  if (
    !email ||
    !privateKey ||
    email.includes("your-service-account") ||
    privateKey.includes("YOUR_PRIVATE_KEY_HERE")
  ) {
    return null;
  }

  try {
    let cleanKey = privateKey.trim();
    if (
      (cleanKey.startsWith('"') && cleanKey.endsWith('"')) ||
      (cleanKey.startsWith("'") && cleanKey.endsWith("'"))
    ) {
      cleanKey = cleanKey.slice(1, -1);
    }
    cleanKey = cleanKey.replace(/\\n/g, "\n");

    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: email,
        private_key: cleanKey,
      },
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });

    return auth;
  } catch (err) {
    console.error("[Google Sheets] Failed to initialize auth client:", err);
    return null;
  }
}

const SUCCESS_TAB = "Success";
const DROPPED_TAB = "Dropped";

// In-memory sequential ID tracker to handle rapid concurrent registrations
// without generating duplicate booking IDs before Google Sheets rows are committed.
// Seeded from WEBINAR_CONFIG so prefix and starting sequence always match the active webinar.
let lastAssignedSeq: number = WEBINAR_CONFIG.bookingIdStartSeq;
let lastDetectedPrefix: string = WEBINAR_CONFIG.bookingIdPrefix;

/**
 * Generate the next sequential booking ID by reading the highest existing ID from the Success sheet tab.
 * Format: {prefix}-01, {prefix}-02 … (prefix from WEBINAR_CONFIG.bookingIdPrefix)
 * Always assigns the next ID sequentially following the previous ID in the sheet.
 */
export async function getNextBookingId(options?: {
  spreadsheetId?: string;
  prefix?: string;
  startSeq?: number;
}): Promise<string> {
  const formatId = (prefix: string, seq: number) => {
    const padded = String(seq).padStart(2, "0");
    return `${prefix}-${padded}`;
  };

  const targetPrefix = options?.prefix || WEBINAR_CONFIG.bookingIdPrefix || lastDetectedPrefix;
  const isCustomSheet = options?.spreadsheetId !== undefined || options?.prefix !== undefined;

  try {
    const spreadsheetId =
      options?.spreadsheetId !== undefined ? options.spreadsheetId : WEBINAR_CONFIG.sheetId;
    if (!spreadsheetId) {
      if (isCustomSheet) {
        return formatId(targetPrefix, (options?.startSeq ?? 0) + 1);
      }
      lastAssignedSeq += 1;
      return formatId(lastDetectedPrefix, lastAssignedSeq);
    }

    const auth = getAuthClient();
    if (!auth) {
      if (isCustomSheet) {
        return formatId(targetPrefix, (options?.startSeq ?? 0) + 1);
      }
      lastAssignedSeq += 1;
      return formatId(lastDetectedPrefix, lastAssignedSeq);
    }

    const sheets = google.sheets({ version: "v4", auth });

    // Read header row from Success tab (or Sheet1 fallback) to find the Register Id column index
    let activeTab = SUCCESS_TAB;
    let headers: string[] = [];

    try {
      const headerRes = await sheets.spreadsheets.values.get({
        spreadsheetId,
        range: `${SUCCESS_TAB}!A1:Z1`,
      });
      headers = headerRes.data.values?.[0] ?? [];
    } catch {
      try {
        const headerRes = await sheets.spreadsheets.values.get({
          spreadsheetId,
          range: "Sheet1!A1:Z1",
        });
        headers = headerRes.data.values?.[0] ?? [];
        activeTab = "Sheet1";
      } catch {
        headers = [];
      }
    }

    const first9 = headers.slice(0, 9);
    const regIdColIndex = first9.findIndex((h) => {
      const col = String(h || "").trim().toLowerCase();
      return (
        (col.includes("register") && !col.includes("at") && !col.includes("date") && !col.includes("time")) ||
        col.includes("booking") ||
        col.includes("reg id")
      );
    });
    const colLetter = colToLetter(regIdColIndex !== -1 ? regIdColIndex : 6); // Default col G

    // Read all values in that column (skip header row)
    const colRes = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${activeTab}!${colLetter}2:${colLetter}10000`,
    });
    const rows = colRes.data.values ?? [];

    let maxSeq = options?.startSeq ?? WEBINAR_CONFIG.bookingIdStartSeq ?? 0;
    let foundPrefix = isCustomSheet ? targetPrefix : lastDetectedPrefix;

    for (const row of rows) {
      if (!row || row.length === 0) continue;
      const val = String(row[0] || "").trim().toUpperCase();
      if (!val) continue;
      // Match pattern like NRI-1212-01, HE-1609-20, etc.
      const match = val.match(/^([A-Z]+-\d+)-(\d+)$/i);
      if (match) {
        if (!isCustomSheet) {
          foundPrefix = match[1].toUpperCase();
        }
        const seq = parseInt(match[2], 10);
        if (!isNaN(seq) && seq > maxSeq) {
          maxSeq = seq;
        }
      }
    }

    if (!isCustomSheet && foundPrefix) {
      lastDetectedPrefix = foundPrefix;
    }

    const nextSeq = maxSeq + 1;
    if (!isCustomSheet) {
      lastAssignedSeq = nextSeq;
    }

    const nextId = formatId(isCustomSheet ? targetPrefix : lastDetectedPrefix, nextSeq);
    console.log(`[Google Sheets] Next booking ID: ${nextId} (sheet max: ${maxSeq})`);
    return nextId;
  } catch (err) {
    if (isCustomSheet) {
      const fallbackId = formatId(targetPrefix, (options?.startSeq ?? 0) + 1);
      console.warn("[Google Sheets] getNextBookingId failed, using fallback:", fallbackId, err);
      return fallbackId;
    }
    lastAssignedSeq += 1;
    const fallbackId = formatId(lastDetectedPrefix, lastAssignedSeq);
    console.warn("[Google Sheets] getNextBookingId failed, using fallback:", fallbackId, err);
    return fallbackId;
  }
}

/**
 * Append a registration row to the Google Sheet ("Success" tab).
 *
 * @param data — Registration data to log
 * @param options — Optional target spreadsheetId override (e.g. NRI_CONFIG.sheetId)
 * @returns The updated range string from the Sheets API
 */
export async function appendRegistration(
  data: RegistrationData,
  options?: { spreadsheetId?: string }
): Promise<string> {
  const spreadsheetId =
    options?.spreadsheetId !== undefined ? options.spreadsheetId : WEBINAR_CONFIG.sheetId;
  if (!spreadsheetId) {
    console.warn(
      "[Google Sheets] sheetId not set — skipping registration log"
    );
    return "skipped";
  }

  const auth = getAuthClient();
  if (!auth) {
    console.warn(
      "[Google Sheets] Credentials not configured — skipping registration log"
    );
    return "skipped";
  }

  const sheets = google.sheets({ version: "v4", auth });

  const now = new Date();
  const timestamp = now.toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  });

  // Standard registration columns — strictly written to columns A–J:
  // Col A: Name | Col B: Age | Col C: Location | Col D: Occupation | Col E: Mobile No (Whatsapp) | Col F: Email Id | Col G: Register Id | Col H: Payment Id | Col I: Registered At | Col J: Campaign
  const campaignValue = (data.campaign || "Direct").trim();
  const sheetPhone = data.phone.startsWith("+") ? `'${data.phone}` : data.phone;
  let rowValues = [
    data.name,
    data.age || "",
    data.location || "",
    data.profession || "",
    sheetPhone,
    data.email || "",
    data.bookingId,
    data.paymentId,
    timestamp,
    campaignValue,
  ];

  let activeTab = SUCCESS_TAB;

  try {
    // Dynamically match header columns if a header row exists
    let headerRes;
    try {
      headerRes = await sheets.spreadsheets.values.get({
        spreadsheetId,
        range: `${SUCCESS_TAB}!A1:Z1`,
      });
    } catch {
      headerRes = await sheets.spreadsheets.values.get({
        spreadsheetId,
        range: "Sheet1!A1:Z1",
      });
      activeTab = "Sheet1";
    }

    const allHeaders: string[] = headerRes.data.values?.[0] ?? [];
    console.log(`[Google Sheets] ${activeTab} headers found:`, JSON.stringify(allHeaders));

    if (allHeaders.length > 0) {
      let hasCampaignCol = allHeaders.some((h: string) => {
        const col = String(h || "").trim().toLowerCase();
        return col.includes("campaign") || col.includes("source") || col.includes("utm");
      });

      // If sheet has only 9 columns (A to I) and lacks Campaign column, automatically add "Campaign" to header cell J1
      if (!hasCampaignCol && allHeaders.length === 9) {
        try {
          await sheets.spreadsheets.values.update({
            spreadsheetId,
            range: `${activeTab}!J1`,
            valueInputOption: "USER_ENTERED",
            requestBody: {
              values: [["Campaign"]],
            },
          });
          allHeaders.push("Campaign");
          hasCampaignCol = true;
          console.log(`[Google Sheets] Automatically added 'Campaign' header to ${activeTab}!J1`);
        } catch (hdrErr) {
          console.warn("[Google Sheets] Failed to auto-create Campaign header in J1:", hdrErr);
        }
      }

      // Map columns based on headers found
      const maxCols = Math.max(allHeaders.length, 10);
      const mappedHeaders = allHeaders.slice(0, maxCols);
      rowValues = mappedHeaders.map((h: string) => {
        const col = String(h || "").trim().toLowerCase();
        if (col.includes("name")) return data.name;
        if (col.includes("age")) return data.age || "";
        if (col.includes("location") || col.includes("place") || col.includes("city")) return data.location || "";
        if (col.includes("profess") || col.includes("occupat")) return data.profession || "";
        if (col.includes("phone") || col.includes("mobile") || col.includes("whatsapp") || col.includes("contact")) return sheetPhone;
        if (col.includes("email")) return data.email || "";
        if (col.includes("payment")) return data.paymentId;
        // ⚠️ Date/time check MUST come before "register" check —
        // "Registered At".includes("register") = true, which would wrongly return bookingId
        if (col.includes("date") || col.includes("time") || col.includes("timestamp") || col.includes("created") || col.includes("registered at")) return timestamp;
        if ((col.includes("register") && !col.includes("at")) || col.includes("booking") || col.includes("reg id") || col === "id") return data.bookingId;
        if (col.includes("campaign") || col.includes("source") || col.includes("utm")) return campaignValue;
        return "";
      });

      // If header row had fewer than 10 columns and didn't include campaign, append it
      if (!hasCampaignCol) {
        rowValues.push(campaignValue);
      }
    }
  } catch (err) {
    console.warn("[Google Sheets] Header check on Success tab failed, using default column order:", err);
  }

  // Find next empty row deterministically so it writes strictly across mapped columns
  const colARes = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: `${activeTab}!A:A`,
  });
  const existingRows = colARes.data.values ?? [];
  const nextRowIndex = existingRows.length + 1;
  const lastColLetter = colToLetter(rowValues.length - 1);
  const writeRange = `${activeTab}!A${nextRowIndex}:${lastColLetter}${nextRowIndex}`;

  const response = await sheets.spreadsheets.values.update({
    spreadsheetId,
    range: writeRange,
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: [rowValues],
    },
  });

  const updatedRange = response.data.updatedRange ?? writeRange;

  console.log(
    `[Google Sheets] Logged registered attendee to ${activeTab}: ${data.name} (${data.phone}) [Place: ${data.location || "N/A"}] [Campaign: ${campaignValue}] — Booking: ${data.bookingId}`
  );
  console.log(`[Google Sheets] Written to range: ${updatedRange}`);

  return updatedRange;
}

/**
 * Check if a payment ID has already been recorded in Google Sheet (Deduplication)
 */
export async function isPaymentAlreadyRecorded(paymentId: string): Promise<boolean> {
  if (!paymentId) return false;
  const spreadsheetId = WEBINAR_CONFIG.sheetId;
  if (!spreadsheetId) return false;
  const auth = getAuthClient();
  if (!auth) return false;

  try {
    const sheets = google.sheets({ version: "v4", auth });

    let activeTab = SUCCESS_TAB;
    let headerRes;
    try {
      headerRes = await sheets.spreadsheets.values.get({
        spreadsheetId,
        range: `${SUCCESS_TAB}!1:1`,
      });
    } catch {
      headerRes = await sheets.spreadsheets.values.get({
        spreadsheetId,
        range: "Sheet1!1:1",
      });
      activeTab = "Sheet1";
    }

    const headerRow = headerRes.data.values?.[0] || [];
    let paymentColIndex = headerRow.findIndex((h: unknown) =>
      String(h || "").trim().toLowerCase().includes("payment")
    );
    if (paymentColIndex === -1) paymentColIndex = 7; // Fallback Column H

    const colLetter = colToLetter(paymentColIndex);
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${activeTab}!${colLetter}:${colLetter}`,
    });
    const rows = response.data.values || [];
    return rows.some((row) => row[0] === paymentId);
  } catch (err) {
    console.warn("[Google Sheets] Deduplication check error:", err);
    return false;
  }
}

/**
 * Append a dropped/failed user row to the "Dropped" sheet tab.
 *
 * Creates the tab automatically if it doesn't exist with headers:
 *   Name | Phone | Email | Age | Location | Profession | Order ID | Reason | Date/Time
 *
 * @param data — Drop data to log
 */
export async function appendDropped(
  data: DroppedData
): Promise<string> {
  const spreadsheetId = WEBINAR_CONFIG.sheetId;
  if (!spreadsheetId) {
    console.warn("[Google Sheets] sheetId not set in webinar.config.ts — skipping dropped log");
    return "skipped";
  }

  const auth = getAuthClient();
  if (!auth) {
    console.warn("[Google Sheets] Credentials not configured — skipping dropped log");
    return "skipped";
  }

  const sheets = google.sheets({ version: "v4", auth });

  const now = new Date();
  const timestamp = now.toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  });

  try {
    // Ensure the "Dropped" sheet tab exists; if not, create it
    const meta = await sheets.spreadsheets.get({ spreadsheetId });
    const droppedSheet = meta.data.sheets?.find(
      (s) => s.properties?.title === "Dropped"
    );
    const sheetExists = !!droppedSheet;
    const droppedSheetId = droppedSheet?.properties?.sheetId;

    if (!sheetExists) {
      await sheets.spreadsheets.batchUpdate({
        spreadsheetId,
        requestBody: {
          requests: [
            {
              addSheet: {
                properties: {
                  title: "Dropped",
                },
              },
            },
          ],
        },
      });

      // Add header row to the new sheet: Location after Age
      await sheets.spreadsheets.values.update({
        spreadsheetId,
        range: "Dropped!A1:I1",
        valueInputOption: "USER_ENTERED",
        requestBody: {
          values: [
            ["Name", "Phone", "Email", "Age", "Location", "Profession", "Order ID", "Reason", "Date/Time"],
          ],
        },
      });

      console.log("[Google Sheets] Created 'Dropped' tab with header row (Location after Age)");
    }

    // Check existing data and header row in "Dropped"
    const existingData = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: "Dropped!A:Z",
    });
    const rows = existingData.data.values || [];

    let headerRow: string[] = (rows[0] as string[]) || [];
    let lowerHeaders = headerRow.map((h: unknown) => String(h || "").trim().toLowerCase());

    let ageCol = lowerHeaders.findIndex((h) => h.includes("age"));
    let locationCol = lowerHeaders.findIndex(
      (h) => h.includes("location") || h.includes("place") || h.includes("city")
    );

    // If only header row exists (or empty), update header to ensure standard column order
    const desiredHeaders = [
      "Name",
      "Age",
      "Location",
      "Occupation",
      "Mobile No (Whatsapp)",
      "Email Id",
      "Payment Id",
      "Dropped At",
      "Reason",
      "Campaign",
      "Re register attempt",
      "Success Story Viewed",
      "1 to 1 Call Request",
    ];

    if (rows.length <= 1) {
      try {
        await sheets.spreadsheets.values.update({
          spreadsheetId,
          range: `Dropped!A1:${colToLetter(desiredHeaders.length - 1)}1`,
          valueInputOption: "USER_ENTERED",
          requestBody: {
            values: [desiredHeaders],
          },
        });
        headerRow = desiredHeaders;
        lowerHeaders = headerRow.map((h) => h.toLowerCase());
        console.log("[Google Sheets] Synced 'Dropped' header");
      } catch (hdrErr) {
        console.warn("[Google Sheets] Failed to update Dropped header order:", hdrErr);
      }
    }

    let orderIdCol = lowerHeaders.findIndex((h) => h.includes("order") || h.includes("payment"));
    if (orderIdCol === -1) orderIdCol = 6;

    let reasonCol = lowerHeaders.findIndex((h) => h.includes("reason"));
    if (reasonCol === -1) reasonCol = 8;

    let dateCol = lowerHeaders.findIndex((h) => h.includes("dropped at") || h.includes("date") || h.includes("time"));
    if (dateCol === -1) dateCol = 7;

    let existingRowIndex = -1; // 1-based index in sheet
    let existingReason = "";

    if (data.orderId && rows.length > 1) {
      for (let i = 1; i < rows.length; i++) {
        if (rows[i][orderIdCol] === data.orderId) {
          existingRowIndex = i + 1; // 1-indexed for Sheets range
          existingReason = rows[i][reasonCol] || "";
          break;
        }
      }
    }

    // If row exists for this orderId:
    if (existingRowIndex !== -1) {
      const isIncomingDismissed = data.reason.startsWith("modal_dismissed");
      const isExistingFailed = existingReason.toLowerCase().includes("failed");

      // Don't downgrade a payment_failed status to modal_dismissed
      if (isIncomingDismissed && isExistingFailed) {
        console.log(
          `[Google Sheets] Order ${data.orderId} is already recorded as '${existingReason}'. Skipping modal_dismissed overwrite.`
        );
        return "skipped_already_failed";
      }

      // Update existing row with new failure / drop status and latest timestamp
      const reasonLetter = colToLetter(reasonCol);
      const dateLetter = colToLetter(dateCol);
      const startLetter = colToLetter(Math.min(reasonCol, dateCol));
      const endLetter = colToLetter(Math.max(reasonCol, dateCol));

      const updateValues =
        reasonCol < dateCol
          ? [[data.reason, timestamp]]
          : [[timestamp, data.reason]];

      const updateRes = await sheets.spreadsheets.values.update({
        spreadsheetId,
        range: `Dropped!${startLetter}${existingRowIndex}:${endLetter}${existingRowIndex}`,
        valueInputOption: "USER_ENTERED",
        requestBody: {
          values: updateValues,
        },
      });

      console.log(
        `[Google Sheets] Updated dropped order ${data.orderId} (Row ${existingRowIndex}) to: ${data.reason}`
      );
      return updateRes.data.updatedRange ?? "updated";
    }

    const campaignValue = (data.campaign || "Direct").trim();

    let hasDroppedCampaignCol = headerRow.some((h: unknown) => {
      const col = String(h || "").trim().toLowerCase();
      return col.includes("campaign") || col.includes("source") || col.includes("utm");
    });

    if (!hasDroppedCampaignCol && headerRow.length === 9) {
      try {
        await sheets.spreadsheets.values.update({
          spreadsheetId,
          range: "Dropped!J1",
          valueInputOption: "USER_ENTERED",
          requestBody: {
            values: [["Campaign"]],
          },
        });
        headerRow.push("Campaign");
        hasDroppedCampaignCol = true;
      } catch (hdrErr) {
        console.warn("[Google Sheets] Failed to add Campaign header to Dropped!J1:", hdrErr);
      }
    }

    const mappedCols = headerRow.slice(0, Math.max(headerRow.length, 10));
    let rowValues: string[];
    if (mappedCols.length > 0) {
      rowValues = mappedCols.map((h: unknown) => {
        const col = String(h || "").trim().toLowerCase();
        if (col.includes("name")) return data.name;
        if (col.includes("age")) return data.age || "";
        if (col.includes("location") || col.includes("place") || col.includes("city")) return data.location || "";
        if (col.includes("profess") || col.includes("occupat")) return data.profession || "";
        if (col.includes("phone") || col.includes("contact") || col.includes("mobile") || col.includes("whatsapp")) return data.phone;
        if (col.includes("email")) return data.email || "";
        if (col.includes("order") || col.includes("payment")) return data.orderId || "";
        if (col.includes("dropped at") || col.includes("date") || col.includes("time")) return timestamp;
        if (col.includes("reason")) return data.reason;
        if (col.includes("campaign") || col.includes("source") || col.includes("utm")) return campaignValue;
        return "";
      });
      if (!hasDroppedCampaignCol) {
        rowValues.push(campaignValue);
      }
    } else {
      rowValues = [
        data.name,
        data.age || "",
        data.location || "",
        data.profession || "",
        data.phone,
        data.email || "",
        data.orderId || "",
        timestamp,
        data.reason,
        campaignValue,
      ];
    }

    // Find next empty row deterministically so it writes strictly across mapped columns
    const colARes = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: "Dropped!A:A",
    });
    const existingRows = colARes.data.values ?? [];
    const nextRowIndex = existingRows.length + 1;
    const lastColLetter = colToLetter(rowValues.length - 1);
    const writeRange = `Dropped!A${nextRowIndex}:${lastColLetter}${nextRowIndex}`;

    const response = await sheets.spreadsheets.values.update({
      spreadsheetId,
      range: writeRange,
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [rowValues],
      },
    });

    const updatedRange = response.data.updatedRange ?? writeRange;
    console.log(
      `[Google Sheets] Logged dropped user: ${data.name} (${data.phone}) [Place: ${data.location || "N/A"}] [Campaign: ${campaignValue}] — reason: ${data.reason}`
    );
    console.log(`[Google Sheets] Dropped written to range: ${updatedRange}`);
    return updatedRange;
  } catch (err) {
    console.error("[Google Sheets] Failed to append/update Dropped tab:", err);
    throw err;
  }
}

/**
 * If an order was previously logged in the "Dropped" sheet, mark it as Converted
 * upon successful payment so the operations team knows the user completed the checkout.
 */
export async function markDroppedAsConverted(
  orderId: string,
  paymentId: string,
  phone?: string
): Promise<boolean> {
  if (!orderId && !phone) return false;
  const spreadsheetId = WEBINAR_CONFIG.sheetId;
  if (!spreadsheetId) return false;

  const auth = getAuthClient();
  if (!auth) return false;

  try {
    const sheets = google.sheets({ version: "v4", auth });
    const existingData = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: "Dropped!A:Z",
    });
    const rows = existingData.data.values || [];
    if (rows.length <= 1) return false;

    const headers = (rows[0] || []).map((h: unknown) => String(h || "").trim().toLowerCase());
    let orderIdCol = headers.findIndex((h) => h.includes("order") || h.includes("payment"));
    if (orderIdCol === -1) orderIdCol = 6;
    let phoneCol = headers.findIndex((h) => h.includes("phone") || h.includes("contact") || h.includes("mobile") || h.includes("whatsapp"));
    if (phoneCol === -1) phoneCol = 4;
    let reasonCol = headers.findIndex((h) => h.includes("reason"));
    if (reasonCol === -1) reasonCol = 8;
    let dateCol = headers.findIndex((h) => h.includes("dropped at") || h.includes("date") || h.includes("time"));
    if (dateCol === -1) dateCol = 7;

    let targetRowIndex = -1;

    // 1. Match by orderId if provided
    if (orderId) {
      for (let i = 1; i < rows.length; i++) {
        if (rows[i][orderIdCol] === orderId) {
          targetRowIndex = i + 1;
          break;
        }
      }
    }

    // 2. Fallback: match by 10-digit phone (search from newest row backwards)
    if (targetRowIndex === -1 && phone) {
      const cleanTargetPhone = phone.replace(/\D/g, "").slice(-10);
      if (cleanTargetPhone) {
        for (let i = rows.length - 1; i >= 1; i--) {
          const rowPhone = String(rows[i][phoneCol] || "").replace(/\D/g, "").slice(-10);
          if (rowPhone === cleanTargetPhone) {
            targetRowIndex = i + 1;
            break;
          }
        }
      }
    }

    if (targetRowIndex === -1) return false;

    const now = new Date();
    const timestamp = now.toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "short",
    });

    const startLetter = colToLetter(Math.min(reasonCol, dateCol));
    const endLetter = colToLetter(Math.max(reasonCol, dateCol));

    const updateValues =
      reasonCol < dateCol
        ? [[`Converted (Paid: ${paymentId})`, timestamp]]
        : [[timestamp, `Converted (Paid: ${paymentId})`]];

    await sheets.spreadsheets.values.update({
      spreadsheetId,
      range: `Dropped!${startLetter}${targetRowIndex}:${endLetter}${targetRowIndex}`,
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: updateValues,
      },
    });

    console.log(`[Google Sheets] Marked dropped order ${orderId} as Converted (${paymentId})`);
    return true;
  } catch (err) {
    console.warn("[Google Sheets] Failed to update dropped row to converted:", err);
    return false;
  }
}

/**
 * Update a dropped lead's boolean action flags in Google Sheets ("Dropped" tab)
 *
 * Supported Actions:
 *   - REQUEST_CALLBACK / 1_TO_1_CALL_REQUEST / CALL_REQUEST -> "1 to 1 Call Request" = TRUE
 *   - SUCCESS_STORY_VIEWED / WATCH_SUCCESS_STORY / SUCCESS_STORY -> "Success Story Viewed" = TRUE
 *   - RE_REGISTER_ATTEMPT / RE_REGISTER -> "Re register attempt" = TRUE
 */
export async function updateDroppedLeadAction(
  data: DroppedLeadActionData
): Promise<{ success: boolean; message: string; updatedRange?: string }> {
  if (!data.phone || !data.action) {
    return { success: false, message: "Missing phone or action" };
  }

  const spreadsheetId = WEBINAR_CONFIG.sheetId;
  if (!spreadsheetId) {
    console.warn("[Google Sheets] sheetId not configured in webinar.config.ts");
    return { success: false, message: "sheetId not configured" };
  }

  const auth = getAuthClient();
  if (!auth) {
    console.warn("[Google Sheets] Service account credentials not configured");
    return { success: false, message: "Credentials not configured" };
  }

  const cleanPhone = data.phone.replace(/\D/g, "").slice(-10);
  if (!cleanPhone) {
    return { success: false, message: "Invalid phone number format" };
  }

  try {
    const sheets = google.sheets({ version: "v4", auth });

    // 1. Ensure the "Dropped" sheet tab exists; if not, create it
    const meta = await sheets.spreadsheets.get({ spreadsheetId });
    const droppedSheet = meta.data.sheets?.find(
      (s) => s.properties?.title === "Dropped"
    );
    const sheetExists = !!droppedSheet;

    if (!sheetExists) {
      await sheets.spreadsheets.batchUpdate({
        spreadsheetId,
        requestBody: {
          requests: [
            {
              addSheet: {
                properties: {
                  title: "Dropped",
                },
              },
            },
          ],
        },
      });
      console.log("[Google Sheets] Created missing 'Dropped' tab");
    }

    // Fetch existing "Dropped" tab
    const existingData = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: "Dropped!A:Z",
    });
    const rows = existingData.data.values || [];

    // Ensure header row exists with the 3 action columns
    const standardHeaders = [
      "Name",
      "Age",
      "Location",
      "Occupation",
      "Mobile No (Whatsapp)",
      "Email Id",
      "Payment Id",
      "Dropped At",
      "Reason",
      "Re register attempt",
      "Success Story Viewed",
      "1 to 1 Call Request",
    ];

    let headerRow: string[] = (rows[0] as string[]) || [];

    if (rows.length === 0) {
      await sheets.spreadsheets.values.update({
        spreadsheetId,
        range: "Dropped!A1:L1",
        valueInputOption: "USER_ENTERED",
        requestBody: {
          values: [standardHeaders],
        },
      });
      headerRow = standardHeaders;
    } else {
      // If header exists but is missing the 3 action columns, append them
      let lowerHeaders = headerRow.map((h) => String(h || "").trim().toLowerCase());
      let hasReRegCol = lowerHeaders.some((h) => h.includes("re register") || h.includes("re-register") || h.includes("register attempt"));
      let hasSuccessCol = lowerHeaders.some((h) => h.includes("success") || h.includes("story"));
      let hasCallCol = lowerHeaders.some((h) => h.includes("1 to 1") || h.includes("1-to-1") || h.includes("call"));

      if (!hasSuccessCol || !hasCallCol || !hasReRegCol) {
        // Ensure at least 12 columns
        const updatedHeader = [...headerRow];
        while (updatedHeader.length < 9) updatedHeader.push("");
        if (!hasReRegCol) updatedHeader[9] = "Re register attempt";
        if (!hasSuccessCol) updatedHeader[10] = "Success Story Viewed";
        if (!hasCallCol) updatedHeader[11] = "1 to 1 Call Request";

        await sheets.spreadsheets.values.update({
          spreadsheetId,
          range: `Dropped!A1:${colToLetter(updatedHeader.length - 1)}1`,
          valueInputOption: "USER_ENTERED",
          requestBody: {
            values: [updatedHeader],
          },
        });
        headerRow = updatedHeader;
      }
    }

    const lowerHeaders = headerRow.map((h) => String(h || "").trim().toLowerCase());

    // Resolve column indexes
    let phoneCol = lowerHeaders.findIndex(
      (h) => h.includes("phone") || h.includes("mobile") || h.includes("whatsapp") || h.includes("contact")
    );
    if (phoneCol === -1) phoneCol = 4; // Default Col E

    let reRegCol = lowerHeaders.findIndex((h) => h.includes("re register") || h.includes("re-register") || h.includes("register attempt"));
    if (reRegCol === -1) reRegCol = 9; // Default Col J

    let successCol = lowerHeaders.findIndex((h) => h.includes("success") || h.includes("story"));
    if (successCol === -1) successCol = 10; // Default Col K

    let callCol = lowerHeaders.findIndex((h) => h.includes("1 to 1") || h.includes("1-to-1") || h.includes("call"));
    if (callCol === -1) callCol = 11; // Default Col L

    // Match Action to Target Column
    const normAction = data.action.toUpperCase().trim();
    let targetColIndex = -1;
    let actionName = "";

    if (normAction.includes("SUCCESS") || normAction.includes("STORY")) {
      targetColIndex = successCol;
      actionName = "Success Story Viewed";
    } else if (
      normAction.includes("CALLBACK") ||
      normAction.includes("CALL") ||
      normAction.includes("1_TO_1") ||
      normAction.includes("1TO1")
    ) {
      targetColIndex = callCol;
      actionName = "1 to 1 Call Request";
    } else if (normAction.includes("REGISTER") || normAction.includes("ATTEMPT")) {
      targetColIndex = reRegCol;
      actionName = "Re register attempt";
    } else {
      // Default fallback if unknown action
      targetColIndex = callCol;
      actionName = `Action: ${data.action}`;
    }

    const targetColLetter = colToLetter(targetColIndex);

    // Find row by phone number (search from bottom to top for latest entry)
    let targetRowIndex = -1;
    if (rows.length > 1) {
      for (let i = rows.length - 1; i >= 1; i--) {
        const row = rows[i] || [];
        const colPhone = String(row[phoneCol] || "").replace(/\D/g, "").slice(-10);
        if (colPhone === cleanPhone) {
          targetRowIndex = i + 1; // 1-based index in Sheets
          break;
        }
        // Fallback: Check all columns in this row for the 10-digit number
        const matchesAnyCol = row.some((cell: unknown) => {
          const val = String(cell || "").replace(/\D/g, "").slice(-10);
          return val === cleanPhone;
        });
        if (matchesAnyCol) {
          targetRowIndex = i + 1;
          break;
        }
      }
    }

    const now = new Date();
    const timestamp = data.timestamp || now.toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "short",
    });

    if (targetRowIndex !== -1) {
      // Update the boolean cell to TRUE
      const updateRes = await sheets.spreadsheets.values.update({
        spreadsheetId,
        range: `Dropped!${targetColLetter}${targetRowIndex}`,
        valueInputOption: "USER_ENTERED",
        requestBody: {
          values: [["TRUE"]],
        },
      });

      console.log(
        `[Google Sheets] Updated Dropped row ${targetRowIndex} (${cleanPhone}) -> ${actionName} = TRUE`
      );

      return {
        success: true,
        message: `Updated ${actionName} to TRUE for ${cleanPhone}`,
        updatedRange: updateRes.data.updatedRange ?? `Dropped!${targetColLetter}${targetRowIndex}`,
      };
    } else {
      // Row not found — append new row with this action flagged TRUE
      const nextRowIndex = rows.length > 0 ? rows.length + 1 : 2;
      const maxCols = Math.max(12, targetColIndex + 1);
      const newRow = Array(maxCols).fill("");

      newRow[0] = data.name || "";
      newRow[phoneCol] = data.phone;
      newRow[7] = timestamp;
      newRow[8] = data.source || `OwnChat: ${data.action}`;
      newRow[targetColIndex] = "TRUE";

      const endColLetter = colToLetter(newRow.length - 1);
      const appendRes = await sheets.spreadsheets.values.update({
        spreadsheetId,
        range: `Dropped!A${nextRowIndex}:${endColLetter}${nextRowIndex}`,
        valueInputOption: "USER_ENTERED",
        requestBody: {
          values: [newRow],
        },
      });

      console.log(
        `[Google Sheets] Created new Dropped row ${nextRowIndex} for ${cleanPhone} with ${actionName} = TRUE`
      );

      return {
        success: true,
        message: `Created new dropped row for ${cleanPhone} and set ${actionName} to TRUE`,
        updatedRange: appendRes.data.updatedRange ?? `Dropped!A${nextRowIndex}`,
      };
    }
  } catch (err) {
    console.error("[Google Sheets] Failed to update dropped lead action:", err);
    throw err;
  }
}

export interface MorningExpertSessionData {
  date: string;
  challenge: string;
  activity: string;
  mindsetNugget: string;
  sessionBy: string;
  expertId: string;
  notification6PM: string;
  notification9PM: string;
  status6PM?: boolean | string;
  status9PM?: boolean | string;
  statusChallenge?: boolean | string;
  rowIndex: number;
  rawRow: Record<string, string>;
}

export type ChallengeData = MorningExpertSessionData;

export interface RegisteredParticipant {
  name: string;
  phone: string;
  email?: string;
  location?: string;
  bookingId?: string;
}

/**
 * Normalizes a date string or day descriptor into comparable tokens
 */
function normalizeDateStr(val: string): string[] {
  if (!val) return [];
  const clean = String(val).trim().toLowerCase();
  const variations = new Set<string>();
  variations.add(clean);
  variations.add(clean.replace(/\s+/g, ""));
  variations.add(clean.replace(/[\/\.-]/g, "-"));
  variations.add(clean.replace(/[\/\.-]/g, "/"));

  // Attempt JavaScript Date parsing
  try {
    const d = new Date(val);
    if (!isNaN(d.getTime())) {
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      variations.add(`${y}-${m}-${day}`);
      variations.add(`${day}-${m}-${y}`);
      variations.add(`${day}/${m}/${y}`);
      variations.add(`${y}/${m}/${day}`);
      variations.add(d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }).toLowerCase());
      variations.add(d.toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" }).toLowerCase());
    }
  } catch {
    // Ignore date parse errors
  }

  // Handle DD-MM-YYYY or DD/MM/YYYY regex
  const dmyMatch = clean.match(/^(\d{1,2})[\/\.-](\d{1,2})[\/\.-](\d{2,4})$/);
  if (dmyMatch) {
    const d = dmyMatch[1].padStart(2, "0");
    const m = dmyMatch[2].padStart(2, "0");
    let y = dmyMatch[3];
    if (y.length === 2) y = `20${y}`;
    variations.add(`${d}-${m}-${y}`);
    variations.add(`${d}/${m}/${y}`);
    variations.add(`${y}-${m}-${d}`);
  }

  return Array.from(variations);
}

export const DEFAULT_EXPERT_SESSION_SPREADSHEET_ID = "1hqQfB9C71iCN1Zl7Y4E27O7w0PlYf86H_uzR6dzIKos";
export const DEFAULT_CHALLENGE_SPREADSHEET_ID = DEFAULT_EXPERT_SESSION_SPREADSHEET_ID;

/**
 * Reads morning expert session and notification records from the specified Google Sheet.
 * Each month is stored in a separate capitalized tab (e.g., "September", "October", "November").
 * Expected Columns:
 *   Date | Challenge | Activity | Mindset Nugget | Session By | Expert Id | 6 PM Notification | 9 PM Notification | [6 PM Sent] | [9 PM Sent]
 */
export async function getMorningExpertSessionData(options?: {
  spreadsheetId?: string;
  tabName?: string;
  date?: string;
  day?: string | number;
  rowIndex?: number;
  daysOffset?: number;
  targetDateMode?: "tomorrow" | "today" | "explicit";
}): Promise<{
  success: boolean;
  tabName: string;
  targetDateQueried?: string;
  matchedRow?: MorningExpertSessionData;
  matchedRows: MorningExpertSessionData[];
  allRows: MorningExpertSessionData[];
  availableDates: string[];
  headers: string[];
  error?: string;
}> {
  const spreadsheetId =
    options?.spreadsheetId ||
    process.env.EXPERT_SESSION_SPREADSHEET_ID ||
    process.env.CHALLENGE_SPREADSHEET_ID ||
    DEFAULT_EXPERT_SESSION_SPREADSHEET_ID;

  if (!spreadsheetId) {
    return {
      success: false,
      tabName: "",
      matchedRows: [],
      allRows: [],
      availableDates: [],
      headers: [],
      error: "Google Spreadsheet ID not configured",
    };
  }

  const auth = getAuthClient();
  if (!auth) {
    return {
      success: false,
      tabName: "",
      matchedRows: [],
      allRows: [],
      availableDates: [],
      headers: [],
      error: "Google Service Account credentials not configured",
    };
  }

  try {
    const sheets = google.sheets({ version: "v4", auth });

    // 1. Calculate Target Date & Month in IST
    const now = new Date();
    const offsetDays =
      options?.daysOffset !== undefined
        ? options.daysOffset
        : options?.targetDateMode === "today"
        ? 0
        : 1; // Default to tomorrow (+1 day) for evening reminders

    let targetDate = options?.date;
    let targetMonthLong = "";
    let targetMonthShort = "";

    if (targetDate) {
      try {
        const d = new Date(targetDate);
        if (!isNaN(d.getTime())) {
          targetMonthLong = d.toLocaleDateString("en-US", { timeZone: "Asia/Kolkata", month: "long" });
          targetMonthShort = d.toLocaleDateString("en-US", { timeZone: "Asia/Kolkata", month: "short" });
        }
      } catch {
        // Fallback
      }
    } else {
      const targetTime = new Date(now.getTime() + offsetDays * 24 * 60 * 60 * 1000);
      const istYear = targetTime.toLocaleDateString("en-US", { timeZone: "Asia/Kolkata", year: "numeric" });
      const istMonth = targetTime.toLocaleDateString("en-US", { timeZone: "Asia/Kolkata", month: "2-digit" });
      const istDay = targetTime.toLocaleDateString("en-US", { timeZone: "Asia/Kolkata", day: "2-digit" });
      targetDate = `${istYear}-${istMonth}-${istDay}`;
      targetMonthLong = targetTime.toLocaleDateString("en-US", { timeZone: "Asia/Kolkata", month: "long" });
      targetMonthShort = targetTime.toLocaleDateString("en-US", { timeZone: "Asia/Kolkata", month: "short" });
    }

    // 2. Determine active tab name (Matches capitalized month tabs like "September", "October", etc.)
    const meta = await sheets.spreadsheets.get({ spreadsheetId });
    const sheetTitles = (meta.data.sheets || [])
      .map((s) => s.properties?.title || "")
      .filter(Boolean);

    let activeTab = "";

    // A. Explicit tabName in options
    if (options?.tabName) {
      const exact = sheetTitles.find((t) => t.toLowerCase() === options.tabName?.toLowerCase());
      const partial = sheetTitles.find((t) => t.toLowerCase().includes(options.tabName?.toLowerCase() || ""));
      activeTab = exact || partial || options.tabName;
    } else if (process.env.CHALLENGE_SHEET_TAB_NAME) {
      const envTab = process.env.CHALLENGE_SHEET_TAB_NAME;
      const exact = sheetTitles.find((t) => t.toLowerCase() === envTab.toLowerCase());
      activeTab = exact || envTab;
    }

    // B. Auto-detect based on Target Date Month (e.g. "September", "October", "November")
    if (!activeTab && targetMonthLong) {
      const monthMatch = sheetTitles.find((t) => {
        const lower = t.toLowerCase().trim();
        return (
          lower === targetMonthLong.toLowerCase() ||
          lower === targetMonthShort.toLowerCase() ||
          lower.startsWith(targetMonthLong.toLowerCase()) ||
          lower.startsWith(targetMonthShort.toLowerCase()) ||
          lower.includes(targetMonthLong.toLowerCase())
        );
      });
      if (monthMatch) {
        activeTab = monthMatch;
        console.log(`[Google Sheets] Auto-selected Month Tab: '${activeTab}' for session date '${targetDate}'`);
      }
    }

    // C. Fallback to candidate keywords or first sheet tab
    if (!activeTab) {
      const candidate = sheetTitles.find((t) => {
        const lower = t.toLowerCase();
        return (
          lower.includes("challenge") ||
          lower.includes("schedule") ||
          lower.includes("notification") ||
          lower.includes("daily") ||
          lower.includes("content")
        );
      });
      activeTab = candidate || sheetTitles[0] || "September";
    }

    // 3. Fetch data from active month tab
    const res = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${activeTab}!A1:Z500`,
    });

    const values = res.data.values || [];
    if (values.length === 0) {
      return {
        success: false,
        tabName: activeTab,
        matchedRows: [],
        allRows: [],
        availableDates: [],
        headers: [],
        error: `Sheet tab '${activeTab}' is empty`,
      };
    }

    // 3. Locate header row (search first 3 rows for columns)
    let headerRowIndex = 0;
    let headers: string[] = [];

    for (let r = 0; r < Math.min(3, values.length); r++) {
      const row = (values[r] || []).map((c: unknown) => String(c || "").trim());
      const lowerRow = row.map((c) => c.toLowerCase());
      const hasKeyCols =
        lowerRow.some((c) => c.includes("challenge")) ||
        lowerRow.some((c) => c.includes("activity")) ||
        lowerRow.some((c) => c.includes("mindset")) ||
        lowerRow.some((c) => c.includes("notification"));

      if (hasKeyCols) {
        headerRowIndex = r;
        headers = row;
        break;
      }
    }

    if (headers.length === 0) {
      headers = (values[0] || []).map((c: unknown) => String(c || "").trim());
    }

    const lowerHeaders = headers.map((h) => h.toLowerCase());

    // Resolve column indexes with intelligent matching
    const findCol = (...keywords: string[]): number => {
      for (const kw of keywords) {
        const exact = lowerHeaders.indexOf(kw.toLowerCase());
        if (exact !== -1) return exact;
      }
      for (const kw of keywords) {
        const idx = lowerHeaders.findIndex((h) => h.includes(kw.toLowerCase()));
        if (idx !== -1) return idx;
      }
      return -1;
    };

    const dateCol = findCol("date", "day", "day / date", "datetime");
    const challengeCol = findCol("challenge", "task", "topic", "challenge name", "session title");
    const activityCol = findCol("activity", "action item", "assignment", "work");
    const mindsetCol = findCol("mindset nugget", "mindset", "nugget", "quote", "key takeaway");
    const sessionByCol = findCol("session by", "session", "speaker", "taken by", "host");
    const expertIdCol = findCol("expert id", "expert", "doctor", "coach", "speaker id");
    const notif6Col = findCol("6 pm notification", "6pm notification", "6 pm sent", "6pm sent", "6 pm", "6pm");
    const notif9Col = findCol("9 pm notification", "9pm notification", "9 pm sent", "9pm sent", "9 pm", "9pm");
    const statusChallengeCol = findCol("status", "sent", "done");

    const parsedRows: MorningExpertSessionData[] = [];
    const availableDates: string[] = [];

    for (let i = headerRowIndex + 1; i < values.length; i++) {
      const row = values[i] || [];
      const getVal = (colIndex: number) =>
        colIndex >= 0 && colIndex < row.length ? String(row[colIndex] || "").trim() : "";

      const rawRow: Record<string, string> = {};
      headers.forEach((h, hIdx) => {
        if (h) rawRow[h] = hIdx < row.length ? String(row[hIdx] || "").trim() : "";
      });

      const rowDate = getVal(dateCol);
      const rowChallenge = getVal(challengeCol);
      const rowActivity = getVal(activityCol);
      const rowMindset = getVal(mindsetCol);
      const rowSessionBy = getVal(sessionByCol);
      const rowExpertId = getVal(expertIdCol);
      const rowNotif6 = getVal(notif6Col);
      const rowNotif9 = getVal(notif9Col);
      const rowStatusChallenge = getVal(statusChallengeCol);

      // Skip completely empty rows
      if (
        !rowDate &&
        !rowChallenge &&
        !rowActivity &&
        !rowMindset &&
        !rowSessionBy &&
        !rowExpertId &&
        !rowNotif6 &&
        !rowNotif9
      ) {
        continue;
      }

      if (rowDate) {
        availableDates.push(rowDate);
      }

      const parseBoolStatus = (val: string): boolean | string => {
        if (!val) return false;
        const l = val.toLowerCase().trim();
        if (l === "true" || l === "yes" || l === "1" || l === "done" || l === "sent") return true;
        if (l === "false" || l === "no" || l === "0" || l === "pending") return false;
        return val;
      };

      parsedRows.push({
        date: rowDate,
        challenge: rowChallenge,
        activity: rowActivity,
        mindsetNugget: rowMindset,
        sessionBy: rowSessionBy,
        expertId: rowExpertId,
        notification6PM: rowNotif6,
        notification9PM: rowNotif9,
        status6PM: parseBoolStatus(rowNotif6),
        status9PM: parseBoolStatus(rowNotif9),
        statusChallenge: parseBoolStatus(rowStatusChallenge),
        rowIndex: i + 1, // 1-indexed sheet row number
        rawRow,
      });
    }

    // 4. Find matched row(s) based on criteria
    let matchedRows: MorningExpertSessionData[] = [];

    // A. Explicit row index
    if (options?.rowIndex !== undefined && options.rowIndex > 0) {
      const found = parsedRows.find((r) => r.rowIndex === options.rowIndex);
      if (found) {
        matchedRows.push(found);
      }
    }

    // B. Explicit day number (e.g. day=1 or day="Day 1")
    if (matchedRows.length === 0 && options?.day !== undefined) {
      const targetDayStr = String(options.day).toLowerCase().trim();
      matchedRows = parsedRows.filter((r) => {
        const d = r.date.toLowerCase();
        return (
          d === targetDayStr ||
          d === `day ${targetDayStr}` ||
          d === `day-${targetDayStr}` ||
          d.startsWith(`day ${targetDayStr}:`) ||
          d.startsWith(`day ${targetDayStr} `)
        );
      });
    }

    // C. Explicit or Tomorrow's/Today's date in IST
    if (matchedRows.length === 0) {
      const targetDateNorms = normalizeDateStr(targetDate);

      matchedRows = parsedRows.filter((r) => {
        const rowDateNorms = normalizeDateStr(r.date);
        return targetDateNorms.some((t) => rowDateNorms.includes(t));
      });

      // Fallback: substring / includes match
      if (matchedRows.length === 0 && targetDate) {
        const cleanTarget = targetDate.toLowerCase().trim();
        matchedRows = parsedRows.filter((r) => {
          const cleanRowDate = r.date.toLowerCase().trim();
          return cleanRowDate.includes(cleanTarget) || cleanTarget.includes(cleanRowDate);
        });
      }
    }

    const matchedRow = matchedRows[0];

    return {
      success: true,
      tabName: activeTab,
      targetDateQueried: targetDate,
      matchedRow,
      matchedRows,
      allRows: parsedRows,
      availableDates,
      headers,
    };
  } catch (err) {
    console.error("[Google Sheets] Failed to fetch Morning Expert Session data:", err);
    return {
      success: false,
      tabName: options?.tabName || "unknown",
      matchedRows: [],
      allRows: [],
      availableDates: [],
      headers: [],
      error: err instanceof Error ? err.message : "Unknown error fetching sheet data",
    };
  }
}

export const getChallengeData = getMorningExpertSessionData;

/**
 * Updates the sent status (TRUE / FALSE) of a 6 PM or 9 PM Notification in the Google Sheet.
 */
export async function updateMorningExpertSessionStatus(options: {
  spreadsheetId?: string;
  tabName?: string;
  rowIndex: number;
  notificationType: "6pm" | "9pm" | "challenge" | "session" | string;
  status: boolean | "TRUE" | "FALSE" | string;
  customColumnName?: string;
}): Promise<{
  success: boolean;
  tabName: string;
  updatedCell?: string;
  columnName?: string;
  statusValue?: string;
  error?: string;
}> {
  const spreadsheetId =
    options?.spreadsheetId ||
    process.env.EXPERT_SESSION_SPREADSHEET_ID ||
    process.env.CHALLENGE_SPREADSHEET_ID ||
    DEFAULT_EXPERT_SESSION_SPREADSHEET_ID;

  if (!spreadsheetId) {
    return { success: false, tabName: "", error: "Spreadsheet ID not configured" };
  }

  const auth = getAuthClient();
  if (!auth) {
    return { success: false, tabName: "", error: "Google Service Account credentials not configured" };
  }

  try {
    const sheets = google.sheets({ version: "v4", auth });
    let activeTab = options.tabName || process.env.CHALLENGE_SHEET_TAB_NAME || "";

    if (!activeTab) {
      const meta = await sheets.spreadsheets.get({ spreadsheetId });
      const sheetTitles = (meta.data.sheets || [])
        .map((s) => s.properties?.title || "")
        .filter(Boolean);

      const candidate = sheetTitles.find((t) => {
        const lower = t.toLowerCase();
        return (
          lower.includes("challenge") ||
          lower.includes("schedule") ||
          lower.includes("notification") ||
          lower.includes("daily") ||
          lower.includes("content")
        );
      });
      activeTab = candidate || sheetTitles[0] || "September";
    }

    // Read header row
    const headerRes = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${activeTab}!1:1`,
    });
    let headers: string[] = (headerRes.data.values?.[0] as string[]) || [];
    let lowerHeaders = headers.map((h) => String(h || "").trim().toLowerCase());

    const normType = options.notificationType.toLowerCase().trim();
    let targetHeaderName = "6 PM Notification";
    if (options.customColumnName) {
      targetHeaderName = options.customColumnName;
    } else if (normType.includes("6") || normType === "6pm") {
      targetHeaderName = "6 PM Notification";
    } else if (normType.includes("9") || normType === "9pm") {
      targetHeaderName = "9 PM Notification";
    } else {
      targetHeaderName = "6 PM Notification";
    }

    let colIndex = lowerHeaders.findIndex((h) => {
      if (normType.includes("6") || normType === "6pm") {
        return (
          h.includes("6 pm notification") ||
          h.includes("6pm notification") ||
          h.includes("6 pm sent") ||
          h.includes("6pm sent") ||
          h === "6 pm" ||
          h === "6pm"
        );
      } else if (normType.includes("9") || normType === "9pm") {
        return (
          h.includes("9 pm notification") ||
          h.includes("9pm notification") ||
          h.includes("9 pm sent") ||
          h.includes("9pm sent") ||
          h === "9 pm" ||
          h === "9pm"
        );
      } else {
        return (
          h.includes("notification") ||
          h.includes("sent") ||
          h.includes("status")
        );
      }
    });

    // If column header does not exist, append it to the header row
    if (colIndex === -1) {
      colIndex = headers.length;
      const colLetter = colToLetter(colIndex);
      await sheets.spreadsheets.values.update({
        spreadsheetId,
        range: `${activeTab}!${colLetter}1`,
        valueInputOption: "USER_ENTERED",
        requestBody: {
          values: [[targetHeaderName]],
        },
      });
      console.log(`[Google Sheets] Added column header '${targetHeaderName}' at ${colLetter}1 in tab '${activeTab}'`);
    }

    const colLetter = colToLetter(colIndex);
    const cellRange = `${activeTab}!${colLetter}${options.rowIndex}`;

    const statusValue =
      typeof options.status === "boolean"
        ? options.status
          ? "TRUE"
          : "FALSE"
        : String(options.status || "TRUE").toUpperCase();

    await sheets.spreadsheets.values.update({
      spreadsheetId,
      range: cellRange,
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [[statusValue]],
      },
    });

    console.log(`[Google Sheets] Updated ${cellRange} (${targetHeaderName}) -> ${statusValue}`);

    return {
      success: true,
      tabName: activeTab,
      updatedCell: cellRange,
      columnName: targetHeaderName,
      statusValue,
    };
  } catch (err) {
    console.error("[Google Sheets] Failed to update morning expert session notification status:", err);
    return {
      success: false,
      tabName: options?.tabName || "unknown",
      error: err instanceof Error ? err.message : "Unknown error updating cell",
    };
  }
}

export const updateChallengeNotificationStatus = updateMorningExpertSessionStatus;

/**
 * Retrieves registered participants from the Success tab in Google Sheets.
 */
export async function getRegisteredParticipants(options?: {
  spreadsheetId?: string;
  tabName?: string;
  limit?: number;
}): Promise<{
  success: boolean;
  participants: RegisteredParticipant[];
  error?: string;
}> {
  const spreadsheetId = options?.spreadsheetId || WEBINAR_CONFIG.sheetId;
  if (!spreadsheetId) {
    return { success: false, participants: [], error: "sheetId not configured" };
  }

  const auth = getAuthClient();
  if (!auth) {
    return { success: false, participants: [], error: "Service account credentials not configured" };
  }

  try {
    const sheets = google.sheets({ version: "v4", auth });
    let activeTab = options?.tabName || SUCCESS_TAB;

    let res;
    try {
      res = await sheets.spreadsheets.values.get({
        spreadsheetId,
        range: `${activeTab}!A1:Z5000`,
      });
    } catch {
      activeTab = "Sheet1";
      res = await sheets.spreadsheets.values.get({
        spreadsheetId,
        range: "Sheet1!A1:Z5000",
      });
    }

    const rows = res.data.values || [];
    if (rows.length <= 1) {
      return { success: true, participants: [] };
    }

    const headers = (rows[0] || []).map((h: unknown) => String(h || "").trim().toLowerCase());

    const nameCol = headers.findIndex((h) => h.includes("name"));
    const phoneCol = headers.findIndex(
      (h) => h.includes("phone") || h.includes("mobile") || h.includes("whatsapp") || h.includes("contact")
    );
    const emailCol = headers.findIndex((h) => h.includes("email"));
    const locationCol = headers.findIndex(
      (h) => h.includes("location") || h.includes("place") || h.includes("city")
    );
    const bookingIdCol = headers.findIndex(
      (h) => (h.includes("register") && !h.includes("at")) || h.includes("booking") || h.includes("reg id")
    );

    const safeNameCol = nameCol !== -1 ? nameCol : 0;
    const safePhoneCol = phoneCol !== -1 ? phoneCol : 4;

    const participants: RegisteredParticipant[] = [];
    const seenPhones = new Set<string>();

    const maxLimit = options?.limit || rows.length;

    for (let i = 1; i < rows.length; i++) {
      if (participants.length >= maxLimit) break;
      const row = rows[i] || [];
      const rawPhone = String(row[safePhoneCol] || "").replace(/\D/g, "").slice(-10);
      if (!rawPhone || rawPhone.length < 10) continue;

      if (seenPhones.has(rawPhone)) continue;
      seenPhones.add(rawPhone);

      const name = String(row[safeNameCol] || "Participant").trim() || "Participant";
      const email = emailCol !== -1 ? String(row[emailCol] || "").trim() : undefined;
      const location = locationCol !== -1 ? String(row[locationCol] || "").trim() : undefined;
      const bookingId = bookingIdCol !== -1 ? String(row[bookingIdCol] || "").trim() : undefined;

      participants.push({
        name,
        phone: rawPhone,
        email,
        location,
        bookingId,
      });
    }

    console.log(`[Google Sheets] Retrieved ${participants.length} unique participants from ${activeTab}`);
    return { success: true, participants };
  } catch (err) {
    console.error("[Google Sheets] Failed to get registered participants:", err);
    return {
      success: false,
      participants: [],
      error: err instanceof Error ? err.message : "Unknown error retrieving participants",
    };
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// WHATSAPP TRACKER (HealthEazy Re-Targetting Leads)
// ═══════════════════════════════════════════════════════════════════════════

export const WHATSAPP_TRACKER_SHEET_ID =
  process.env.WHATSAPP_TRACKER_SHEET_ID ||
  "1adnOUbvG0rVKyLIJHrXKRHYh4hEnWgCI1p7JkzraPYc";

export interface WhatsappTrackerPayload {
  mobile?: string;
  msgId?: string;
  action: string;
  source?: string;
  timestamp?: string;
  name?: string;
}

/**
 * Updates or logs an action in the "Whatsapp Tracker" tab of sheet: 1adnOUbvG0rVKyLIJHrXKRHYh4hEnWgCI1p7JkzraPYc
 * Matches row by msgId (first priority) or mobile number (last 10 digits).
 * Directly writes the received action value into the "Action" column.
 */
export async function updateWhatsappTrackerAction(
  data: WhatsappTrackerPayload
): Promise<{
  success: boolean;
  message: string;
  action: string;
  matchedBy?: "msgId" | "mobile" | "new_row";
  targetRow?: number;
  updatedRange?: string;
}> {
  if (!data.action || !String(data.action).trim()) {
    return { success: false, message: "Missing action", action: "" };
  }

  const cleanAction = String(data.action).trim();
  const cleanMobile10 = data.mobile ? String(data.mobile).replace(/\D/g, "").slice(-10) : "";
  const cleanMobileFull = data.mobile ? String(data.mobile).replace(/\D/g, "") : "";
  const cleanMsgId = data.msgId ? String(data.msgId).trim() : "";

  if (!cleanMobile10 && !cleanMsgId && !cleanMobileFull) {
    return { success: false, message: "Missing mobile and msgId", action: cleanAction };
  }

  const spreadsheetId = WHATSAPP_TRACKER_SHEET_ID;
  const auth = getAuthClient();
  if (!auth) {
    console.warn("[Google Sheets] Service account credentials not configured");
    return { success: false, message: "Service account credentials not configured", action: cleanAction };
  }

  try {
    const sheets = google.sheets({ version: "v4", auth });

    // 1. Locate the "Whatsapp Tracker" tab
    const meta = await sheets.spreadsheets.get({ spreadsheetId });
    const allTabs = meta.data.sheets || [];

    // Look for tab named "Whatsapp Tracker" case-insensitively
    let trackerTab = allTabs.find((s) => {
      const title = (s.properties?.title || "").trim().toLowerCase().replace(/[\s_-]+/g, "");
      return title === "whatsapptracker";
    });

    if (!trackerTab) {
      trackerTab =
        allTabs.find((s) => {
          const title = (s.properties?.title || "").trim().toLowerCase();
          return title.includes("whatsapp") && title.includes("tracker");
        }) ||
        allTabs.find((s) => {
          const title = (s.properties?.title || "").trim().toLowerCase();
          return title.includes("tracker");
        });
    }

    let tabTitle = trackerTab?.properties?.title || "Whatsapp Tracker";

    // If tab doesn't exist, create it
    if (!trackerTab) {
      await sheets.spreadsheets.batchUpdate({
        spreadsheetId,
        requestBody: {
          requests: [
            {
              addSheet: {
                properties: {
                  title: tabTitle,
                },
              },
            },
          ],
        },
      });
      console.log(`[Google Sheets] Created missing '${tabTitle}' tab`);
    }

    // 2. Fetch existing rows from the tab
    const existingData = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `'${tabTitle}'!A:Z`,
    });
    const rows = existingData.data.values || [];

    // Standard headers for Whatsapp Tracker: Msg Id | Name | Mobile No | Status | Reason | Action
    const standardHeaders = ["Msg Id", "Name", "Mobile No", "Status", "Reason", "Action"];
    let headerRow: string[] = (rows[0] as string[]) || [];

    if (rows.length === 0) {
      await sheets.spreadsheets.values.update({
        spreadsheetId,
        range: `'${tabTitle}'!A1:F1`,
        valueInputOption: "USER_ENTERED",
        requestBody: {
          values: [standardHeaders],
        },
      });
      headerRow = standardHeaders;
    }

    // Find column indexes
    let lowerHeaders = headerRow.map((h) => String(h || "").trim().toLowerCase());

    let actionCol = lowerHeaders.findIndex((h) => h === "action" || h.includes("action"));
    if (actionCol === -1) {
      actionCol = headerRow.length;
      const colLetter = colToLetter(actionCol);
      await sheets.spreadsheets.values.update({
        spreadsheetId,
        range: `'${tabTitle}'!${colLetter}1`,
        valueInputOption: "USER_ENTERED",
        requestBody: {
          values: [["Action"]],
        },
      });
      headerRow.push("Action");
      lowerHeaders.push("action");
    }

    let msgIdCol = lowerHeaders.findIndex(
      (h) => h.includes("msg") || h.includes("message") || h.includes("wamid")
    );
    if (msgIdCol === -1) msgIdCol = 0;

    let nameCol = lowerHeaders.findIndex((h) => h.includes("name"));
    if (nameCol === -1) nameCol = 1;

    let mobileCol = lowerHeaders.findIndex(
      (h) => h.includes("mobile") || h.includes("phone") || h.includes("whatsapp") || h.includes("contact")
    );
    if (mobileCol === -1) mobileCol = 2;

    let statusCol = lowerHeaders.findIndex((h) => h.includes("status"));
    let reasonCol = lowerHeaders.findIndex((h) => h.includes("reason"));

    // 3. Search for matching row (search from bottom to top for latest entry)
    let targetRowIndex = -1;
    let matchedBy: "msgId" | "mobile" | undefined;

    if (rows.length > 1) {
      // Step A: Priority match by msgId if provided
      if (cleanMsgId) {
        for (let i = rows.length - 1; i >= 1; i--) {
          const row = rows[i] || [];
          const cellMsgId = String(row[msgIdCol] || "").trim();
          if (cellMsgId && cellMsgId === cleanMsgId) {
            targetRowIndex = i + 1;
            matchedBy = "msgId";
            break;
          }
        }
      }

      // Step B: Match by mobile number if not yet matched
      if (targetRowIndex === -1 && (cleanMobile10 || cleanMobileFull)) {
        for (let i = rows.length - 1; i >= 1; i--) {
          const row = rows[i] || [];
          const cellVal = String(row[mobileCol] || "");
          const cellDigits = cellVal.replace(/\D/g, "");

          if (
            (cleanMobile10 && cellDigits.slice(-10) === cleanMobile10) ||
            (cleanMobileFull && (cellDigits === cleanMobileFull || cellDigits.endsWith(cleanMobileFull)))
          ) {
            targetRowIndex = i + 1;
            matchedBy = "mobile";
            break;
          }

          // Fallback check: check all cells in row for the 10-digit mobile
          if (cleanMobile10) {
            const rowMatches = row.some((cell: unknown) => {
              const digits = String(cell || "").replace(/\D/g, "");
              return digits.slice(-10) === cleanMobile10;
            });
            if (rowMatches) {
              targetRowIndex = i + 1;
              matchedBy = "mobile";
              break;
            }
          }
        }
      }
    }

    const targetActionColLetter = colToLetter(actionCol);

    // 4. Update existing row or append new row
    if (targetRowIndex !== -1) {
      const cellRange = `'${tabTitle}'!${targetActionColLetter}${targetRowIndex}`;
      await sheets.spreadsheets.values.update({
        spreadsheetId,
        range: cellRange,
        valueInputOption: "USER_ENTERED",
        requestBody: {
          values: [[cleanAction]],
        },
      });

      console.log(
        `[Google Sheets] Updated '${tabTitle}' row ${targetRowIndex} (${matchedBy}) -> Action = '${cleanAction}'`
      );

      return {
        success: true,
        message: `Updated Action to '${cleanAction}' in row ${targetRowIndex}`,
        action: cleanAction,
        matchedBy,
        targetRow: targetRowIndex,
        updatedRange: cellRange,
      };
    } else {
      // Row not found — append a new entry to the tracker
      const nextRowIndex = rows.length > 0 ? rows.length + 1 : 2;
      const maxCols = Math.max(headerRow.length, actionCol + 1, 6);
      const newRow = Array(maxCols).fill("");

      if (msgIdCol !== -1) newRow[msgIdCol] = data.msgId || "";
      if (nameCol !== -1) newRow[nameCol] = data.name || "";
      if (mobileCol !== -1) newRow[mobileCol] = data.mobile || "";
      if (statusCol !== -1) newRow[statusCol] = "Action Received";
      if (reasonCol !== -1) newRow[reasonCol] = data.source || "";
      newRow[actionCol] = cleanAction;

      const endColLetter = colToLetter(newRow.length - 1);
      const appendRange = `'${tabTitle}'!A${nextRowIndex}:${endColLetter}${nextRowIndex}`;

      await sheets.spreadsheets.values.update({
        spreadsheetId,
        range: appendRange,
        valueInputOption: "USER_ENTERED",
        requestBody: {
          values: [newRow],
        },
      });

      console.log(
        `[Google Sheets] Appended new '${tabTitle}' row ${nextRowIndex} for phone='${data.mobile || "N/A"}', msgId='${data.msgId || "N/A"}' with Action='${cleanAction}'`
      );

      return {
        success: true,
        message: `Appended new row ${nextRowIndex} with Action '${cleanAction}'`,
        action: cleanAction,
        matchedBy: "new_row",
        targetRow: nextRowIndex,
        updatedRange: appendRange,
      };
    }
  } catch (err) {
    console.error("[Google Sheets] updateWhatsappTrackerAction error:", err);
    throw err;
  }
}

