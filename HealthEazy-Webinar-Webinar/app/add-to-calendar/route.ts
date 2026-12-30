import { NextResponse } from "next/server";
import { generateGoogleCalendarUrl } from "@/app/lib/server/calendar";

export const dynamic = "force-dynamic";

/**
 * GET /add-to-calendar
 *
 * Vanity direct redirect URL for marketing messages, WhatsApp chats, and emails.
 * Redirects directly to Google Calendar with webinar event details (English).
 */
export async function GET() {
  const calendarUrl = generateGoogleCalendarUrl();
  return NextResponse.redirect(calendarUrl, 302);
}
