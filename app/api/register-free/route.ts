/**
 * POST /api/register-free
 *
 * Used when NEXT_IS_PAID=false.
 * Logs the lead to Google Sheets (same Sheet1 as paid registrations)
 * with paymentId marked as "FREE", then fires the OwnChat WhatsApp
 * welcome message so the attendee gets a confirmation on WhatsApp.
 *
 * The frontend also immediately opens WHATSAPP_COMMUNITY_URL in a new tab
 * — this endpoint is best-effort and does NOT block that navigation.
 */

import { appendRegistration, getNextBookingId } from "@/backend/src/utils/googleSheets";
import { sendToOwnChatFreeWebhook } from "@/backend/src/utils/ownchat";
import { sendSuccessLeadToNeoDove } from "@/backend/src/utils/neodove";
import { NRI_CONFIG } from "@/backend/src/config/nri.config";


export const dynamic = "force-dynamic";

interface RegisterFreeBody {
  name: string;
  phone: string;
  countryCode?: string;
  age?: string;
  email?: string;
  location?: string;
  profession?: string;
  campaign?: string;
  eventId?: string;
  programType?: "webinar" | "nri";
  // bookingId is now generated server-side
}

export async function POST(request: Request) {
  try {
    const body: RegisterFreeBody = await request.json();

    const {
      name,
      phone,
      countryCode,
      age,
      email,
      location,
      profession,
      campaign,
      programType = "webinar",
    } = body;

    const isNriProgram = programType === "nri";

    if (!name || !name.trim()) {
      return Response.json(
        { error: "Name is required" },
        { status: 400 }
      );
    }

    const rawDigits = (phone || "").replace(/\D/g, "");
    const isInternational = isNriProgram && countryCode && countryCode !== "+91";
    const cleanPhone = isInternational ? rawDigits : rawDigits.slice(-10);

    if (isInternational) {
      if (!/^\d{6,15}$/.test(cleanPhone)) {
        return Response.json(
          { error: "Valid mobile number (6-15 digits) is required" },
          { status: 400 }
        );
      }
    } else if (!cleanPhone || !/^[6-9]\d{9}$/.test(cleanPhone)) {
      return Response.json(
        { error: "Valid 10-digit mobile number starting with 6-9 is required" },
        { status: 400 }
      );
    }

    if (age !== undefined && String(age).trim() !== "") {
      const ageNum = Number(age);
      if (isNaN(ageNum) || !Number.isInteger(ageNum) || ageNum <= 0 || ageNum >= 120) {
        return Response.json(
          { error: "Age must be a valid integer between 1 and 119" },
          { status: 400 }
        );
      }
    }

    // Generate sequential booking ID server-side
    const bookingId = isNriProgram
      ? await getNextBookingId({
          spreadsheetId: NRI_CONFIG.sheetId,
          prefix: NRI_CONFIG.bookingIdPrefix,
          startSeq: NRI_CONFIG.bookingIdStartSeq,
        })
      : await getNextBookingId();

    const normalizedCountryCode = countryCode
      ? `+${countryCode.replace(/^\+/, "").trim()}`
      : "+91";
    const formattedPhone = isNriProgram
      ? `${normalizedCountryCode}${cleanPhone}`
      : phone;

    const campaignName = (campaign || "Direct").trim();

    console.log(
      `[Register Free${isNriProgram ? " - NRI" : ""}] New free registration: ${name} (${formattedPhone}) [Campaign: ${campaignName}] — Booking ID: ${bookingId}`
    );

    // ─── 1. Log to Google Sheets (dedicated NRI sheet or main Webinar sheet) ──
    await appendRegistration(
      {
        name,
        phone: formattedPhone,
        email: email || "",
        age: age || "",
        location: location || "",
        profession: profession || "",
        bookingId,
        paymentId: "FREE",
        campaign: campaignName,
      },
      isNriProgram ? { spreadsheetId: NRI_CONFIG.sheetId } : undefined
    ).catch((err) => {
      console.error("[Register Free] Sheets log failed:", err);
    });

    // OwnChat flow disabled for NRI programs for now
    if (!isNriProgram) {
      await sendToOwnChatFreeWebhook({
        name,
        age: age || "",
        location: location || "",
        phone,
        email: email || "",
        occupation: profession || "",
        registerId: bookingId,
        status: "registered",
      }).catch((err) => {
        console.warn("[Register Free] OwnChat webhook dispatch failed:", err);
      });
    }

    // Send SUCCESS Lead to NeoDove CRM Custom Webhook (skip for NRI programs)
    if (!isNriProgram) {
      await sendSuccessLeadToNeoDove({
        name,
        phone: formattedPhone,
        email: email || "",
        age: age || "",
        location: location || "",
        occupation: profession || "",
        registerId: bookingId,
        bookingId,
        paymentId: "FREE",
        registeredAt: new Date(),
      }).catch((err) => {
        console.warn("[Register Free] NeoDove webhook dispatch failed:", err);
      });
    }


    return Response.json({ success: true, bookingId }, { status: 200 });
  } catch (error) {
    console.error("[Register Free] Unexpected error:", error);
    return Response.json(
      {
        error: "Registration failed",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
