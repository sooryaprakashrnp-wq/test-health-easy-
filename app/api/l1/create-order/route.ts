/**
 * POST /api/l1/create-order
 *
 * Dedicated Razorpay order creation endpoint for Level 1 (L1) Remission Program (₹1499).
 * Fully independent from Google Sheets and standard webinar flow.
 */

import Razorpay from "razorpay";
import { logL1Lead } from "@/backend/src/utils/l1GoogleSheets";
import { WEBINAR_CONFIG } from "@/backend/src/config/webinar.config";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const rawKeyId =
      process.env.RAZORPAY_API_KEY_ID ||
      process.env.RAZORPAY_KEY_ID ||
      process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ||
      process.env.NEXT_PUBLIC_RAZORPAY_API_KEY_ID;

    const rawKeySecret =
      process.env.RAZORPAY_KEY_SECRET ||
      process.env.RAZORPAY_SECRET ||
      process.env.RAZORPAY_API_KEY_SECRET ||
      process.env.RAZORPAY_API_SECRET;

    const keyId = rawKeyId?.trim().replace(/^["']|["']$/g, "");
    const keySecret = rawKeySecret?.trim().replace(/^["']|["']$/g, "");

    if (!keyId || !keySecret) {
      console.error(
        `[L1 Razorpay] Missing credentials. keyId: ${keyId ? "present" : "MISSING"}, keySecret: ${keySecret ? "present" : "MISSING"}.`
      );
      return Response.json(
        {
          error: "Razorpay credentials missing on server. Please verify RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET.",
        },
        { status: 500 }
      );
    }

    const razorpay = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });

    const defaultFee = WEBINAR_CONFIG.l1ProgramFee || 1499;
    const body = await request.json();
    const {
      name,
      phone,
      email = "",
      amount = defaultFee,
    } = body;

    if (!name || !String(name).trim()) {
      return Response.json(
        { error: "Name is required" },
        { status: 400 }
      );
    }

    const cleanPhone = (phone || "").replace(/\D/g, "").slice(-10);
    if (!cleanPhone || !/^[6-9]\d{9}$/.test(cleanPhone)) {
      return Response.json(
        { error: "Valid 10-digit mobile number starting with 6-9 is required" },
        { status: 400 }
      );
    }

    // Standalone L1 Booking ID (No Google Sheet query)
    const bookingId = `L1-${Date.now().toString().slice(-6)}`;
    const payableAmount = typeof amount === "number" && amount > 0 ? amount : defaultFee;

    const options = {
      amount: Math.round(payableAmount * 100), // Razorpay in paise
      currency: "INR",
      receipt: `he_l1_${Date.now()}`,
      notes: {
        name: name.trim(),
        phone: cleanPhone,
        email: (email || "").trim(),
        bookingId,
        program: "L1",
        purpose: "21-Days Diabetes Revival Program",
      },
    };

    const order = await razorpay.orders.create(options);

    console.log(`[L1 Create Order] Order ${order.id} created for ${name.trim()} (+91 ${cleanPhone}) — ₹${payableAmount} — ${bookingId}`);

    // Asynchronously log initiated lead to L1 Google Sheet (S.No is empty for initiated)
    logL1Lead({
      name: name.trim(),
      phone: cleanPhone,
      email: (email || "").trim(),
      orderId: order.id,
      amount: payableAmount,
      status: "Initiated",
      reason: "Order created — awaiting checkout completion",
    }).catch((err) => {
      console.warn("[L1 Create Order -> Sheet Log] Error:", err);
    });

    return Response.json(
      {
        orderId: order.id,
        amount: order.amount,
        currency: order.currency,
        keyId,
        bookingId,
        program: "L1",
        price: payableAmount,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[L1 Razorpay] Failed to create order:", error);
    return Response.json(
      {
        error: "Failed to create payment order for L1",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
