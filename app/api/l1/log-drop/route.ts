/**
 * POST /api/l1/log-drop
 *
 * Logs dropped, cancelled, or failed L1 checkout attempts to the L1 Google Sheet.
 * Target Sheet ID: 1PIgV3Q0GcALn3VOAVYzOAZdp3TEAXlci5fcA3ZffbmQ
 *
 * Rules:
 * - S.No is left empty ("") for failed/dropped leads.
 * - Columns: S.No | Name | Mobile No (Whatsapp) | Email | Order ID | Payment ID | Amount | Timestamp | Status | Failed / Dropped Reason
 */

import { logL1Lead } from "@/backend/src/utils/l1GoogleSheets";
import {
  sendL1UserDroppedNotification,
  notifyTeamL1Dropped,
  notifyTeamL1Failed,
  formatISTDateTime,
} from "@/backend/src/utils/ownchat";
import { WEBINAR_CONFIG } from "@/backend/src/config/webinar.config";

export const dynamic = "force-dynamic";

interface L1DropBody {
  name: string;
  phone: string;
  email?: string;
  orderId?: string;
  paymentId?: string;
  amount?: number;
  reason?: string;
  status?: string;
}

export async function POST(request: Request) {
  try {
    const defaultFee = WEBINAR_CONFIG.l1ProgramFee || 1499;
    const body: L1DropBody = await request.json();
    const {
      name,
      phone,
      email = "",
      orderId = "",
      paymentId = "",
      amount = defaultFee,
      reason = "modal_dismissed",
      status = "Dropped",
    } = body;

    if (!name || !phone) {
      return Response.json(
        { error: "Name and phone are required" },
        { status: 400 }
      );
    }

    const cleanPhone = (phone || "").replace(/\D/g, "").slice(-10);

    const cleanReason =
      reason || "Payment window was dismissed before completing transaction";
    const cleanStatus = status || "Dropped";

    const isPaymentFailed =
      cleanStatus.toLowerCase() === "failed" ||
      cleanReason.toLowerCase().startsWith("payment_failed");

    const resumeUrl = "https://webinar.healtheazy.co.in/21-days-revival-program";

    const sheetResult = await logL1Lead({
      name: name.trim(),
      phone: cleanPhone,
      email: (email || "").trim(),
      orderId: orderId.trim(),
      paymentId: paymentId.trim(),
      amount: amount || defaultFee,
      status: cleanStatus,
      reason: cleanReason,
    });

    const currentISTTime = formatISTDateTime();

    // ── 1. Send WhatsApp Recovery Message to the Registered User (Participant) ──
    if (cleanPhone) {
      sendL1UserDroppedNotification({
        phone: cleanPhone,
        name: name.trim(),
        orderId: orderId.trim(),
        paymentId: paymentId.trim(),
        amount: amount || defaultFee,
        reason: cleanReason,
        resumeUrl,
      }).catch((err) => {
        console.warn("[L1 LogDrop -> User WhatsApp Recovery Message] Error:", err);
      });
    }

    // ── 2. Send WhatsApp Alert to Team via OwnChat ─────────────────────────────
    if (isPaymentFailed) {
      // Template: l1_registration_failed_notifier
      notifyTeamL1Failed({
        name: name.trim(),
        phone: cleanPhone,
        amount: amount || defaultFee,
        time: currentISTTime,
        reason: cleanReason,
        orderId: orderId.trim(),
        paymentId: paymentId.trim(),
      }).catch((err) => {
        console.warn("[L1 LogDrop -> Team WhatsApp Failed Alert] Error:", err);
      });
    } else {
      // Template: l1_registration_dropped_notifier
      notifyTeamL1Dropped({
        name: name.trim(),
        phone: cleanPhone,
        droppedAt: currentISTTime,
        reason: cleanReason,
        orderId: orderId.trim(),
      }).catch((err) => {
        console.warn("[L1 LogDrop -> Team WhatsApp Dropped Alert] Error:", err);
      });
    }


    return Response.json(
      {
        success: sheetResult.success,
        message: sheetResult.message || "L1 drop logged successfully",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[L1 LogDrop] Error:", error);
    return Response.json(
      {
        error: "Failed to log L1 drop",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
