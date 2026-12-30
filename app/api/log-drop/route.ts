/**
 * POST /api/log-drop
 *
 * Called by the frontend when:
 *   1. User dismisses the Razorpay modal without paying (reason: "modal_dismissed")
 *   2. Payment verification fails on the server (reason: "verification_failed")
 *
 * Logs the user to the "Dropped" tab in Google Sheets.
 */

import { appendDropped } from "@/backend/src/utils/googleSheets";
import {
  sendToOwnChatPaidWebhook,
  sendDroppedLeadNotification,
} from "@/backend/src/utils/ownchat";

export const dynamic = "force-dynamic";

interface LogDropBody {
  name: string;
  phone: string;
  email?: string;
  age?: string;
  location?: string;
  profession?: string;
  orderId?: string;
  paymentId?: string;
  reason: string;
  campaign?: string;
}

export async function POST(request: Request) {
  try {
    const body: LogDropBody = await request.json();

    const { name, phone, email, age, location, profession, orderId, paymentId, reason, campaign } = body;

    if (!name || !phone) {
      return Response.json(
        { error: "name and phone are required" },
        { status: 400 }
      );
    }

    const trimmedPhone = (phone || "").trim();
    const isInternational =
      trimmedPhone.startsWith("+") && !trimmedPhone.startsWith("+91");
    const cleanPhone = isInternational
      ? trimmedPhone
      : trimmedPhone.replace(/\D/g, "").slice(-10);
    const siteUrl = (
      process.env.SITE_URL || "https://webinar.healtheazy.co.in"
    ).replace(/\/+$/, "");
    const resumeUrl = `${siteUrl}${isInternational ? "/nri" : ""}/?name=${encodeURIComponent(name.trim())}&phone=${encodeURIComponent(cleanPhone)}`;

    const campaignName = (campaign || "Direct").trim();

    console.log(
      `[Log Drop] Recording dropped user: ${name} (${cleanPhone}, ${email || "no-email"}) [${location || "N/A"}] [Campaign: ${campaignName}] — reason: ${reason}`
    );

    await appendDropped({
      name,
      phone: cleanPhone,
      email: email || "",
      age: age || "",
      location: location || "",
      profession: profession || "",
      orderId: orderId || "",
      reason,
      campaign: campaignName,
    }).catch((err) => {
      console.error("[Log Drop] Failed to write to Dropped sheet:", err);
    });

    // Send WhatsApp recovery message (template: dropped) for Webinar leads
    sendDroppedLeadNotification({
      phone: cleanPhone,
      name: name.trim(),
      orderId: orderId || "N/A",
      status: "Dropped",
      amount: 99,
      reason,
      resumeUrl,
    }).catch((err) => {
      console.warn("[Log Drop -> OwnChat WhatsApp Dropped] Error:", err);
    });

    await sendToOwnChatPaidWebhook({
      name,
      age: age || "",
      location: location || "",
      phone: cleanPhone,
      email: email || "",
      occupation: profession || "",
      registerId: orderId || "",
      paymentId: paymentId || "",
      status: "dropped",
    }).catch((err) => {
      console.warn("[Log Drop] OwnChat paid webhook dispatch failed:", err);
    });

    return Response.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("[Log Drop] Unexpected error:", error);
    return Response.json(
      {
        error: "Failed to log drop",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
