import { NextRequest } from "next/server";
import {
  forwardMeetingSystemPost,
  normalizeMeetingType,
} from "@/backend/src/utils/meetingSystem";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const rawBody = await request.json().catch(() => null);
  if (!rawBody || typeof rawBody !== "object") {
    return Response.json(
      { success: false, error: "Invalid request payload" },
      { status: 400 }
    );
  }

  const body = rawBody as Record<string, unknown>;
  const name = String(body.name ?? "").trim();
  const mobile = String(body.mobile ?? body.phone ?? "").trim();
  const date = String(body.date ?? "").trim();
  const timeSlot = String(body.timeSlot ?? "").trim();
  const razorpayOrderId = String(body.razorpayOrderId ?? "").trim();
  const razorpayPaymentId = String(body.razorpayPaymentId ?? "").trim();
  const razorpaySignature = String(body.razorpaySignature ?? "").trim();
  const meetingType = normalizeMeetingType(body.meetingType);

  if (!name || !mobile || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !timeSlot) {
    return Response.json(
      { success: false, error: "Name, mobile, valid date, and timeSlot are required" },
      { status: 400 }
    );
  }

  if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
    return Response.json(
      {
        success: false,
        error: "razorpayOrderId, razorpayPaymentId, and razorpaySignature are required",
      },
      { status: 400 }
    );
  }

  if (!meetingType) {
    return Response.json(
      { success: false, error: 'meetingType must be "zoom" or "call"' },
      { status: 400 }
    );
  }

  const sanitizedBody = { ...body };
  delete sanitizedBody.notes;

  return forwardMeetingSystemPost(
    "/api/external/book",
    {
      ...sanitizedBody,
      name,
      mobile,
      date,
      timeSlot,
      meetingType,
      age: body.age !== undefined ? String(body.age).trim() : "",
      occupation: body.occupation !== undefined ? String(body.occupation).trim() : "",
      bookingRef: body.bookingRef !== undefined ? String(body.bookingRef).trim() : "",
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
      source: body.source !== undefined && String(body.source).trim()
        ? String(body.source).trim()
        : "External Website",
    },
    "Invalid response from booking confirmation service"
  );
}
