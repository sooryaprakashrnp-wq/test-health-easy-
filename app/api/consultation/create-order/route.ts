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
  const meetingType = normalizeMeetingType(body.meetingType);

  if (!name || !mobile) {
    return Response.json(
      { success: false, error: "Client name and mobile number are required" },
      { status: 400 }
    );
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !timeSlot) {
    return Response.json(
      { success: false, error: "Valid consultation date and timeSlot are required" },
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
    "/api/external/create-order",
    {
      ...sanitizedBody,
      name,
      mobile,
      date,
      timeSlot,
      meetingType,
      age: body.age !== undefined ? String(body.age).trim() : "",
      occupation: body.occupation !== undefined ? String(body.occupation).trim() : "",
    },
    "Invalid response from booking service"
  );
}
