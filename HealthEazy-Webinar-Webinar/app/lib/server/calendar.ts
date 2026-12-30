import { WEBINAR_CONFIG } from "@/app/webinar.config";

export interface CalendarOptions {
  title?: string;
  details?: string;
  location?: string;
  startDate?: Date | string;
  endDate?: Date | string;
}

/**
 * Formats a Date object into Google Calendar UTC format (YYYYMMDDTHHmmssZ).
 */
export function formatToGoogleCalDate(date: Date): string {
  return date
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");
}

/**
 * Generates a full Google Calendar template URL based on WEBINAR_CONFIG and optional overrides (English).
 */
export function generateGoogleCalendarUrl(options: CalendarOptions = {}): string {
  const title = options.title || WEBINAR_CONFIG.calendarTitle;
  const details = options.details || WEBINAR_CONFIG.calendarDescription;
  const location = options.location || WEBINAR_CONFIG.calendarLocation;

  // Resolve Start & End Date
  const startInput =
    options.startDate ||
    WEBINAR_CONFIG.eventStartIST ||
    WEBINAR_CONFIG.eventDateISO;

  const startObj = startInput instanceof Date ? startInput : new Date(startInput);

  const endInput =
    options.endDate ||
    WEBINAR_CONFIG.eventEndIST ||
    new Date(startObj.getTime() + 2 * 60 * 60 * 1000);

  const endObj = endInput instanceof Date ? endInput : new Date(endInput);

  const startFormatted = formatToGoogleCalDate(
    isNaN(startObj.getTime()) ? new Date() : startObj
  );
  const endFormatted = formatToGoogleCalDate(
    isNaN(endObj.getTime())
      ? new Date(startObj.getTime() + 2 * 60 * 60 * 1000)
      : endObj
  );

  const datesParam = `${startFormatted}/${endFormatted}`;

  const queryParams = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    details: details,
    location: location,
    dates: datesParam,
  });

  return `https://calendar.google.com/calendar/render?${queryParams.toString()}`;
}
