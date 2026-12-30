import { NextRequest } from "next/server";
import { forwardMeetingSystemPost } from "@/backend/src/utils/meetingSystem";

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
  const status = String(body.status ?? "").trim().toLowerCase();
  if (status !== "dropped" && status !== "failed") {
    return Response.json(
      { success: false, error: 'status must be "dropped" or "failed"' },
      { status: 400 }
    );
  }

  const orderId = String(body.orderId ?? "").trim();
  const bookingRef = String(body.bookingRef ?? "").trim();
  const mobile = String(body.mobile ?? body.phone ?? "").trim();

  if (!orderId && !bookingRef && !mobile) {
    return Response.json(
      { success: false, error: "orderId, bookingRef, or mobile is required" },
      { status: 400 }
    );
  }

  const payload: Record<string, unknown> = {
    status,
    orderId,
    bookingRef,
    date: body.date !== undefined ? String(body.date).trim() : "",
    timeSlot: body.timeSlot !== undefined ? String(body.timeSlot).trim() : "",
    mobile,
    reason: body.reason !== undefined ? String(body.reason).trim() : "",
  };

  if (status === "failed" || body.paymentId !== undefined) {
    payload.paymentId = body.paymentId !== undefined ? String(body.paymentId).trim() : "";
  }

  return forwardMeetingSystemPost(
    "/api/external/payment-status",
    payload,
    "Invalid response from payment status service"
  );
}
