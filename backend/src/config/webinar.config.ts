export const WEBINAR_CONFIG = {
  // ── 1. Display Strings ──────────────────────────────────────────────────
  // English display (tunable via NEXT_PUBLIC_WEBINAR_* in .env.local)
  eventDate: process.env.NEXT_PUBLIC_WEBINAR_DATE || "Dec 28, 2026 (Mon)",
  eventTime: process.env.NEXT_PUBLIC_WEBINAR_TIME || "7:00 PM – 9:00 PM IST",

  // Tamil display
  eventDateTa:
    process.env.NEXT_PUBLIC_WEBINAR_DATE_TA || "டிசம்பர் 28, 2026 (திங்கள்)",
  eventTimeTa:
    process.env.NEXT_PUBLIC_WEBINAR_TIME_TA || "மாலை 7:00 – 9:00 IST",

  // ── 2. Machine-readable datetime (for countdown timer & ISO) ─────────────
  eventDateISO:
    process.env.NEXT_PUBLIC_WEBINAR_DATE_ISO || "2026-12-28T13:30:00.000Z",

  // ── 3. IST datetimes for JSON-LD SEO structured data & Calendar ───────────
  eventStartIST:
    process.env.NEXT_PUBLIC_WEBINAR_START_IST || "2026-12-28T19:00:00+05:30",
  eventEndIST:
    process.env.NEXT_PUBLIC_WEBINAR_END_IST || "2026-12-28T21:00:00+05:30",

  // ── 4. Booking ID Prefix ─────────────────────────────────────────────────
  bookingIdPrefix: "HE-2812",

  bookingIdStartSeq: 0,

  sheetId: "13WVzdN2U5Jpq7BW-kJmX3WnbdysxFZAM6pvfzmP3ME0",
  l1SheetId: "1PIgV3Q0GcALn3VOAVYzOAZdp3TEAXlci5fcA3ZffbmQ",
  l1ProgramFee: 1999,

  whatsappCommunityUrl: "https://chat.whatsapp.com/Co6cedYwFghGrlCLiSXuyS",
  calendarTitle: "HealthEazy: Diabetes Remission Live Masterclass",
  calendarDescription:
    "Live 2-Hour Diabetes Remission Masterclass with Diabetologists & Health Experts.\n\n" +
    "Join 5 minutes early.",
  calendarLocation: "Zoom Live",

  // ── 5. Team Notifications (Alerts for L1 Success, Dropped, Failed) ────────
  // List of WhatsApp mobile numbers to receive instant alerts when a user registers, drops, or fails L1
  notifyTeam: [
    "919655543399",
    "918056653254",
    "918883662221"
    // "919629529916"
  ] as readonly string[],

  // ── 6. NeoDove CRM Webhook Endpoint ───────────────────────────────────────
  // Update this weekly with the active webinar campaign webhook URL
  neodoveWebhookUrl:
    "https://92609fab-7b54-4c91-8b55-84e9502969b5.neodove.com/integration/custom/849ae84a-e92e-4a45-bddb-85d031604f0a/leads",
} as const;

export type WebinarConfig = typeof WEBINAR_CONFIG;