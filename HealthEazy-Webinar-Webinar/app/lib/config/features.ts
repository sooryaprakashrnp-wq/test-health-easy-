const readBool = (value: string | undefined, fallback = true): boolean => {
  if (value === undefined || value.trim() === "") return fallback;
  return value.toLowerCase() === "true" || value === "1";
};

export const FEATURE_FLAGS = {

  enableMetaPixel: readBool(process.env.NEXT_PUBLIC_ENABLE_META_PIXEL, true),
  enableAnalytics: readBool(process.env.NEXT_PUBLIC_ENABLE_ANALYTICS, true),
  enableCampaignTracker: readBool(
    process.env.NEXT_PUBLIC_ENABLE_CAMPAIGN_TRACKER,
    true
  ),

  showWhyJoin: readBool(process.env.NEXT_PUBLIC_SHOW_WHY_JOIN, true),
  showDifferent: readBool(process.env.NEXT_PUBLIC_SHOW_DIFFERENT, true),
  showQuiz: readBool(process.env.NEXT_PUBLIC_SHOW_QUIZ, true),
  showFoodEducation: readBool(process.env.NEXT_PUBLIC_SHOW_FOOD_EDUCATION, true),
  showOutcomes: readBool(process.env.NEXT_PUBLIC_SHOW_OUTCOMES, true),
  showSyllabus: readBool(process.env.NEXT_PUBLIC_SHOW_SYLLABUS, true),
  showBonuses: readBool(process.env.NEXT_PUBLIC_SHOW_BONUSES, true),
  showExperts: readBool(process.env.NEXT_PUBLIC_SHOW_EXPERTS, true),
  showTestimonials: readBool(process.env.NEXT_PUBLIC_SHOW_TESTIMONIALS, true),
  showBeforeJoin: readBool(process.env.NEXT_PUBLIC_SHOW_BEFORE_JOIN, true),
  showCountdownBar: readBool(process.env.NEXT_PUBLIC_SHOW_COUNTDOWN_BAR, true),
} as const;

export type FeatureFlags = typeof FEATURE_FLAGS;
