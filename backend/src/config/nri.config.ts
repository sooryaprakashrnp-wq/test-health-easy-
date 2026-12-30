export const NRI_CONFIG = {
  // ── 1. Program Mode & SEO Metadata ──────────────────────────────────────
  isPaid: false,
  metaTitle: "Rewire Your Metabolism | HealthEazy NRI Live Masterclass",
  metaDescription:
    "Rewire your metabolism with Dr. Praveen Raj at HealthEazy. Evidence-based metabolic reset to reverse insulin resistance, restore energy, and take charge of your health.",

  // ── 2. Program Topic Content (Edit this whenever the NRI topic changes) ──
  badge: "HealthEazy • Doctor-Led Metabolic Reset",
  badgeTa: "HealthEazy • மருத்துவர் வழிநடத்தும் மெட்டபாலிக் மீட்பு",

  headlinePrefix: "Rewire Your",
  headlineHighlight: "Metabolism",
  headlinePrefixTa: "Rewire Your",
  headlineHighlightTa: "Metabolism",

  subtitle:
    "Reset insulin resistance at the root cause, restore cellular energy, and take charge of your metabolic health naturally — guided live by Dr. Praveen Raj.",
  subtitleTa:
    "மருத்துவர் பிரவீன் ராஜ் வழிகாட்டுதலில் இன்சுலின் எதிர்ப்பை வேரிலிருந்து சரிசெய்து, உடல் ஆற்றலை மீட்டெடுத்து, உங்கள் சர்க்கரை அளவையும் வளர்சிதை மாற்றத்தையும் இயற்கையாக மேம்படுத்துங்கள்.",

  highlights: [
    "Root-cause insulin sensitivity & cellular metabolic reset",
    "Science-backed nutrition with zero starvation diets",
    "Live session with Dr. Praveen Raj & direct doctor Q&A",
  ],
  highlightsTa: [
    "வேரிலிருந்து இன்சுலின் எதிர்ப்பை சரிசெய்யும் மெட்டபாலிசம் திட்டம்",
    "பட்டினியில்லாத அறிவியல் பூர்வமான உணவு & வாழ்க்கைமுறை வழிகாட்டல்",
    "டாக்டர் பிரவீன் ராஜுடன் நேரலை வகுப்பு & நேரடி கேள்வி-பதில்",
  ],

  ctaLabel: "Register Now",
  ctaLabelTa: "இப்போதே இலவசமாக பதிவு செய்யுங்கள்",

  reassuranceText: "4.9/5 Rating • 10,000+ Diabetic Lives Impacted",
  reassuranceTextTa: "⭐ 4.9/5 மதிப்பீடு • 10,000+ நலம்பெற்றவர்கள்",

  // ── 3. Display Timings (English & Tamil) ────────────────────────────────
  eventDate: "Saturday, Dec 12, 2026",
  eventTimeIST: "9:30 PM",
  eventTimePST: "8:00 AM",
  eventTime: "9:30 PM IST / 8:00 AM PST",

  eventDateTa: "சனி, டிசம்பர் 12, 2026",
  eventTimeISTTa: "இரவு 9:30",
  eventTimePSTTa: "காலை 8:00",
  eventTimeTa: "இரவு 9:30 IST / காலை 8:00 PST",

  // ── 4. Machine-readable datetime (for Countdown Timer) ──────────────────
  eventDateISO: "2026-12-12T16:00:00.000Z",
  eventStartIST: "2026-12-12T21:30:00+05:30",

  // ── 5. Booking ID Prefix ────────────────────────────────────────────────
  bookingIdPrefix: "NRI-1212",
  bookingIdStartSeq: 0,

  // ── 6. Dedicated Google Sheet ID for NRI Registrations ──────────────────
  // Paste your dedicated NRI Google Sheet ID below
  sheetId: "",

  whatsappCommunityUrl: "https://chat.whatsapp.com/Co6cedYwFghGrlCLiSXuyS",
} as const;

export type NriConfig = typeof NRI_CONFIG;
