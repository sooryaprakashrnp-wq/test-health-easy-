import { NextRequest } from "next/server";
import { MEETING_SYSTEM_BASE_URL, getMeetingSystemHeaders } from "@/backend/src/utils/meetingSystem";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const date = request.nextUrl.searchParams.get("date")?.trim();

  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return Response.json(
      { success: false, error: "Valid date in YYYY-MM-DD format is required" },
      { status: 400 }
    );
  }

  try {
    const upstreamRes = await fetch(
      `${MEETING_SYSTEM_BASE_URL}/api/external/available-slots?date=${encodeURIComponent(date)}`,
      {
        method: "GET",
        cache: "no-store",
        headers: getMeetingSystemHeaders(false),
      }
    );

    const data = await upstreamRes.json().catch(() => null);

    if (!upstreamRes.ok || !data) {
      return Response.json(
        {
          success: false,
          error: data?.error || "Failed to fetch available slots",
        },
        { status: upstreamRes.status || 502 }
      );
    }

    return Response.json(data, {
      status: 200,
      headers: { "Cache-Control": "no-store, max-age=0" },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to reach slots service";
    return Response.json({ success: false, error: message }, { status: 502 });
  }
}
