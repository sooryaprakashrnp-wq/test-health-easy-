/**
 * Google Sheets API — L1 (21 Days Remission Program) Leads Logger
 *
 * Dedicated logger for L1 registrations and dropped/failed checkouts.
 * Target Sheet ID: 1PIgV3Q0GcALn3VOAVYzOAZdp3TEAXlci5fcA3ZffbmQ
 *
 * Columns:
 * 1. S.No (Only assigned for Paid Success)
 * 2. Name
 * 3. Mobile No (Whatsapp)
 * 4. Email
 * 5. Order ID
 * 6. Payment ID
 * 7. Amount
 * 8. Timestamp
 * 9. Status
 * 10. Failed / Dropped Reason
 */

import { google } from "googleapis";
import { WEBINAR_CONFIG } from "../../webinar.config";

export const L1_SHEET_ID =
  process.env.L1_GOOGLE_SHEET_ID ||
  WEBINAR_CONFIG.l1SheetId ||
  "1PIgV3Q0GcALn3VOAVYzOAZdp3TEAXlci5fcA3ZffbmQ";

export const L1_LEADS_TAB = "L1 Leads";
export const OTHER_PAYMENTS_TAB = "Other Payments";

export const L1_HEADERS = [
  "S.No",
  "Name",
  "Mobile No (Whatsapp)",
  "Email",
  "Order ID",
  "Payment ID",
  "Amount",
  "Timestamp",
  "Status",
  "Failed / Dropped Reason",
];

export interface L1LeadData {
  name: string;
  phone: string;
  email?: string;
  orderId?: string;
  paymentId?: string;
  amount?: number | string;
  status: "Success" | "Paid" | "Failed" | "Dropped" | "Cancelled" | "Pending" | string;
  reason?: string;
  timestamp?: string;
}

/** In-memory serial counter for L1 to prevent race conditions during rapid concurrent payments */
let lastAssignedL1Seq = 0;

/**
 * Helper to convert 0-indexed column number to Sheets letter (0 -> A, 9 -> J, 25 -> Z)
 */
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
 * Get authenticated Google Sheets client using Service Account credentials.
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
    console.error("[L1 Google Sheets] Failed to initialize auth client:", err);
    return null;
  }
}

/**
 * Resolves the sheet tab title by preferred name (case-insensitive) or falls back to first/default tab.
 */
async function resolveTab(
  sheets: ReturnType<typeof google.sheets>,
  spreadsheetId: string,
  preferredTitle: string
): Promise<string> {
  try {
    const meta = await sheets.spreadsheets.get({ spreadsheetId });
    const tabs = meta.data.sheets?.map((s) => s.properties?.title || "") || [];
    const exact = tabs.find(
      (t) => t.trim().toLowerCase() === preferredTitle.trim().toLowerCase()
    );
    if (exact) return exact;
    const partial = tabs.find((t) =>
      t.toLowerCase().includes(preferredTitle.toLowerCase())
    );
    if (partial) return partial;
    return tabs[0] || preferredTitle;
  } catch {
    return preferredTitle;
  }
}

/**
 * Retrieves the primary sheet tab title (e.g. "L1 Leads", "Sheet1" or existing first tab).
 */
async function getPrimarySheetTab(
  sheets: ReturnType<typeof google.sheets>,
  spreadsheetId: string
): Promise<string> {
  return resolveTab(sheets, spreadsheetId, L1_LEADS_TAB);
}

/**
 * Ensure header row exists on the L1 sheet tab.
 */
async function ensureHeaders(
  sheets: ReturnType<typeof google.sheets>,
  spreadsheetId: string,
  tabTitle: string
): Promise<string[]> {
  try {
    const headerRes = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${tabTitle}!A1:J1`,
    });

    const headers = headerRes.data.values?.[0] || [];
    if (headers.length === 0) {
      console.log(`[L1 Google Sheets] Header row empty in tab '${tabTitle}'. Initializing headers...`);
      await sheets.spreadsheets.values.update({
        spreadsheetId,
        range: `${tabTitle}!A1:J1`,
        valueInputOption: "USER_ENTERED",
        requestBody: {
          values: [L1_HEADERS],
        },
      });
      return L1_HEADERS;
    }
    return headers;
  } catch (err) {
    console.warn("[L1 Google Sheets] Header verification failed, defaulting to standard headers:", err);
    return L1_HEADERS;
  }
}

/**
 * Computes the next sequential S.No for Paid Success registrations.
 * Reads the sheet and strictly identifies previous PAID leads:
 * - Only considers rows where Status (Col I) is "Paid" or "Success" (or Col F has a valid payment ID).
 * - Extracts valid integer S.No values (e.g. "1", "2", "3") matching strictly /^\s*(\d+)\s*$/.
 * - Calculates Math.max(maxPaidSeq, paidLeadsCount) + 1.
 * - If no previous paid leads exist in the sheet, starts from 1.
 */
export async function getNextL1SerialNo(): Promise<number> {
  const spreadsheetId = L1_SHEET_ID;
  const auth = getAuthClient();

  if (!auth || !spreadsheetId) {
    lastAssignedL1Seq += 1;
    return lastAssignedL1Seq;
  }

  try {
    const sheets = google.sheets({ version: "v4", auth });
    const tabTitle = await getPrimarySheetTab(sheets, spreadsheetId);

    const res = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${tabTitle}!A2:J`,
    });

    const rows = res.data.values || [];
    let maxPaidSeq = 0;
    let paidLeadsCount = 0;

    for (const row of rows) {
      if (!row || row.length === 0) continue;

      const rawSNo = row[0] !== undefined && row[0] !== null ? String(row[0]).trim() : "";
      const rawPaymentId = row[5] !== undefined && row[5] !== null ? String(row[5]).trim() : "";
      const rawStatus = row[8] !== undefined && row[8] !== null ? String(row[8]).trim() : "";

      const isPaid =
        /^(paid|success)$/i.test(rawStatus) ||
        (rawPaymentId.startsWith("pay_") && !/^(dropped|failed|cancelled|initiated)$/i.test(rawStatus));

      const isPureIntegerSNo = /^\d+$/.test(rawSNo);

      if (isPaid) {
        paidLeadsCount++;
        if (isPureIntegerSNo) {
          const val = parseInt(rawSNo, 10);
          if (!isNaN(val) && val > maxPaidSeq) {
            maxPaidSeq = val;
          }
        }
      } else if (isPureIntegerSNo && rawPaymentId.startsWith("pay_")) {
        const val = parseInt(rawSNo, 10);
        if (!isNaN(val) && val > maxPaidSeq) {
          maxPaidSeq = val;
        }
      }
    }

    const nextSeq = Math.max(maxPaidSeq, paidLeadsCount) + 1;
    lastAssignedL1Seq = nextSeq;

    console.log(
      `[L1 Google Sheets] Next Serial No (S.No): ${lastAssignedL1Seq} (Sheet Max Paid S.No: ${maxPaidSeq}, Total Paid Leads: ${paidLeadsCount})`
    );
    return lastAssignedL1Seq;
  } catch (err) {
    lastAssignedL1Seq += 1;
    console.warn("[L1 Google Sheets] Error getting next S.No, using incremental fallback:", lastAssignedL1Seq, err);
    return lastAssignedL1Seq;
  }
}

/**
 * Checks if an L1 payment has already been successfully recorded in the sheet.
 */
export async function isL1PaymentAlreadyRecorded(paymentId: string): Promise<boolean> {
  if (!paymentId || !paymentId.trim()) return false;

  const spreadsheetId = L1_SHEET_ID;
  const auth = getAuthClient();
  if (!auth || !spreadsheetId) return false;

  try {
    const sheets = google.sheets({ version: "v4", auth });
    const tabTitle = await getPrimarySheetTab(sheets, spreadsheetId);

    const res = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${tabTitle}!A2:J`,
    });

    const rows = res.data.values || [];
    const cleanPaymentId = paymentId.trim().toLowerCase();

    for (const row of rows) {
      const pId = String(row[5] || "").trim().toLowerCase(); // Col F: Payment ID
      const status = String(row[8] || "").trim().toLowerCase(); // Col I: Status
      if (pId === cleanPaymentId && (status === "success" || status === "paid")) {
        return true;
      }
    }
    return false;
  } catch (err) {
    console.warn("[L1 Google Sheets] Deduplication check failed:", err);
    return false;
  }
}

/**
 * Logs or updates an L1 Lead (Success / Paid / Dropped / Failed) in the Google Sheet.
 *
 * Rules:
 * - S.No is ONLY assigned for Paid Success (status = "Success" or "Paid").
 * - S.No is left empty ("") for Failed, Dropped, Cancelled, or Pending leads.
 * - If orderId already exists in sheet:
 *     - If previously dropped/failed and now paid success: updates the existing row and assigns S.No.
 *     - If already marked success: skips to prevent duplicate increments.
 *     - If updating dropped/failed status: updates existing row.
 * - If orderId does not exist: appends a new row to the sheet.
 */
export async function logL1Lead(
  data: L1LeadData
): Promise<{ success: boolean; sNo?: number | string; updatedRange?: string; message?: string }> {
  const spreadsheetId = L1_SHEET_ID;

  if (!spreadsheetId) {
    console.warn("[L1 Google Sheets] L1 sheetId not configured — skipping sheet write");
    return { success: false, message: "Sheet ID not configured" };
  }

  const auth = getAuthClient();
  if (!auth) {
    console.warn("[L1 Google Sheets] Credentials not configured — skipping sheet write");
    return { success: false, message: "Credentials not configured" };
  }

  const sheets = google.sheets({ version: "v4", auth });

  try {
    const tabTitle = await getPrimarySheetTab(sheets, spreadsheetId);
    await ensureHeaders(sheets, spreadsheetId, tabTitle);

    const isPaidSuccess = /^(paid|success)$/i.test(String(data.status || "").trim());

    const cleanName = (data.name || "").trim();
    const cleanPhone = (data.phone || "").replace(/\D/g, "").slice(-10);
    const cleanEmail = (data.email || "").trim();
    const cleanOrderId = (data.orderId || "").trim();
    const cleanPaymentId = (data.paymentId || "").trim();
    const cleanAmount =
      data.amount !== undefined && data.amount !== null
        ? data.amount
        : (WEBINAR_CONFIG.l1ProgramFee || 1499);
    const cleanStatus = isPaidSuccess ? "Paid" : data.status.trim() || "Dropped";
    const cleanReason = isPaidSuccess ? "" : (data.reason || "").trim();

    const timestamp =
      data.timestamp ||
      new Date().toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      });

    // Check existing rows for matching Order ID or Payment ID
    const existingRes = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${tabTitle}!A2:J`,
    });

    const rows = existingRes.data.values || [];
    let existingRowIndex = -1; // 0-based relative to A2 (so sheet row number is existingRowIndex + 2)
    let existingSNo = "";
    let existingStatus = "";

    if (cleanOrderId || cleanPaymentId) {
      for (let i = 0; i < rows.length; i++) {
        const row = rows[i];
        const rowOrderId = String(row[4] || "").trim(); // Col E: Order ID
        const rowPaymentId = String(row[5] || "").trim(); // Col F: Payment ID

        if (
          (cleanOrderId && rowOrderId === cleanOrderId) ||
          (cleanPaymentId && rowPaymentId && rowPaymentId === cleanPaymentId)
        ) {
          existingRowIndex = i;
          existingSNo = String(row[0] || "").trim();
          existingStatus = String(row[8] || "").trim();
          break;
        }
      }
    }

    // Check if already recorded as paid success
    if (existingRowIndex >= 0 && /^(success|paid)$/i.test(existingStatus) && isPaidSuccess) {
      console.log(
        `[L1 Google Sheets] Lead with Order ID ${cleanOrderId} / Payment ID ${cleanPaymentId} already recorded as Success (S.No: ${existingSNo}). Skipping duplicate write.`
      );
      return {
        success: true,
        sNo: existingSNo,
        message: "Payment already recorded",
      };
    }

    let finalSNo: number | string = "";

    if (isPaidSuccess) {
      if (existingSNo && /^\d+$/.test(existingSNo)) {
        finalSNo = parseInt(existingSNo, 10);
      } else {
        finalSNo = await getNextL1SerialNo();
      }
    } else {
      // S.No only assigned for paid success
      finalSNo = "";
    }

    const rowValues = [
      finalSNo === "" ? "" : finalSNo, // Col A: S.No (only for paid success)
      cleanName,                       // Col B: Name
      cleanPhone,                      // Col C: Mobile No (Whatsapp)
      cleanEmail,                      // Col D: Email
      cleanOrderId,                    // Col E: Order ID
      cleanPaymentId,                  // Col F: Payment ID
      cleanAmount,                     // Col G: Amount
      timestamp,                       // Col H: Timestamp
      cleanStatus,                     // Col I: Status
      cleanReason,                     // Col J: Failed / Dropped Reason
    ];

    if (existingRowIndex >= 0) {
      // Update the existing row
      const targetRowNum = existingRowIndex + 2;
      const updateRange = `${tabTitle}!A${targetRowNum}:J${targetRowNum}`;

      const updateRes = await sheets.spreadsheets.values.update({
        spreadsheetId,
        range: updateRange,
        valueInputOption: "USER_ENTERED",
        requestBody: {
          values: [rowValues],
        },
      });

      console.log(
        `[L1 Google Sheets] Updated existing row ${targetRowNum} (${updateRange}): ${cleanName} (${cleanPhone}) — Status: ${cleanStatus} — S.No: '${finalSNo}'`
      );

      return {
        success: true,
        sNo: finalSNo,
        updatedRange: updateRes.data.updatedRange || updateRange,
      };
    } else {
      // Append a new row to the sheet
      const appendRes = await sheets.spreadsheets.values.append({
        spreadsheetId,
        range: `${tabTitle}!A:J`,
        valueInputOption: "USER_ENTERED",
        insertDataOption: "INSERT_ROWS",
        requestBody: {
          values: [rowValues],
        },
      });

      const updatedRange = appendRes.data.updates?.updatedRange || `${tabTitle}!A:J`;
      console.log(
        `[L1 Google Sheets] Appended new row to ${tabTitle}: ${cleanName} (${cleanPhone}) — Status: ${cleanStatus} — S.No: '${finalSNo}' — Range: ${updatedRange}`
      );

      return {
        success: true,
        sNo: finalSNo,
        updatedRange,
      };
    }
  } catch (error) {
    console.error("[L1 Google Sheets] Failed to log L1 lead:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Unknown Google Sheets error",
    };
  }
}

/** In-memory serial counter for Other Payments to prevent race conditions */
let lastAssignedOtherSeq = 0;

export interface OtherPaymentData {
  name?: string;
  phone?: string;
  email?: string;
  orderId?: string;
  paymentId: string;
  amount?: number | string;
  status: "Paid" | "Failed" | string;
  reason?: string;
  timestamp?: string;
}

/**
 * Computes next sequential S.No for Other Payments tab.
 */
export async function getNextOtherPaymentSerialNo(): Promise<number> {
  const spreadsheetId = L1_SHEET_ID;
  const auth = getAuthClient();

  if (!auth || !spreadsheetId) {
    lastAssignedOtherSeq += 1;
    return lastAssignedOtherSeq;
  }

  try {
    const sheets = google.sheets({ version: "v4", auth });
    const tabTitle = await resolveTab(sheets, spreadsheetId, OTHER_PAYMENTS_TAB);

    const res = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${tabTitle}!A2:J`,
    });

    const rows = res.data.values || [];
    let maxPaidSeq = 0;
    let paidLeadsCount = 0;

    for (const row of rows) {
      if (!row || row.length === 0) continue;

      const rawSNo = row[0] !== undefined && row[0] !== null ? String(row[0]).trim() : "";
      const rawPaymentId = row[5] !== undefined && row[5] !== null ? String(row[5]).trim() : "";
      const rawStatus = row[8] !== undefined && row[8] !== null ? String(row[8]).trim() : "";

      const isPaid =
        /^(paid|success)$/i.test(rawStatus) ||
        (rawPaymentId.startsWith("pay_") && !/^(dropped|failed|cancelled|initiated)$/i.test(rawStatus));

      const isPureIntegerSNo = /^\d+$/.test(rawSNo);

      if (isPaid) {
        paidLeadsCount++;
        if (isPureIntegerSNo) {
          const val = parseInt(rawSNo, 10);
          if (!isNaN(val) && val > maxPaidSeq) {
            maxPaidSeq = val;
          }
        }
      } else if (isPureIntegerSNo && rawPaymentId.startsWith("pay_")) {
        const val = parseInt(rawSNo, 10);
        if (!isNaN(val) && val > maxPaidSeq) {
          maxPaidSeq = val;
        }
      }
    }

    const nextSeq = Math.max(maxPaidSeq, paidLeadsCount) + 1;
    lastAssignedOtherSeq = nextSeq;

    console.log(
      `[Other Payments Google Sheets] Next Serial No (S.No): ${lastAssignedOtherSeq} (Sheet Max Paid S.No: ${maxPaidSeq}, Total Paid: ${paidLeadsCount})`
    );
    return lastAssignedOtherSeq;
  } catch (err) {
    lastAssignedOtherSeq += 1;
    console.warn("[Other Payments Google Sheets] Error getting next S.No, using incremental fallback:", lastAssignedOtherSeq, err);
    return lastAssignedOtherSeq;
  }
}

/**
 * Checks if a payment has already been successfully recorded in the Other Payments tab.
 */
export async function isOtherPaymentAlreadyRecorded(paymentId: string): Promise<boolean> {
  if (!paymentId || !paymentId.trim()) return false;

  const spreadsheetId = L1_SHEET_ID;
  const auth = getAuthClient();
  if (!auth || !spreadsheetId) return false;

  try {
    const sheets = google.sheets({ version: "v4", auth });
    const tabTitle = await resolveTab(sheets, spreadsheetId, OTHER_PAYMENTS_TAB);

    const res = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${tabTitle}!A2:J`,
    });

    const rows = res.data.values || [];
    const cleanPaymentId = paymentId.trim().toLowerCase();

    for (const row of rows) {
      const pId = String(row[5] || "").trim().toLowerCase(); // Col F: Payment ID
      const status = String(row[8] || "").trim().toLowerCase(); // Col I: Status
      if (pId === cleanPaymentId && (status === "success" || status === "paid")) {
        return true;
      }
    }
    return false;
  } catch (err) {
    console.warn("[Other Payments Google Sheets] Deduplication check failed:", err);
    return false;
  }
}

/**
 * Logs a payment (Razorpay QR / Payment Link / other non-L1 payments) to the "Other Payments" sheet tab.
 * No WhatsApp message is ever sent for these payments.
 */
export async function logOtherPayment(
  data: OtherPaymentData
): Promise<{ success: boolean; sNo?: number | string; updatedRange?: string; message?: string }> {
  const spreadsheetId = L1_SHEET_ID;

  if (!spreadsheetId) {
    console.warn("[Other Payments] Sheet ID not configured — skipping sheet write");
    return { success: false, message: "Sheet ID not configured" };
  }

  const auth = getAuthClient();
  if (!auth) {
    console.warn("[Other Payments] Credentials not configured — skipping sheet write");
    return { success: false, message: "Credentials not configured" };
  }

  const sheets = google.sheets({ version: "v4", auth });

  try {
    const tabTitle = await resolveTab(sheets, spreadsheetId, OTHER_PAYMENTS_TAB);
    await ensureHeaders(sheets, spreadsheetId, tabTitle);

    const isPaidSuccess = /^(paid|success)$/i.test(String(data.status || "").trim());

    const cleanName = (data.name || "Customer").trim();
    const cleanPhone = (data.phone || "").replace(/\D/g, "").slice(-10);
    const cleanEmail = (data.email || "").trim();
    const cleanOrderId = (data.orderId || "").trim();
    const cleanPaymentId = (data.paymentId || "").trim();
    const cleanAmount = data.amount !== undefined && data.amount !== null ? data.amount : "";
    const cleanStatus = isPaidSuccess ? "Paid" : data.status.trim() || "Failed";
    const cleanReason = (data.reason || "").trim();

    const timestamp =
      data.timestamp ||
      new Date().toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      });

    // Check existing rows for matching Order ID or Payment ID
    const existingRes = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${tabTitle}!A2:J`,
    });

    const rows = existingRes.data.values || [];
    let existingRowIndex = -1;
    let existingSNo = "";
    let existingStatus = "";

    if (cleanOrderId || cleanPaymentId) {
      for (let i = 0; i < rows.length; i++) {
        const row = rows[i];
        const rowOrderId = String(row[4] || "").trim(); // Col E: Order ID
        const rowPaymentId = String(row[5] || "").trim(); // Col F: Payment ID

        if (
          (cleanOrderId && rowOrderId === cleanOrderId) ||
          (cleanPaymentId && rowPaymentId && rowPaymentId === cleanPaymentId)
        ) {
          existingRowIndex = i;
          existingSNo = String(row[0] || "").trim();
          existingStatus = String(row[8] || "").trim();
          break;
        }
      }
    }

    if (existingRowIndex >= 0 && /^(success|paid)$/i.test(existingStatus) && isPaidSuccess) {
      console.log(
        `[Other Payments] Payment ID ${cleanPaymentId} already recorded as Success (S.No: ${existingSNo}). Skipping duplicate write.`
      );
      return {
        success: true,
        sNo: existingSNo,
        message: "Payment already recorded",
      };
    }

    let finalSNo: number | string = "";

    if (isPaidSuccess) {
      if (existingSNo && /^\d+$/.test(existingSNo)) {
        finalSNo = parseInt(existingSNo, 10);
      } else {
        finalSNo = await getNextOtherPaymentSerialNo();
      }
    } else {
      finalSNo = "";
    }

    const rowValues = [
      finalSNo === "" ? "" : finalSNo, // Col A: S.No (only for paid success)
      cleanName,                       // Col B: Name
      cleanPhone,                      // Col C: Mobile No (Whatsapp)
      cleanEmail,                      // Col D: Email
      cleanOrderId,                    // Col E: Order ID
      cleanPaymentId,                  // Col F: Payment ID
      cleanAmount,                     // Col G: Amount
      timestamp,                       // Col H: Timestamp
      cleanStatus,                     // Col I: Status
      cleanReason,                     // Col J: Failed / Dropped Reason / Notes
    ];

    if (existingRowIndex >= 0) {
      const targetRowNum = existingRowIndex + 2;
      const updateRange = `${tabTitle}!A${targetRowNum}:J${targetRowNum}`;

      const updateRes = await sheets.spreadsheets.values.update({
        spreadsheetId,
        range: updateRange,
        valueInputOption: "USER_ENTERED",
        requestBody: {
          values: [rowValues],
        },
      });

      console.log(
        `[Other Payments] Updated existing row ${targetRowNum} (${updateRange}): ${cleanName} (${cleanPhone}) — Status: ${cleanStatus} — S.No: '${finalSNo}'`
      );

      return {
        success: true,
        sNo: finalSNo,
        updatedRange: updateRes.data.updatedRange || updateRange,
      };
    } else {
      const appendRes = await sheets.spreadsheets.values.append({
        spreadsheetId,
        range: `${tabTitle}!A:J`,
        valueInputOption: "USER_ENTERED",
        insertDataOption: "INSERT_ROWS",
        requestBody: {
          values: [rowValues],
        },
      });

      const updatedRange = appendRes.data.updates?.updatedRange || `${tabTitle}!A:J`;
      console.log(
        `[Other Payments] Appended new row to ${tabTitle}: ${cleanName} (${cleanPhone}) — Status: ${cleanStatus} — S.No: '${finalSNo}' — Range: ${updatedRange}`
      );

      return {
        success: true,
        sNo: finalSNo,
        updatedRange,
      };
    }
  } catch (error) {
    console.error("[Other Payments] Failed to log other payment:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Unknown Google Sheets error",
    };
  }
}
