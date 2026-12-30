import { NextRequest, NextResponse } from "next/server";
import { generateGoogleCalendarUrl } from "@/backend/src/utils/calendar";

export const dynamic = "force-dynamic";

/**
 * GET /api/add-to-calendar
 *
 * Redirects user directly to Google Calendar with prefilled event details
 * derived from WEBINAR_CONFIG in English.
 *
 * Query Params (Optional):
 * - format: "json" (returns JSON { success: true, url } instead of redirecting)
 * - title: override event title
 * - details / description: override event description
 * - location: override event location
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const format = searchParams.get("format");
    const title = searchParams.get("title") || undefined;
    const details =
      searchParams.get("details") ||
      searchParams.get("description") ||
      undefined;
    const location = searchParams.get("location") || undefined;

    const calendarUrl = generateGoogleCalendarUrl({
      title,
      details,
      location,
    });

    // If caller explicitly requests JSON response
    if (
      format === "json" ||
      request.headers.get("accept")?.includes("application/json")
    ) {
      return NextResponse.json({
        success: true,
        url: calendarUrl,
        event: {
          title,
          calendarUrl,
        },
      });
    }

    // Default: HTTP 302 Redirect to Google Calendar
    return NextResponse.redirect(calendarUrl, 302);
  } catch (error) {
    console.error("[Add to Calendar API] Error:", error);
    return NextResponse.json(
      {
        error: "Failed to generate Google Calendar link",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

/**
 * POST /api/add-to-calendar
 *
 * Accepts JSON body to generate calendar URL or redirect.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));

    const calendarUrl = generateGoogleCalendarUrl({
      title: body.title,
      details: body.details || body.description,
      location: body.location,
    });

    return NextResponse.json({
      success: true,
      url: calendarUrl,
    });
  } catch (error) {
    console.error("[Add to Calendar API] POST Error:", error);
    return NextResponse.json(
      {
        error: "Failed to generate calendar link",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
