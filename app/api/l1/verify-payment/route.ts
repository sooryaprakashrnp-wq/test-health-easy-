/**
 * POST /api/l1/verify-payment
 *
 * Dedicated payment verification endpoint for Level 1 (L1) ₹1499 registrations.
 * Prints registration details to server console (no Sheets/OwnChat writes).
 */

import crypto from "crypto";
import { logL1Lead } from "@/backend/src/utils/l1GoogleSheets";
import {
  sendL1RegistrationSuccessNotification,
  notifyTeamL1Success,
  formatISTDateTime,
} from "@/backend/src/utils/ownchat";
import { WEBINAR_CONFIG } from "@/backend/src/config/webinar.config";

interface L1VerifyBody {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
  name: string;
  phone: string;
  email?: string;
  bookingId?: string;
  amount?: number;
}

export async function POST(request: Request) {
  try {
    const defaultFee = WEBINAR_CONFIG.l1ProgramFee || 1499;
    const body: L1VerifyBody = await request.json();

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      name,
      phone,
      email = "",
      bookingId,
      amount = defaultFee,
    } = body;

    // 1. Verify Razorpay HMAC SHA256 Signature
    const rawKeySecret =
      process.env.RAZORPAY_KEY_SECRET ||
      process.env.RAZORPAY_SECRET ||
      process.env.RAZORPAY_API_KEY_SECRET ||
      process.env.RAZORPAY_API_SECRET;

    const keySecret = rawKeySecret?.trim().replace(/^["']|["']$/g, "");

    if (!keySecret) {
      console.error("[L1 Razorpay] Missing RAZORPAY_KEY_SECRET");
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
      console.error("[L1 Razorpay] Signature verification failed");
      return Response.json(
        { error: "Payment verification failed — invalid signature" },
        { status: 400 }
      );
    }

    const finalBookingId = bookingId || `L1-${Date.now().toString().slice(-6)}`;
    const cleanPhone = (phone || "").replace(/\D/g, "").slice(-10);
    const timestamp = formatISTDateTime();

    // 2. Log verified lead to L1 Google Sheet (S.No assigned for Paid)
    const sheetResult = await logL1Lead({
      name: name.trim(),
      phone: cleanPhone,
      email: (email || "").trim(),
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      amount: amount || defaultFee,
      status: "Paid",
      reason: "",
    }).catch((err) => {
      console.error("[L1 VerifyPayment -> Google Sheets] Error:", err);
      return { success: false, sNo: undefined };
    });

    // 3. Send WhatsApp confirmation to Registered Participant (User)
    sendL1RegistrationSuccessNotification({
      phone: cleanPhone,
      name: name.trim(),
      paymentId: razorpay_payment_id,
      amount: amount || defaultFee,
      orderId: razorpay_order_id,
    }).catch((err) => {
      console.error("[L1 VerifyPayment -> Participant WhatsApp] Error:", err);
    });

    // 4. Notify Team on WhatsApp via OwnChat (template: l1_registration_success_notifier)
    notifyTeamL1Success({
      name: name.trim(),
      phone: cleanPhone,
      paymentId: razorpay_payment_id,
      amount: amount || defaultFee,
      paidAt: timestamp,
      orderId: razorpay_order_id,
    }).catch((err) => {
      console.error("[L1 VerifyPayment -> Team WhatsApp Success Notification] Error:", err);
    });






    console.log("\n═════════════════════════════════════════════════════");
    console.log("🎉 [HEALTH EAZY - L1 PAYMENT VERIFIED & RECORDED]");
    console.log(`📋 S.No:         ${sheetResult?.sNo || "N/A"}`);
    console.log(`📋 Booking ID:   ${finalBookingId}`);
    console.log(`👤 Name:         ${name.trim()}`);
    console.log(`📱 WhatsApp:     +91 ${cleanPhone}`);
    if (email) console.log(`✉️ Email:        ${email}`);
    console.log(`💳 Payment ID:   ${razorpay_payment_id}`);
    console.log(`🆔 Order ID:     ${razorpay_order_id}`);
    console.log(`💰 Amount:       ₹${amount || defaultFee}`);
    console.log(`⏰ Timestamp:    ${timestamp} (IST)`);
    console.log("═════════════════════════════════════════════════════\n");

    return Response.json(
      {
        success: true,
        sNo: sheetResult?.sNo,
        bookingId: finalBookingId,
        paymentId: razorpay_payment_id,
        program: "L1",
        price: amount || defaultFee,
        message: "L1 payment verified and logged successfully",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[L1 VerifyPayment] Error:", error);
    return Response.json(
      {
        error: "L1 Payment verification failed",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
