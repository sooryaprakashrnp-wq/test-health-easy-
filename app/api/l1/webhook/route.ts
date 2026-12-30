/**
 * POST /api/l1/webhook
 *
 * Dedicated Razorpay Webhook endpoint for Level 1 (L1) ₹1499 Remission Program.
 * Fully independent from the webinar registration webhook.
 *
 * Handles:
 *  - payment.captured / order.paid: Logs to L1 Google Sheet (Paid) + Sends WhatsApp Confirmation
 *  - payment.failed: Logs to L1 Google Sheet (Failed) + Sends WhatsApp Recovery / Team Alert
 */

import crypto from "crypto";
import {
  logL1Lead,
  isL1PaymentAlreadyRecorded,
  logOtherPayment,
  isOtherPaymentAlreadyRecorded,
} from "@/backend/src/utils/l1GoogleSheets";
import {
  sendL1RegistrationSuccessNotification,
  sendL1UserDroppedNotification,
  notifyTeamL1Success,
  notifyTeamL1Failed,
} from "@/backend/src/utils/ownchat";
import { WEBINAR_CONFIG } from "@/backend/src/config/webinar.config";

export const dynamic = "force-dynamic";

/** Health check for Webhook URL testing */
export async function GET() {
  return Response.json(
    {
      status: "active",
      program: "L1 — 21-Day Diabetes Remission Program",
      endpoint: "/api/l1/webhook",
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}

export async function POST(request: Request) {
  try {
    // 1. Read Raw Body as text for signature verification
    const rawBody = await request.text();
    const signature = request.headers.get("x-razorpay-signature");

    const webhookSecret =
      process.env.RAZORPAY_L1_WEBHOOK_SECRET ||
      process.env.RAZORPAY_WEBHOOK_SECRET ||
      process.env.RAZORPAY_KEY_SECRET ||
      process.env.RAZORPAY_SECRET;

    if (!webhookSecret) {
      console.error("[L1 Razorpay Webhook] Missing RAZORPAY_WEBHOOK_SECRET in environment variables.");
      return Response.json(
        { error: "Webhook secret not configured on server" },
        { status: 500 }
      );
    }

    if (!signature) {
      console.error("[L1 Razorpay Webhook] Missing x-razorpay-signature header");
      return Response.json(
        { error: "Missing signature header" },
        { status: 400 }
      );
    }

    // 2. Verify HMAC SHA-256 signature
    const cleanSecret = webhookSecret.trim().replace(/^["']|["']$/g, "");
    const expectedSignature = crypto
      .createHmac("sha256", cleanSecret)
      .update(rawBody)
      .digest("hex");

    if (expectedSignature !== signature) {
      console.error("[L1 Razorpay Webhook] Invalid webhook signature");
      return Response.json(
        { error: "Invalid webhook signature" },
        { status: 400 }
      );
    }

    // 3. Parse Webhook Event Payload
    const payload = JSON.parse(rawBody);
    const event = payload.event;
    console.log(`[L1 Razorpay Webhook] Received verified event: ${event}`);

    // ── CASE A: Payment Successful (payment.captured / order.paid) ──
    if (event === "payment.captured" || event === "order.paid") {
      const paymentEntity = payload.payload?.payment?.entity;
      const orderEntity = payload.payload?.order?.entity;
      const notes = { ...(orderEntity?.notes || {}), ...(paymentEntity?.notes || {}) };

      const paymentId = paymentEntity?.id;
      const orderId = paymentEntity?.order_id || orderEntity?.id || "";

      if (!paymentId) {
        console.warn("[L1 Razorpay Webhook] No payment ID in payload:", payload);
        return Response.json({ message: "No payment ID found" }, { status: 200 });
      }

      const name = notes.name || paymentEntity?.name || "Participant";
      const phone = notes.phone || (paymentEntity?.contact ? paymentEntity.contact.replace(/\D/g, "").slice(-10) : "");
      const email = notes.email || paymentEntity?.email || "";

      const amountVal = paymentEntity?.amount
        ? Math.round(paymentEntity.amount / 100)
        : orderEntity?.amount
        ? Math.round(orderEntity.amount / 100)
        : 0;

      // ── Determine if this is strictly the L1 21-Days Revival Program from landing page ──
      const isL1LandingPage =
        notes.program === "L1" ||
        String(notes.bookingId || "").startsWith("L1-") ||
        notes.purpose === "21-Days Diabetes Revival Program" ||
        amountVal === (WEBINAR_CONFIG.l1ProgramFee || 1499);

      if (isL1LandingPage) {
        // 4. Deduplication Check in L1 Google Sheet
        const alreadyLogged = await isL1PaymentAlreadyRecorded(paymentId);
        if (alreadyLogged) {
          console.log(`[L1 Razorpay Webhook] L1 Payment ${paymentId} already recorded in L1 Google Sheet. Skipping duplicate.`);
          return Response.json(
            { status: "skipped", message: "L1 payment already recorded" },
            { status: 200 }
          );
        }

        console.log(`[L1 Razorpay Webhook] Processing L1 landing page payment ${paymentId} for ${name} (${phone}) - Amount: ₹${amountVal}`);

        // 5. Log to L1 Google Sheets (L1 Leads tab, status: Paid)
        const sheetsPromise = logL1Lead({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          orderId: orderId.trim(),
          paymentId: paymentId.trim(),
          amount: amountVal,
          status: "Paid",
          reason: "",
        }).catch((err) => {
          console.error("[L1 Razorpay Webhook -> L1 Google Sheet] Error:", err);
        });

        // 6. Send WhatsApp confirmation to participant
        const userWhatsappPromise = (phone
          ? sendL1RegistrationSuccessNotification({
              phone: phone.trim(),
              name: name.trim(),
              paymentId: paymentId.trim(),
              amount: amountVal,
              orderId: orderId.trim(),
            })
          : Promise.resolve({ success: false, error: "No phone provided" })
        ).catch((err) => {
          console.error("[L1 Razorpay Webhook -> Participant WhatsApp] Error:", err);
        });

        // 7. Send notification to Internal Team
        const teamWhatsappPromise = (phone
          ? notifyTeamL1Success({
              name: name.trim(),
              phone: phone.trim(),
              paymentId: paymentId.trim(),
              amount: amountVal,
              orderId: orderId.trim(),
            })
          : Promise.resolve({ total: 0, sent: 0, errors: [] })
        ).catch((err) => {
          console.error("[L1 Razorpay Webhook -> Team WhatsApp] Error:", err);
        });

        await Promise.allSettled([sheetsPromise, userWhatsappPromise, teamWhatsappPromise]);

        console.log(`[L1 Razorpay Webhook] Successfully processed L1 payment ${paymentId} for ${name}`);
        return Response.json(
          { status: "success", event, program: "L1", paymentId },
          { status: 200 }
        );
      }

      // ── Other Payment (Razorpay QR / Payment Link / non-L1) ──
      // Requirement:
      // 1. Record in 'Other Payments' sheet tab
      // 2. DO NOT record in 'L1 Leads' tab
      // 3. DO NOT send any WhatsApp message
      const otherAlreadyLogged = await isOtherPaymentAlreadyRecorded(paymentId);
      if (otherAlreadyLogged) {
        console.log(`[L1 Razorpay Webhook] Other payment ${paymentId} already recorded in Other Payments sheet. Skipping duplicate.`);
        return Response.json(
          { status: "skipped", message: "Other payment already recorded" },
          { status: 200 }
        );
      }

      console.log(`[L1 Razorpay Webhook] Processing Other Payment (QR / Link) ${paymentId} for ${name} (${phone}) - Amount: ₹${amountVal}`);

      const otherName = name !== "Participant" ? name : paymentEntity?.name || "Customer";
      const otherReason = notes.purpose || paymentEntity?.description || paymentEntity?.method || "Razorpay QR / Payment Link";

      await logOtherPayment({
        name: otherName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        orderId: orderId.trim(),
        paymentId: paymentId.trim(),
        amount: amountVal,
        status: "Paid",
        reason: otherReason,
      }).catch((err) => {
        console.error("[L1 Razorpay Webhook -> Other Payments Sheet] Error:", err);
      });

      console.log(`[L1 Razorpay Webhook] Successfully logged to Other Payments sheet (No WhatsApp sent) — Payment: ${paymentId}`);
      return Response.json(
        { status: "success", event, program: "Other Payments", paymentId },
        { status: 200 }
      );
    }

    // ── CASE B: Payment Failed (payment.failed) ──
    if (event === "payment.failed") {
      const paymentEntity = payload.payload?.payment?.entity;
      const orderEntity = payload.payload?.order?.entity;
      const notes = { ...(orderEntity?.notes || {}), ...(paymentEntity?.notes || {}) };

      const name = notes.name || paymentEntity?.name || "Participant";
      const phone = notes.phone || (paymentEntity?.contact ? paymentEntity.contact.replace(/\D/g, "").slice(-10) : "");
      const email = notes.email || paymentEntity?.email || "";
      const orderId = paymentEntity?.order_id || orderEntity?.id || "";
      const paymentId = paymentEntity?.id || "";

      const errorDesc =
        paymentEntity?.error_description ||
        paymentEntity?.error_reason ||
        paymentEntity?.error_code ||
        "payment_failed";

      const amountVal = paymentEntity?.amount
        ? Math.round(paymentEntity.amount / 100)
        : orderEntity?.amount
        ? Math.round(orderEntity.amount / 100)
        : 0;

      const isL1LandingPage =
        notes.program === "L1" ||
        String(notes.bookingId || "").startsWith("L1-") ||
        notes.purpose === "21-Days Diabetes Revival Program" ||
        amountVal === (WEBINAR_CONFIG.l1ProgramFee || 1499);

      if (isL1LandingPage) {
        console.log(`[L1 Razorpay Webhook] L1 Payment failed for ${name} (${phone}) — Order: ${orderId} — Reason: ${errorDesc}`);

        const siteUrl = (
          process.env.SITE_URL || "https://webinar.healtheazy.co.in"
        ).replace(/\/+$/, "");
        const resumeUrl = `${siteUrl}/21-days-revival-program`;

        // 1. Log failed lead to L1 Sheet
        const sheetPromise = logL1Lead({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          orderId: orderId.trim(),
          paymentId: paymentId.trim(),
          amount: amountVal,
          status: "Failed",
          reason: `payment_failed: ${errorDesc}`,
        }).catch((err) => {
          console.error("[L1 Razorpay Webhook -> L1 Google Sheet Failed] Error:", err);
        });

        // 2. Recovery WhatsApp to User
        const userWhatsappPromise = (phone
          ? sendL1UserDroppedNotification({
              phone: phone.trim(),
              name: name.trim(),
              orderId: orderId.trim(),
              paymentId: paymentId.trim(),
              resumeUrl,
              amount: amountVal,
              reason: errorDesc,
            })
          : Promise.resolve({ success: false, error: "No phone provided" })
        ).catch((err) => {
          console.warn("[L1 Razorpay Webhook -> L1 User Recovery WhatsApp] Error:", err);
        });

        // 3. Team Alert for Failed Payment
        const teamWhatsappPromise = (phone
          ? notifyTeamL1Failed({
              name: name.trim(),
              phone: phone.trim(),
              reason: errorDesc,
              orderId: orderId.trim(),
              paymentId: paymentId.trim(),
              amount: amountVal,
            })
          : Promise.resolve({ total: 0, sent: 0, errors: [] })
        ).catch((err) => {
          console.warn("[L1 Razorpay Webhook -> L1 Team Failed WhatsApp] Error:", err);
        });

        await Promise.allSettled([sheetPromise, userWhatsappPromise, teamWhatsappPromise]);

        return Response.json(
          { status: "logged_failed", event, program: "L1", orderId },
          { status: 200 }
        );
      }

      // Other Payment Failed
      // Log to Other Payments tab, NO WhatsApp message
      console.log(`[L1 Razorpay Webhook] Other payment failed for ${name} (${phone}) — Order: ${orderId} — Reason: ${errorDesc}`);
      const otherName = name !== "Participant" ? name : paymentEntity?.name || "Customer";

      await logOtherPayment({
        name: otherName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        orderId: orderId.trim(),
        paymentId: paymentId.trim(),
        amount: amountVal,
        status: "Failed",
        reason: `payment_failed: ${errorDesc}`,
      }).catch((err) => {
        console.error("[L1 Razorpay Webhook -> Other Payments Sheet Failed] Error:", err);
      });

      return Response.json(
        { status: "logged_failed", event, program: "Other Payments", orderId },
        { status: 200 }
      );
    }

    // ── CASE C: Other Unhandled Events ──
    return Response.json(
      { status: "ignored", event, message: `Event ${event} acknowledged` },
      { status: 200 }
    );
  } catch (error: unknown) {
    console.error("[L1 Razorpay Webhook] Critical Error:", error);
    return Response.json(
      {
        error: "Internal Server Error",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
