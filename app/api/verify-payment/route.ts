/**
 * POST /api/verify-payment
 *
 * Verifies Razorpay payment signature.
 * NOTE: Google Sheets & WhatsApp are handled ONLY by /api/razorpay-webhook
 * to avoid double-entry. This route:
 *   1. Verifies signature (security check)
 *   2. Marks dropped row as converted (if user was previously dropped)
 *   3. Logs to Google Sheets & OwnChat (deduplicated with webhook)
 *   4. Returns bookingId to frontend for the success screen
 */

import crypto from "crypto";
import {
  appendRegistration,
  getNextBookingId,
  isPaymentAlreadyRecorded,
  markDroppedAsConverted,
} from "@/backend/src/utils/googleSheets";
import { sendToOwnChatPaidWebhook } from "@/backend/src/utils/ownchat";

interface VerifyPaymentBody {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
  name: string;
  age?: string | number;
  location?: string;
  phone: string;
  email: string;
  profession?: string;
  bookingId?: string; // Passed from frontend (from create-order response)
  campaign?: string;
  eventId?: string;
}

export async function POST(request: Request) {
  try {
    const body: VerifyPaymentBody = await request.json();

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      name,
      age,
      location,
      phone,
      email,
      profession,
      bookingId,
      campaign,
    } = body;

    // ─── 1. Verify Razorpay Signature ───────────────────────────────
    const rawKeySecret =
      process.env.RAZORPAY_KEY_SECRET ||
      process.env.RAZORPAY_SECRET ||
      process.env.RAZORPAY_API_KEY_SECRET ||
      process.env.RAZORPAY_API_SECRET;

    const keySecret = rawKeySecret?.trim().replace(/^["']|["']$/g, "");

    if (!keySecret) {
      console.error("[Razorpay] Missing RAZORPAY_KEY_SECRET in environment variables");
      return Response.json(
        { error: "Payment verification failed — missing server secret" },
        { status: 500 }
      );
    }

    const generatedSignature = crypto
      .createHmac("sha256", keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (generatedSignature !== razorpay_signature) {
      console.error("[Razorpay] Signature verification failed");
      return Response.json(
        { error: "Payment verification failed — invalid signature" },
        { status: 400 }
      );
    }

    console.log("[Razorpay] Payment verified successfully:", razorpay_payment_id);

    // ─── 2. Mark Dropped Row as Converted (if user was previously dropped) ──
    await markDroppedAsConverted(
      razorpay_order_id,
      razorpay_payment_id,
      phone
    ).catch((err) => {
      console.warn("[VerifyPayment] Failed to update dropped row to converted:", err);
    });

    const finalBookingId = bookingId || (await getNextBookingId());

    const trimmedPhone = (phone || "").trim();
    const isInternational =
      trimmedPhone.startsWith("+") && !trimmedPhone.startsWith("+91");
    const cleanPhone = isInternational
      ? trimmedPhone
      : trimmedPhone.replace(/\D/g, "").slice(-10);
    const cleanAge = age !== undefined && String(age).trim() !== "" ? String(age).trim() : "";

    const campaignName = (campaign || "Direct").trim();

    // ─── 4. Log to Google Sheets (Deduplicated with Webhook) ────────
    const alreadyRecorded = await isPaymentAlreadyRecorded(razorpay_payment_id);
    if (!alreadyRecorded) {
      await appendRegistration({
        name,
        age: cleanAge,
        location: location || "",
        phone: cleanPhone || phone,
        email: email || "",
        profession: profession || "",
        bookingId: finalBookingId,
        paymentId: razorpay_payment_id,
        campaign: campaignName,
      }).catch((err) => {
        console.error("[VerifyPayment -> Google Sheets] Error:", err);
      });

      // Share verified payment details to OwnChat Paid Webhook
      await sendToOwnChatPaidWebhook({
        name,
        age: age ? String(age) : "",
        location: location || "",
        phone,
        email: email || "",
        occupation: profession || "",
        registerId: finalBookingId,
        paymentId: razorpay_payment_id,
        status: "registered",
      }).catch((err) => {
        console.warn("[VerifyPayment -> OwnChat Paid Webhook] Error:", err);
      });




    }

    return Response.json(
      {
        success: true,
        bookingId: finalBookingId,
        paymentId: razorpay_payment_id,
        message: "Payment verified successfully",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[VerifyPayment] Unexpected error:", error);
    return Response.json(
      {
        error: "Payment verification failed",
        details:
          error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
