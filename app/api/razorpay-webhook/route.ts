/**
 * POST /api/razorpay-webhook
 *
 * Direct server-to-server webhook endpoint from Razorpay.
 * Ensures registrations, WhatsApp notifications, and Meta CAPI
 * are processed even if the user drops off or closes the browser
 * before the frontend verify-payment call completes.
 */

import crypto from "crypto";
import {
  appendRegistration,
  getNextBookingId,
  isPaymentAlreadyRecorded,
  appendDropped,
  markDroppedAsConverted,
} from "@/backend/src/utils/googleSheets";
import {
  logL1Lead,
  isL1PaymentAlreadyRecorded,
  logOtherPayment,
  isOtherPaymentAlreadyRecorded,
} from "@/backend/src/utils/l1GoogleSheets";
import {
  sendWhatsAppNotification,
  sendToOwnChatPaidWebhook,
  sendL1RegistrationSuccessNotification,
  sendL1UserDroppedNotification,
  notifyTeamL1Success,
  notifyTeamL1Failed,
  sendDroppedLeadNotification,
} from "@/backend/src/utils/ownchat";
import { WEBINAR_CONFIG } from "@/backend/src/config/webinar.config";

export const dynamic = "force-dynamic";

function isConsultationBookingNotes(notes: Record<string, unknown>): boolean {
  return (
    notes.purpose === "HealthEazy Expert Consultation Booking" ||
    notes.program === "consultation" ||
    notes.meetingType === "zoom" ||
    notes.meetingType === "call" ||
    Boolean(
      notes.consultationDate ||
        notes.consultationSlot ||
        notes.timeSlot ||
        notes.bookingRef
    )
  );
}

export async function GET() {
  return Response.json(
    {
      status: "active",
      message: "online and healthy",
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

    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;

    if (!webhookSecret) {
      console.error("[Razorpay Webhook] Missing RAZORPAY_WEBHOOK_SECRET in environment variables.");
      return Response.json(
        { error: "Webhook secret not configured on server" },
        { status: 500 }
      );
    }

    if (!signature) {
      console.error("[Razorpay Webhook] Missing x-razorpay-signature header");
      return Response.json(
        { error: "Missing signature header" },
        { status: 400 }
      );
    }

    // 2. Verify HMAC SHA-256 signature
    const expectedSignature = crypto
      .createHmac("sha256", webhookSecret)
      .update(rawBody)
      .digest("hex");

    if (expectedSignature !== signature) {
      console.error("[Razorpay Webhook] Invalid webhook signature");
      return Response.json(
        { error: "Invalid webhook signature" },
        { status: 400 }
      );
    }

    // 3. Parse Webhook Event Payload
    const payload = JSON.parse(rawBody);
    const event = payload.event;
    console.log(`[Razorpay Webhook] Received verified event: ${event}`);

    // Handle payment.captured or order.paid
    if (event === "payment.captured" || event === "order.paid") {
      const paymentEntity = payload.payload?.payment?.entity;
      const orderEntity = payload.payload?.order?.entity;

      const paymentId = paymentEntity?.id;
      const orderId = paymentEntity?.order_id || orderEntity?.id;
      const notes = { ...(orderEntity?.notes || {}), ...(paymentEntity?.notes || {}) };

      if (!paymentId) {
        console.warn("[Razorpay Webhook] No payment ID in payload:", payload);
        return Response.json({ message: "No payment ID" }, { status: 200 });
      }

      if (isConsultationBookingNotes(notes)) {
        console.log(
          `[Razorpay Webhook] Skipping consultation payment ${paymentId} — handled by HealthEazy Meeting System.`
        );
        return Response.json(
          { status: "skipped", message: "Consultation booking handled by Meeting System" },
          { status: 200 }
        );
      }

      const name = notes.name || paymentEntity?.name || "Participant";
      const phone = notes.phone || (paymentEntity?.contact ? paymentEntity.contact.replace(/\D/g, "").slice(-10) : "");
      const email = notes.email || paymentEntity?.email || "";
      const age = notes.age || "";
      const location = notes.location || "";
      const profession = notes.profession || "";
      const campaign = notes.campaign || "Direct";

      // ── Dedicated L1 Flow (Writes to L1 Sheet) ───────────────────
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
        const alreadyLogged = await isL1PaymentAlreadyRecorded(paymentId);
        if (alreadyLogged) {
          console.log(`[Razorpay Webhook] L1 Payment ${paymentId} already recorded in L1 Google Sheet. Skipping duplicate.`);
          return Response.json(
            { status: "skipped", message: "L1 payment already recorded" },
            { status: 200 }
          );
        }

        const sheetsPromise = logL1Lead({
          name,
          phone,
          email,
          orderId,
          paymentId,
          amount: amountVal,
          status: "Paid",
          reason: "",
        }).catch((err) => {
          console.error("[Razorpay Webhook -> L1 Google Sheet] Error:", err);
        });

        const userWhatsappPromise = (phone
          ? sendL1RegistrationSuccessNotification({
              phone,
              name,
              paymentId,
              amount: amountVal,
              orderId,
            })
          : Promise.resolve({ success: false, error: "No phone provided" })
        ).catch((err) => {
          console.error("[Razorpay Webhook -> L1 User WhatsApp Success] Error:", err);
        });

        const teamWhatsappPromise = (phone
          ? notifyTeamL1Success({
              name,
              phone,
              paymentId,
              amount: amountVal,
              orderId,
            })
          : Promise.resolve({ total: 0, sent: 0, errors: [] })
        ).catch((err) => {
          console.error("[Razorpay Webhook -> L1 Team WhatsApp Success] Error:", err);
        });

        await Promise.allSettled([sheetsPromise, userWhatsappPromise, teamWhatsappPromise]);

        console.log(`[Razorpay Webhook] Successfully processed L1 payment ${paymentId} for ${name} (${phone})`);
        return Response.json({ status: "success", event, program: "L1" }, { status: 200 });
      }

      // ── Check if standard Webinar registration ───────────────────
      const isWebinarPayment =
        (notes.bookingId && String(notes.bookingId).startsWith("HE-")) ||
        notes.purpose === "HealthEazy Masterclass Registration" ||
        (amountVal === 99 && Boolean(notes.bookingId));

      if (isWebinarPayment) {
        // Standard Webinar Deduplication Check
        const alreadyLogged = await isPaymentAlreadyRecorded(paymentId);
        if (alreadyLogged) {
          console.log(`[Razorpay Webhook] Payment ${paymentId} already recorded in Google Sheet. Skipping duplicate.`);
          return Response.json(
            { status: "skipped", message: "Payment already recorded" },
            { status: 200 }
          );
        }

        // Use bookingId from order notes (set at create-order time for consistency).
        // Fallback generates one only if notes didn't carry it.
        const bookingId = notes.bookingId || (await getNextBookingId());

        console.log(`[Razorpay Webhook] Processing registration for ${name} (${phone}) — Booking: ${bookingId} — Payment: ${paymentId}`);

        // Trigger Background Actions: Google Sheet + WhatsApp
        const sheetsPromise = appendRegistration({
          name,
          age: age ? String(age) : "",
          location: location || "",
          phone,
          email,
          profession: profession || "",
          bookingId,
          paymentId,
          campaign,
        }).catch((err) => {
          console.error("[Razorpay Webhook -> Google Sheets] Error:", err);
        });

        const whatsappPromise = (phone
          ? sendWhatsAppNotification({
              phone,
              name,
              bookingId,
              eventDate: WEBINAR_CONFIG.eventDate,
              eventTime: WEBINAR_CONFIG.eventTime,
            })
          : Promise.resolve({ success: false, error: "No phone provided" })
        ).catch((err) => {
          console.error("[Razorpay Webhook -> OwnChat Template] Error:", err);
        });

        const ownchatWebhookPromise = (phone
          ? sendToOwnChatPaidWebhook({
              name,
              age: age ? String(age) : "",
              location: location || "",
              phone,
              email: email || "",
              occupation: profession || "",
              registerId: bookingId,
              paymentId,
              status: "registered",
            })
          : Promise.resolve({ success: false, error: "No phone provided" })
        ).catch((err) => {
          console.error("[Razorpay Webhook -> OwnChat Paid Webhook] Error:", err);
        });

        const droppedConvertedPromise = (
          orderId || phone
            ? markDroppedAsConverted(orderId, paymentId, phone)
            : Promise.resolve(false)
        ).catch((err) => {
          console.error("[Razorpay Webhook -> Dropped Converted] Error:", err);
        });

        await Promise.allSettled([
          sheetsPromise,
          whatsappPromise,
          ownchatWebhookPromise,
          droppedConvertedPromise,
        ]);

        console.log(`[Razorpay Webhook] Successfully processed payment ${paymentId} — Booking: ${bookingId}`);
        return Response.json({ status: "success", event, program: "Webinar" }, { status: 200 });
      }

      // ── Other Payment (Razorpay QR / Payment Link / non-L1) ──
      // Requirement:
      // 1. Record in 'Other Payments' sheet tab
      // 2. DO NOT record in 'L1 Leads' or Webinar sheet
      // 3. DO NOT send any WhatsApp message
      const otherAlreadyLogged = await isOtherPaymentAlreadyRecorded(paymentId);
      if (otherAlreadyLogged) {
        console.log(`[Razorpay Webhook] Other payment ${paymentId} already recorded in Other Payments sheet. Skipping duplicate.`);
        return Response.json(
          { status: "skipped", message: "Other payment already recorded" },
          { status: 200 }
        );
      }

      console.log(`[Razorpay Webhook] Processing Other Payment (QR / Link) ${paymentId} for ${name} (${phone}) - Amount: ₹${amountVal}`);

      const otherName = name !== "Participant" ? name : paymentEntity?.name || "Customer";
      const otherReason = notes.purpose || paymentEntity?.description || paymentEntity?.method || "Razorpay QR / Payment Link";

      await logOtherPayment({
        name: otherName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        orderId: orderId ? String(orderId).trim() : "",
        paymentId: paymentId.trim(),
        amount: amountVal,
        status: "Paid",
        reason: otherReason,
      }).catch((err) => {
        console.error("[Razorpay Webhook -> Other Payments Sheet] Error:", err);
      });

      console.log(`[Razorpay Webhook] Successfully logged to Other Payments sheet (No WhatsApp sent) — Payment: ${paymentId}`);
      return Response.json(
        { status: "success", event, program: "Other Payments", paymentId },
        { status: 200 }
      );

    } else if (event === "payment.failed") {
      // ── Log payment failure to Dropped sheet ────────────────────────
      const paymentEntity = payload.payload?.payment?.entity;
      const orderEntity = payload.payload?.order?.entity;
      const notes = { ...(orderEntity?.notes || {}), ...(paymentEntity?.notes || {}) };

      if (isConsultationBookingNotes(notes)) {
        console.log(
          `[Razorpay Webhook] Skipping consultation failed payment — handled by HealthEazy Meeting System.`
        );
        return Response.json(
          { status: "skipped", message: "Consultation booking handled by Meeting System" },
          { status: 200 }
        );
      }

      const name = notes.name || paymentEntity?.name || "Unknown";
      const phone = notes.phone ||
        (paymentEntity?.contact ? paymentEntity.contact.replace(/\D/g, "").slice(-10) : "");
      const email = notes.email || paymentEntity?.email || "";
      const age = notes.age || "";
      const location = notes.location || "";
      const profession = notes.profession || "";

      // orderId: try payment entity first, then order entity as fallback
      const orderId = paymentEntity?.order_id || orderEntity?.id || "";
      const paymentId = paymentEntity?.id || "";

      const errorDesc =
        paymentEntity?.error_description ||
        paymentEntity?.error_reason ||
        paymentEntity?.error_code ||
        "payment_failed";

      console.log(`[Razorpay Webhook] Payment failed for ${name} (${phone}) [${location || "N/A"}] — Order: ${orderId} — ${errorDesc}`);

      // ── Determine failure routing: L1, Webinar, or Other Payments ────────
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

      // ── Dedicated L1 Failed Flow ────────────────────────────────
      if (isL1LandingPage) {
        const siteUrl = (
          process.env.SITE_URL || "https://webinar.healtheazy.co.in"
        ).replace(/\/+$/, "");
        const resumeUrl = `${siteUrl}/21-days-revival-program`;

        const sheetPromise = logL1Lead({
          name: name || "Unknown",
          phone: phone,
          email: email || "",
          orderId: orderId || "",
          paymentId: paymentId || "",
          amount: amountVal,
          status: "Failed",
          reason: `payment_failed: ${errorDesc}`,
        }).catch((err) => {
          console.error("[Razorpay Webhook -> L1 Google Sheet Failed] Error:", err);
        });

        const userFailedWhatsappPromise = (phone
          ? sendL1UserDroppedNotification({
              phone,
              name: name || "Participant",
              orderId: orderId || "",
              paymentId: paymentId || "",
              amount: amountVal,
              reason: errorDesc,
              resumeUrl,
            })
          : Promise.resolve({ success: false, error: "No phone provided" })
        ).catch((err) => {
          console.warn("[Razorpay Webhook -> L1 User WhatsApp Dropped/Failed] Error:", err);
        });

        const teamFailedWhatsappPromise = (phone
          ? notifyTeamL1Failed({
              name: name || "Unknown",
              phone: phone,
              amount: amountVal,
              reason: errorDesc,
              orderId: orderId || "",
              paymentId: paymentId || "",
            })
          : Promise.resolve({ total: 0, sent: 0, errors: [] })
        ).catch((err) => {
          console.warn("[Razorpay Webhook -> L1 Team WhatsApp Failed] Error:", err);
        });

        await Promise.allSettled([sheetPromise, userFailedWhatsappPromise, teamFailedWhatsappPromise]);

        console.log(`[Razorpay Webhook] Logged L1 failed payment — Order: ${orderId}, Payment: ${paymentId}`);
        return Response.json({ status: "success", event, program: "L1" }, { status: 200 });
      }

      const isWebinarPayment =
        (notes.bookingId && String(notes.bookingId).startsWith("HE-")) ||
        notes.purpose === "HealthEazy Masterclass Registration" ||
        (amountVal === 99 && Boolean(notes.bookingId));

      if (isWebinarPayment) {
        await appendDropped({
          name,
          phone,
          email,
          age,
          location,
          profession,
          orderId,
          reason: `payment_failed: ${errorDesc}`,
        }).catch((err) => {
          console.error("[Razorpay Webhook -> Dropped Sheet] Error:", err);
        });

        // Send dropped WhatsApp template notification
        if (phone) {
          const siteUrl = (
            process.env.SITE_URL || "https://webinar.healtheazy.co.in"
          ).replace(/\/+$/, "");
          const resumeUrl = `${siteUrl}/?name=${encodeURIComponent(name || "")}&phone=${phone}`;

          sendDroppedLeadNotification({
            phone,
            name: name || "Participant",
            orderId: orderId || "N/A",
            status: "Failed",
            amount: 99,
            reason: errorDesc,
            resumeUrl,
          }).catch((err) => {
            console.warn("[Razorpay Webhook -> Dropped WhatsApp Notification] Error:", err);
          });

          sendToOwnChatPaidWebhook({
            name,
            age: age || "",
            location: location || "",
            phone,
            email: email || "",
            occupation: profession || "",
            registerId: orderId,
            paymentId: paymentId || "",
            status: "dropped",
          }).catch((err) => {
            console.warn("[Razorpay Webhook -> Dropped OwnChat Paid Webhook] Error:", err);
          });
        }

        console.log(`[Razorpay Webhook] Dropped entry logged for failed payment — Order: ${orderId}, Payment: ${paymentId}`);
        return Response.json({ status: "success", event, program: "Webinar" }, { status: 200 });
      }

      // ── Other Payment Failed Flow ────────────────────────────────
      // Requirement:
      // 1. Record in 'Other Payments' sheet tab
      // 2. DO NOT record in 'L1 Leads' or Webinar sheet
      // 3. DO NOT send any WhatsApp message
      console.log(`[Razorpay Webhook] Other payment failed for ${name} (${phone}) — Order: ${orderId} — Reason: ${errorDesc}`);
      const otherName = name !== "Participant" && name !== "Unknown" ? name : paymentEntity?.name || "Customer";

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
        console.error("[Razorpay Webhook -> Other Payments Sheet Failed] Error:", err);
      });

      return Response.json(
        { status: "logged_failed", event, program: "Other Payments", orderId },
        { status: 200 }
      );


    } else {
      console.log(`[Razorpay Webhook] Ignored event type: ${event}`);
    }

    // Always return 200 OK so Razorpay knows the webhook was received
    return Response.json({ status: "success", event }, { status: 200 });
  } catch (error) {
    console.error("[Razorpay Webhook] Processing error:", error);
    return Response.json(
      {
        error: "Internal server error processing webhook",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
