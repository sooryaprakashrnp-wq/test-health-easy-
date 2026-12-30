import { WEBINAR_CONFIG } from "../../../backend/src/config/webinar.config";

export type Language = "en" | "ta";

export interface PainPoint {
  icon: string;
  text: string;
}

export interface TickerItem {
  prefix?: string;
  highlight?: string;
  suffix?: string;
  text?: string;
}

export interface MasterclassMetaItem {
  label: string;
  value: string;
  sub: string;
}

export interface MasterclassBonusItem {
  icon: string;
  title: string;
  value: string;
  desc: string;
}

export interface MasterclassSectionData {
  badge: string;
  title: string;
  titleHighlight: string;
  titleSuffix: string;
  subtitle: string;
  pricing: {
    originalPrice: string;
    currentPrice: string;
    currency: string;
    discountBadge: string;
    offerNote: string;
  };
  meta: {
    targetDate?: string;
    date: MasterclassMetaItem;
    time: MasterclassMetaItem;
    platform: MasterclassMetaItem;
    language: MasterclassMetaItem;
  };
  doctor: {
    name: string;
    role: string;
    experience: string;
    badge: string;
    videoCaption: string;
    videoHint: string;
    quote: string;
  };
  countdown: {
    heading: string;
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
  };
  scarcity: {
    seatsLeft: number;
    totalSeats: number;
    seatsText: string;
    bookedPercent: string;
    urgentBadge: string;
  };
  takeawaysTitle: string;
  takeaways: Array<{ title: string; desc: string }>;
  bonusesTitle: string;
  bonuses: MasterclassBonusItem[];
  cta: {
    buttonText: string;
    buttonSubtext: string;
    guaranteeText: string;
    instantLinkNotice: string;
  };
  modal: {
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    ageLabel?: string;
    agePlaceholder?: string;
    locationLabel?: string;
    locationPlaceholder?: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    professionLabel?: string;
    professionPlaceholder?: string;
    optionalText?: string;
    summaryTitle: string;
    originalPriceLabel: string;
    discountLabel: string;
    totalPayableLabel: string;
    submitBtn: string;
    securityNote: string;
    successMessage: string;
    closeBtn: string;
    whatsappCommunityBtn?: string;
    whatsappCommunityHeading?: string;
    whatsappCommunitySubtext?: string;
  };
}

export interface RemissionSecretCard {
  sessionNumber: string;
  sessionTag: string;
  title: string;
  badge?: string;
  tagline?: string;
  points: string[];
  icon?: string;
  image?: string;
  theme?: "coral" | "cyan" | "emerald";
  keyHighlight?: string;
}

export interface RemissionSecretsSectionData {
  badge: string;
  title: string;
  titleHighlight: string;
  subtitle: string;
  trustBadge: {
    tag: string;
    text: string;
    subtext: string;
  };
  cards: RemissionSecretCard[];
  navLabels?: { num: string; label: string }[];
  urgencyBanner: {
    badge: string;
    text: string;
    subtext: string;
    ctaText: string;
    seatsLeftText: string;
  };
}

export interface TransformationTableRow {
  id: number;
  area: string;
  before: string;
  after: string;
}

export interface TransformationSectionData {
  badge: string;
  title: string;
  titleHighlight: string;
  subtitle: string;
  tableHeaders: {
    area: string;
    before: string;
    after: string;
  };
  rows: TransformationTableRow[];
  ctaText?: string;
}

export interface WebinarHostMetric {
  value: string;
  label: string;
  sublabel: string;
}

export interface WebinarHostCredentialItem {
  degree: string;
  institute: string;
  badge: string;
}

export interface WebinarHostSectionData {
  badge: string;
  eyebrowBadge?: string;
  title: string;
  titleHighlight?: string;
  titleSuffix?: string;
  subtitle?: string;
  name: string;
  roleTitle?: string;
  specialization: string;
  credentials: string;
  bioParagraphs: string[];
  highlights: string[];
  metrics?: WebinarHostMetric[];
  credentialsList?: WebinarHostCredentialItem[];
  specializations?: string[];
  quote?: string;
  quoteAuthor?: string;
  trustNotes?: string[];
  ctaText: string;
  ctaSubtext?: string;
}

export interface RemissionExpert {
  id: string;
  name: string;
  role: string;
  credentials: string;
  specialty: string;
  category: "clinical" | "nutrition";
  image: string;
  badge: string;
  focusHighlight: string;
  remissionRole: string;
  experienceTag: string;
  keySkills: string[];
}

export interface RemissionProtocolPillar {
  title: string;
  desc: string;
  expert: string;
  icon: string;
}

export interface RemissionExpertsSectionData {
  badge: string;
  title: string;
  titleHighlight: string;
  titleSuffix?: string;
  subtitle: string;
  ecosystemBadge: string;
  ecosystemTitle: string;
  ecosystemSubtitle: string;
  filterLabels: {
    all: string;
    clinical: string;
    nutrition: string;
  };
  experts: RemissionExpert[];
  protocolPillars: RemissionProtocolPillar[];
  ctaText: string;
  ctaSubtext: string;
}

export type StoryMediaType = "video" | "audio" | "text";
export type StoryCategory = "all" | "insulin" | "hba1c" | "energy" | "weight";

export interface VideoTestimonialItem {
  id: string;
  name: string;
  ageLocation: string;
  category: "insulin" | "hba1c" | "energy" | "weight";
  badge: string;
  title: string;
  quote: string;
  beforeMetric: string;
  beforeLabel: string;
  afterMetric: string;
  afterLabel: string;
  metricProgress: number;
  durationTime: string;
  videoDuration: string;
  videoPoster: string;
  videoSrc: string;
  verifiedDate: string;
  doctorEndorsement?: string;
  tags: string[];
}

export interface AudioTestimonialItem {
  id: string;
  name: string;
  ageLocation: string;
  category: "insulin" | "hba1c" | "energy" | "weight";
  badge: string;
  title: string;
  quote: string;
  audioDuration: string;
  audioVoiceType: string;
  beforeMetric: string;
  beforeLabel: string;
  afterMetric: string;
  afterLabel: string;
  metricProgress: number;
  durationTime: string;
  verifiedDate: string;
  tags: string[];
}

export interface TextTestimonialItem {
  id: string;
  name: string;
  ageLocation: string;
  rating: number;
  badge: string;
  conditionPill: string;
  quote: string;
  verifiedDate: string;
  tag?: string;
}

export interface PatientStoriesSectionData {
  badge: string;
  title: string;
  titleHighlight: string;
  titleSuffix?: string;
  subtitle: string;
  statsPill: {
    number: string;
    label: string;
    sublabel: string;
  };
  navPills: {
    video: string;
    audio: string;
    text: string;
  };
  videoSection: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    videos: VideoTestimonialItem[];
  };
  audioSection: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    audios: AudioTestimonialItem[];
    playPrompt: string;
    playing: string;
    voiceNoteTitle: string;
  };
  textSection: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    row1: TextTestimonialItem[];
    row2: TextTestimonialItem[];
    row3: TextTestimonialItem[];
  };
  videoModalLabels: {
    watchReel: string;
    patientStory: string;
    verifiedRemission: string;
    closeModal: string;
    bookMasterclass: string;
  };
  orbitalLabels?: {
    orbitHint: string;
    hoverPause: string;
    activeSpotlight: string;
    watchReelModal: string;
    listenVoiceNote: string;
    pauseOrbit: string;
    playOrbit: string;
    rotateLeft: string;
    rotateRight: string;
  };
  ctaText: string;
  ctaSubtext: string;
}

export interface ProgramForWhomCard {
  icon: string;
  title: string;
  description: string;
  tags: string[];
}

export interface ProgramForWhomSectionData {
  badge: string;
  title: string;
  titleHighlight: string;
  titleSuffix?: string;
  subtitle: string;
  cards: ProgramForWhomCard[];
  notForTitle: string;
  notForItems: string[];
  ctaText: string;
  ctaSubtext: string;
}

export interface FAQItem {
  id: string;
  category: "all" | "remission" | "masterclass" | "diet" | "medication";
  categoryBadge: string;
  question: string;
  answer: string;
  highlightPoints?: string[];
  doctorNote?: string;
  badge?: string;
}

export interface FAQCategoryTab {
  key: "all" | "remission" | "masterclass" | "diet" | "medication";
  label: string;
  icon: string;
}

export interface FAQSectionData {
  badge: string;
  title: string;
  titleHighlight: string;
  titleSuffix?: string;
  subtitle: string;
  searchPlaceholder: string;
  noResultsText: string;
  noResultsSubtext: string;
  resetFilterText: string;
  expandAllText: string;
  collapseAllText: string;
  questionsCountText: string;
  categories: FAQCategoryTab[];
  items: FAQItem[];
  helpCard: {
    badge: string;
    title: string;
    description: string;
    ctaButtonText: string;
    ctaSubtext: string;
    whatsappText: string;
    whatsappNumber: string;
    doctorName: string;
    doctorRole: string;
    responseSpeed: string;
  };
}

export interface ContentData {
  nav: {
    home: string;
    aboutDoctor: string;
    system?: string;
    transformation?: string;
    masterclass: string;
    features: string;
    about: string;
    experts?: string;
    stories?: string;
    faq?: string;
    contact: string;
    getStarted: string;
    badgeText: string;
    languageLabel: string;
    whatsappHelp?: string;
    bonusNotice?: string;
  };
  hero: {
    tagline: string;
    title: string;
    description: string;
    highlights: string[];
    painPoints: PainPoint[];
    worryHeader?: string;
    glucoseReading?: string;
    glucoseStatus?: string;
    hba1cReading?: string;
    hba1cStatus?: string;
    reassuranceNote?: string;
    ctaBtn: string;
    thoughtBubbleLabel: string;
    masterclassBadge: string;
    masterclassTitle: string;
    masterclassSubtitle: string;
    masterclassDesc: string;
    expertGuidance: string;
    seatsInfo: string;
    ratingText: string;
    seesawBadge: string;
    seesawWord: string;
    seesawTitlePrefix: string;
    seesawLine1Suffix: string;
    titleRemainingLines: string[];
    seesawTitleSuffix: string;
    seesawTooltip: string;
  };
  ticker: {
    label: string;
    items: TickerItem[];
  };
  diabetesStatsTicker?: {
    badge: string;
    items: TickerItem[];
  };
  remissionSecrets: RemissionSecretsSectionData;
  programForWhom: ProgramForWhomSectionData;
  transformation: TransformationSectionData;
  webinarHost: WebinarHostSectionData;
  remissionExperts: RemissionExpertsSectionData;
  patientStories: PatientStoriesSectionData;
  masterclass: MasterclassSectionData;
  faq: FAQSectionData;
}

export const contentDictionary: Record<Language, ContentData> = {
  en: {
    nav: {
      home: "Home",
      masterclass: "Masterclass",
      transformation: "Transformation",
      aboutDoctor: "About Doctor",
      experts: "Experts",
      system: "HealthEazy System",
      features: "Masterclass",
      about: "About Doctor",
      stories: "Success Stories",
      faq: "FAQ",
      contact: "Contact",
      getStarted: "Book Masterclass",
      badgeText: "✨ India's 1st Leading Multi-Specialist Doctor-Led Lifestyle Remission Platform",
      languageLabel: "Language",
      whatsappHelp: "Chat on WhatsApp",
      bonusNotice: "🎁 Exclusive Bonuses Included",
    },
    hero: {
      tagline: "India's 1st Leading Multi-Specialist Doctor-Led Lifestyle Remission Platform",
      title: "Are you Struggling to Keep Your Blood Sugar Levels Under Control?",
      seesawTitlePrefix: "Are you",
      seesawWord: "Struggling",
      seesawLine1Suffix: "",
      titleRemainingLines: [
        "to Keep Your<br />Blood Sugar Levels<br />Under Control?"
      ],
      seesawTitleSuffix: "to Keep Your Blood Sugar Levels Under Control?",
      seesawBadge: "The Blood Sugar Seesaw",
      seesawTooltip: "High Spikes ⬆️ vs Energy Crashes ⬇️ — Restore Natural Equilibrium",
      description: "Evidence-based clinical nutrition, metabolic reset protocols, and lifestyle strategies to break insulin resistance and take charge of your health.",
      highlights: [
        "🔬 100% Evidence-Based Clinical Framework",
        "👨‍⚕️ Diabetologists, Experts & Health Coach Support",
        "📊 Proven Reversal Roadmap",
      ],
      painPoints: [
        { text: "Blood Sugar Fluctuating Unpredictably?", icon: "📉" },
        { text: "Constant Fatigue, Energy Crashes & Brain Fog?", icon: "⚡" },
        { text: "Worried About Future Kidney, Heart & Eye Risks?", icon: "⚠️" },
      ],
      worryHeader: "Live Diabetes Concerns",
      glucoseReading: "248 mg/dL",
      glucoseStatus: "High Spike Alert",
      hba1cReading: "9.2%",
      hba1cStatus: "Critical Level",
      reassuranceNote: "100% Reversible with HealthEazy Clinical Protocol",
      ctaBtn: "Join Free Diabetes Remission Masterclass",
      thoughtBubbleLabel: "Common Diabetes Concerns",
      masterclassBadge: "🔴 LIVE INTERACTIVE MASTERCLASS",
      masterclassTitle: "Live Masterclass",
      masterclassSubtitle: "Diabetes Reversal Roadmap",
      masterclassDesc: "Discover science-backed clinical nutrition and lifestyle protocols to reverse insulin resistance naturally.",
      expertGuidance: "Led by Diabetologists, Medical Experts & Health Coaches",
      seatsInfo: "⚡ Limited Seats Available for Next Batch",
      ratingText: "4.9/5 ★★★★★ (10,000+ Diabetic Lives Impacted)",
    },
    ticker: {
      label: "ANNOUNCEMENTS",
      items: [
        { prefix: "🇮🇳 ", highlight: "India's 1st Leading Multi-Specialist Doctor-Led", suffix: " Lifestyle Remission Platform" },
        { prefix: "", highlight: "10,000+ Diabetic Lives Impacted", suffix: " Across India & Globally" },
        { prefix: "Clinically Proven ", highlight: "HbA1c Reduction Under 5.9%", suffix: " with Expert Care" },
        { prefix: "100% Science-Backed ", highlight: "Metabolic Reset Protocols", suffix: " (No Starvation Diets)" },
        { prefix: "Step-by-Step ", highlight: "Medication Freedom", suffix: " Under Doctor Supervision" },
        { prefix: "Personalized 1-on-1 Consultations with ", highlight: "Diabetologists & Health Experts", suffix: "" },
        { prefix: "Break Insulin Resistance at the ", highlight: "Root Cause Naturally", suffix: "" },
        { prefix: "Join Live Masterclass with ", highlight: "Direct Doctor Q&A Session", suffix: "" },
      ],
    },
    diabetesStatsTicker: {
      badge: "DIABETES CRISIS IN INDIA",
      items: [
        { prefix: "🚨 India has over ", highlight: "101 Million Diagnosed Diabetes Cases", suffix: " and 136 Million people with prediabetes." },
        { prefix: "⚠️ Without timely lifestyle changes, ", highlight: "millions could develop Type 2 diabetes", suffix: " within five years." },
        { prefix: "📊 Adult diabetes rates in cities like ", highlight: "Chennai and Delhi have already reached 22–24%.", suffix: "" },
      ],
    },
    remissionSecrets: {
      badge: "✨ 3 CORE SECRETS",
      title: "3 Secrets to",
      titleHighlight: "Diabetes Remission",
      subtitle: "Understand the root causes of fluctuating glucose levels and discover proven metabolic strategies for sustainable reversal.",
      trustBadge: {
        tag: "VERIFIED",
        text: "Evidence-Based Science",
        subtext: "Clinical metabolic reset without starvation diets",
      },
      cards: [
        {
          sessionNumber: "01",
          sessionTag: "Session 1 • Root Cause Clarity",
          title: "Why Are Your Blood Sugar Levels Not Staying Stable?",
          points: [
            "Why medication alone only manages symptoms, not the root cause",
            "The critical difference between glucose control and true remission",
            "The primary hidden drivers behind unexpected sugar spikes",
          ],
          image: "/secret-1-sugar.webp",
          theme: "coral",
        },
        {
          sessionNumber: "02",
          sessionTag: "Session 2 • Scientific Framework",
          title: "What Proven Changes Reverse Insulin Resistance?",
          points: [
            "How clinical nutrition, sleep architecture & stress affect glucose",
            "Why targeted movement rapidly accelerates muscle glucose uptake",
            "How cellular metabolic reset safeguards your vital organs",
          ],
          image: "/secret-2-science.webp",
          theme: "cyan",
        },
        {
          sessionNumber: "03",
          sessionTag: "Session 3 • Actionable System",
          title: "What Is the Right Step-by-Step Path to Long-Term Control?",
          points: [
            "A practical, sustainable daily routine designed for your lifestyle",
            "Structured meal sequencing and natural metabolic balance",
            "Real clinical remission case studies and verifiable lab results",
          ],
          image: "/secret-3-routine.webp",
          theme: "emerald",
        },
      ],
      navLabels: [
        { num: "01", label: "Root Cause" },
        { num: "02", label: "Scientific Framework" },
        { num: "03", label: "Actionable System" },
      ],
      urgencyBanner: {
        badge: "🔥 Free Seat Closing Soon",
        text: "Free Seat Closing Soon",
        subtext: "Limited free seats available for the upcoming live masterclass batch.",
        ctaText: "Join Diabetes Remission Masterclass",
        seatsLeftText: "14 Seats Left",
      },
    },
    programForWhom: {
      badge: "✅ THIS MASTERCLASS IS FOR YOU",
      title: "Is This Masterclass",
      titleHighlight: "Right For You?",
      titleSuffix: "",
      subtitle: "This live masterclass is specifically designed for people who are ready to take control of their blood sugar through evidence-based clinical guidance — not guesswork.",
      cards: [
        {
          icon: "💊",
          title: "On Medication or Insulin",
          description: "Taking diabetes tablets or insulin injections and want a clinical path to reduce dependency.",
          tags: ["Metformin Users", "Insulin Takers", "Multi-Tablet Patients"],
        },
        {
          icon: "📈",
          title: "High Blood Sugar",
          description: "Fasting glucose above 110 mg/dL, HbA1c above 6.0%, or unexplained post-meal spikes.",
          tags: ["Fasting > 110 mg/dL", "HbA1c > 6.0%", "Unpredictable Spikes"],
        },
        {
          icon: "🍽️",
          title: "Diet Confusion",
          description: "Overwhelmed by conflicting advice or scared to eat your favourite comfort foods.",
          tags: ["Diet Confusion", "Traditional Food Lovers", "No Starvation"],
        },
        {
          icon: "😴",
          title: "Fatigue & Low Energy",
          description: "Constant tiredness, afternoon crashes, brain fog, or restless sleep affecting daily life.",
          tags: ["Chronic Fatigue", "Brain Fog", "Sleep Disruption"],
        },
        {
          icon: "⚠️",
          title: "Fear of Complications",
          description: "Worried about kidney, heart, nerve, or eye risks and want to take proactive action now.",
          tags: ["Kidney Risk", "Heart Protection", "Neuropathy Prevention"],
        },
        {
          icon: "🧬",
          title: "Newly Diagnosed",
          description: "Recently diagnosed with Type 2 Diabetes or Prediabetes and ready to act early.",
          tags: ["New Diagnosis", "Prediabetes", "Early Intervention"],
        },
      ],
      notForTitle: "Not for you if:",
      notForItems: [
        "Looking for a magic pill or overnight cure",
        "Unwilling to make any lifestyle changes",
        "You have Type 1 Diabetes (autoimmune)",
        "Expecting results without personal effort",
      ],
      ctaText: "Yes, This Is For Me — Join Masterclass",
      ctaSubtext: "Includes 2 Hours Live Masterclass + Doctor Q&A + Exclusive Free Bonuses",
    },
    transformation: {
      badge: "THE TRANSFORMATION",
      title: "The Transformation You Can Expect",
      titleHighlight: "After This Masterclass",
      subtitle: "Clarity creates better habits. Better habits create visible progress.",
      tableHeaders: {
        area: "Focus Area",
        before: "BEFORE THIS MASTERCLASS",
        after: "AFTER THIS MASTERCLASS",
      },
      rows: [
        {
          id: 1,
          area: "Daily Diet",
          before: "Confusion about daily meals, fear of eating favourite foods, and forcing yourself into bland diets",
          after: "Freedom to enjoy your favourite home cooked meals with simple food pairing, zero starvation",
        },
        {
          id: 2,
          area: "Blood Sugar",
          before: "Unpredictable sugar spikes and sudden crashes throughout the day",
          after: "Clear understanding of why sugar rises and how to keep it steady",
        },
        {
          id: 3,
          area: "Daily Routine",
          before: "No clear daily plan — constantly guessing what works",
          after: "Simple, practical daily habits that naturally keep sugar levels under control",
        },
        {
          id: 4,
          area: "Medication",
          before: "Constant fear of taking tablets and injections for life",
          after: "A doctor-guided, step-by-step path to safely reduce medication",
        },
        {
          id: 5,
          area: "Effort & Results",
          before: "Walking and dieting every day, yet sugar numbers barely drop",
          after: "Visible drop in sugar levels and complete peace of mind",
        },
      ],
      ctaText: "Join the Live Masterclass Now",
    },
    webinarHost: {
      badge: "CHIEF MEDICAL DIRECTOR & LEAD SPEAKER",
      eyebrowBadge: "MEET YOUR HOST",
      title: "Learn Directly From",
      titleHighlight: "Dr. Praveen Raj",
      titleSuffix: "",
      subtitle: "Internationally trained diabetologist pioneering cellular metabolic reset, precision glycemic pairing, and evidence-based diabetes remission.",
      name: "Dr. Praveen Raj",
      roleTitle: "Diabetologist and Founder - HealthEazy",
      specialization: "Consultant Diabetologist & Metabolic Remission Specialist",
      credentials: "MBBS • MD (Internal Medicine) • CPCDM • MBA • FAGE",
      bioParagraphs: [
        "Dr. Praveen Raj leads a multidisciplinary team at HealthEazy, helping people with Type 2 Diabetes achieve better blood sugar control, weight loss and diabetes remission through evidence-based medical care and sustainable lifestyle changes.",
      ],
      highlights: [
        "Practising Diabetologist & Clinical Remission Specialist",
        "Specialised in Metabolic Endocrinology & Lifestyle Medicine",
        "Evidence-Based, Practical Diabetes Remission Approach",
      ],
      metrics: [
        { value: "10,000+", label: "Diabetic Lives Impacted", sublabel: "Across India & Globally" },
        { value: "12+ Yrs", label: "Clinical Excellence", sublabel: "Metabolic Endocrinology" },
        { value: "<5.9%", label: "Target HbA1c", sublabel: "Remission Benchmark" },
        { value: "100%", label: "Science-Backed", sublabel: "Zero Starvation Diets" },
      ],
      credentialsList: [
        { degree: "MBBS", institute: "Renowned Medical University", badge: "Medical Graduate" },
        { degree: "MD (Internal Medicine)", institute: "Postgraduate Medical Institute", badge: "Clinical Excellence" },
        { degree: "CPCDM", institute: "Clinical Diabetes Care Management", badge: "Board Certified" },
        { degree: "MBA", institute: "Healthcare Management", badge: "Healthcare Leadership" },
        { degree: "FAGE", institute: "Fellow of Academy of General Education", badge: "Fellowship" },
      ],
      specializations: [
        "Type 1 & Type 2 Diabetes Remission",
        "Insulin Resistance Cellular Reset",
        "Medication & Insulin De-escalation",
        "Precision Clinical Nutrition",
        "Continuous Glucose Monitoring (CGM) Analytics",
      ],
      quote: "“Diabetes is not a lifetime sentence to be managed solely with escalating pill counts. When we treat the cellular root cause of insulin resistance, sustainable remission becomes a scientific reality.”",
      quoteAuthor: "Dr. Praveen Raj, MD",
      trustNotes: [
        "Direct Live Doctor Q&A Included",
        "100% Doctor-Led Live Masterclass",
        "Evidence-Based Clinical Protocol",
      ],
      ctaText: "Join Dr. Praveen Raj's Live Masterclass",
      ctaSubtext: "Includes 2 Hours Live Masterclass + Direct Doctor Q&A + Exclusive Free Bonuses",
    },
    remissionExperts: {
      badge: "A Complete Medical Ecosystem",
      title: "Meet Your Diabetes",
      titleHighlight: "Remission Experts",
      titleSuffix: "",
      subtitle: "True diabetes remission goes far beyond blood sugar pills. Our elite multidisciplinary panel of diabetologists, gastroenterologists, dermatologists, fitness specialists, and clinical nutritionists addresses every physiological and behavioral root cause.",
      ecosystemBadge: "INTEGRATED CLINICAL PROTOCOL",
      ecosystemTitle: "Why a Multidisciplinary Panel Ensures True Remission",
      ecosystemSubtitle: "Every expert targets a crucial biological puzzle piece — from gut incretin hormones and liver fat to cortisol stress spikes, metabolic skin markers, fitness GLUT4 activation, and therapeutic meal sequencing.",
      filterLabels: {
        all: "All Remission Experts (10)",
        clinical: "Medical Specialists",
        nutrition: "Nutrition, Fitness & Coaching",
      },
      experts: [
        {
          id: "praveen",
          name: "Dr. Praveen Raj",
          role: "Diabetologist and Founder - HealthEazy",
          credentials: "MBBS • MD (Internal Medicine) • CPCDM • MBA • FAGE",
          specialty: "Clinical Diabetology & Metabolic Remission",
          category: "clinical",
          image: "/experts/praveen.webp",
          badge: "Diabetologist & Founder",
          focusHighlight: "Pioneering root-cause diabetes remission protocols and evidence-based metabolic restoration to eliminate medication dependency.",
          remissionRole: "Clinical Remission Lead",
          experienceTag: "Lead Diabetologist",
          keySkills: ["Root Cause Reversal", "Metabolic Reset", "De-escalation"],
        },
        {
          id: "karthikeyan",
          name: "Dr. Karthikeyan",
          role: "Co-Founder, Care Director",
          credentials: "MBBS",
          specialty: "Behavioral Architecture, Mindset & Habit Coaching",
          category: "clinical",
          image: "/experts/karthikeyan.webp",
          badge: "Co-Founder, Care Director",
          focusHighlight: "Structuring effortless daily adherence, behavioral habit loops, and patient monitoring ecosystems for lifelong remission.",
          remissionRole: "Mindset & Habit Architecture",
          experienceTag: "Co-Founder, Care Director",
          keySkills: ["MBBS", "Habit Coaching", "Mindset Architecture"],
        },
        {
          id: "perarasu",
          name: "Dr. Perarasu",
          role: "Gastroenterologist",
          credentials: "MBBS, MD (Int Med), DrNB (Gastro)",
          specialty: "Gastroenterology & Gut-Metabolic Health",
          category: "clinical",
          image: "/experts/perarasu.webp",
          badge: "Gastroenterologist",
          focusHighlight: "Restoring gut microbiome diversity and incretin hormone signaling to reverse fatty liver and cellular insulin resistance.",
          remissionRole: "Gut Microbiome & Liver Reset",
          experienceTag: "Gastroenterology Specialist",
          keySkills: ["Gut-Incretin Axis", "Fatty Liver Reversal", "Metabolic Absorption"],
        },
        {
          id: "sudharshan",
          name: "Dr. Sudharshan",
          role: "Consultant Psychiatrist",
          credentials: "MBBS, MD (Psychiatry)",
          specialty: "Metabolic Psychiatry & Psychosomatic Balance",
          category: "clinical",
          image: "/experts/dr_sudharshan.webp",
          badge: "Psychiatrist",
          focusHighlight: "Modulating neuro-endocrine stress pathways and brain-metabolism axes to overcome stress-induced glucose dysregulation.",
          remissionRole: "Metabolic Psychiatry & Stress Reset",
          experienceTag: "Psychiatrist",
          keySkills: ["Neuro-Endocrine Balance", "Psychosomatic Wellness", "Stress Modulation"],
        },
        {
          id: "sarvajith",
          name: "Dr. Sarvajith",
          role: "Dermatologist",
          credentials: "MBBS, MD (Derm)",
          specialty: "Dermatology & Metabolic Skin Biomarkers",
          category: "clinical",
          image: "/experts/sarvajith.webp",
          badge: "Dermatologist",
          focusHighlight: "Diagnosing and reversing cutaneous signs of high insulin resistance like Acanthosis Nigricans, skin tags, and microcirculation markers.",
          remissionRole: "Metabolic Skin Biomarkers",
          experienceTag: "Dermatology Specialist",
          keySkills: ["Acanthosis Nigricans", "Insulin Biomarkers", "Microcirculation"],
        },
        {
          id: "sivapakkiyam",
          name: "Mrs. Sivapakkiyam",
          role: "Senior Head Nutritionist",
          credentials: "M.Sc., NET, CDE",
          specialty: "Therapeutic Dietetics & Glycemic Meal Sequencing",
          category: "nutrition",
          image: "/experts/sivapakkiyam.webp",
          badge: "Senior Head Nutritionist",
          focusHighlight: "Transforming traditional South Indian culinary staples into low-glycemic, anti-inflammatory meal matrices to normalize HbA1c under 5.9%.",
          remissionRole: "Therapeutic Meal Sequencing",
          experienceTag: "Senior Head Nutritionist",
          keySkills: ["South Indian Diet Matrix", "HbA1c Reduction", "Low-Glycemic Pairing"],
        },
        {
          id: "muthulakshmi",
          name: "Ms. Muthu Lakshmi",
          role: "Health Coach & Nutritionist",
          credentials: "M.Sc (Nutrition), B.Sc FSN, D.Yoga",
          specialty: "Therapeutic Dietetics, Yoga & Metabolic Health",
          category: "nutrition",
          image: "/experts/muthulakshmi.webp",
          badge: "Health Coach & Nutritionist",
          focusHighlight: "Integrating therapeutic nutrition, clinical yoga postures, and metabolic movement to stimulate vagal tone and normalize blood sugar.",
          remissionRole: "Therapeutic Nutrition & Yoga",
          experienceTag: "Health Coach & Nutritionist",
          keySkills: ["Therapeutic Diet", "Clinical Yoga", "Metabolic Balance"],
        },
        {
          id: "ramya",
          name: "Mrs. Ramya G",
          role: "Health Coach & Nutritionist",
          credentials: "M.Sc., Food Science and Nutrition",
          specialty: "Continuous Glucose Monitoring & Lifestyle Habits",
          category: "nutrition",
          image: "/experts/ramya.webp",
          badge: "Health Coach & Nutritionist",
          focusHighlight: "Guiding patients on daily glucose monitoring, personalized meal adjustments, and building lasting remission habits.",
          remissionRole: "Patient Education & Tracking",
          experienceTag: "Health Coach & Nutritionist",
          keySkills: ["Glucose Monitoring", "Daily Habit Formation", "Patient Guidance"],
        },
        {
          id: "rajkiran",
          name: "Mr. Rajkiran S",
          role: "Fitness & Metabolic Movement Coach",
          credentials: "B.A. Public Administration, ACE Certified Fitness Coach",
          specialty: "Muscle Glucose Disposal & Functional Movement",
          category: "nutrition",
          image: "/experts/rajkiran.webp",
          badge: "ACE Certified Fitness Coach",
          focusHighlight: "Designing targeted low-impact resistance and metabolic movement protocols to activate GLUT4 glucose transporters in muscle cells.",
          remissionRole: "Metabolic Fitness & Muscle Activation",
          experienceTag: "ACE Certified Fitness Coach",
          keySkills: ["GLUT4 Activation", "Functional Training", "Metabolic Conditioning"],
        },
        {
          id: "sneha",
          name: "Ms. Sneha",
          role: "Psychiatric Social Worker",
          credentials: "M.S.W, M.Phil",
          specialty: "Circadian Rhythm, Stress Modulation & Mindset Conditioning",
          category: "nutrition",
          image: "/experts/sneha.webp",
          badge: "Psychiatric Social Worker",
          focusHighlight: "Resolving emotional eating triggers, resetting circadian sleep rhythms, and building frictionless habit loops for sustainable adherence.",
          remissionRole: "Stress, Sleep & Habit Architecture",
          experienceTag: "Psychiatric Social Worker",
          keySkills: ["Circadian Rest", "Stress Modulation", "Habit Architecture"],
        },
      ],
      protocolPillars: [
        {
          title: "Root Cause Remission",
          desc: "Evidence-based metabolic restoration & de-escalation",
          expert: "Dr. Praveen Raj (Diabetologist & Founder)",
          icon: "Stethoscope",
        },
        {
          title: "Gut & Liver Axis",
          desc: "Targeted incretin signaling & microbiome reset",
          expert: "Dr. Perarasu (Gastroenterologist)",
          icon: "Activity",
        },
        {
          title: "Insulin Skin Biomarkers",
          desc: "Cutaneous insulin resistance detection & reversal",
          expert: "Dr. Sarvajith (Dermatologist)",
          icon: "Sparkles",
        },
        {
          title: "Glycemic Diet Matrix",
          desc: "Traditional meal sequencing for HbA1c under 5.9%",
          expert: "Mrs. Sivapakkiyam (Senior Head Nutritionist)",
          icon: "Salad",
        },
        {
          title: "Fitness & Muscle GLUT4",
          desc: "Targeted metabolic exercises for glucose uptake",
          expert: "Mr. Rajkiran S (ACE Certified Fitness Coach)",
          icon: "Zap",
        },
        {
          title: "Sleep, Stress & Habits",
          desc: "Circadian rhythm reset & stress hormone balance",
          expert: "Ms. Sneha (Psychiatric Social Worker)",
          icon: "HeartHandshake",
        },
      ],
      ctaText: "Join the Masterclass to Consult Our Experts",
      ctaSubtext: "Gain access to the full multidisciplinary remission framework for just ₹99",
    },
    patientStories: {
      badge: "🌟 REAL TRANSFORMATIONS & PROVEN RESULTS",
      title: "Real Patient Stories,",
      titleHighlight: "Real Clinical Freedom",
      titleSuffix: "— Multi-Modal Evidence",
      subtitle: "Explore authentic journeys across Video Reels, WhatsApp Voice Notes, and Verified Community Reviews. See how 10,000+ patients broke insulin resistance and reclaimed active, joyful lives.",
      statsPill: {
        number: "10,000+",
        label: "Diabetic Lives Impacted",
        sublabel: "94.2% Medication Reduction Rate",
      },
      navPills: {
        video: "🎬 Video Testimonials",
        audio: "🎙️ Voice Notes",
        text: "💬 Written Reviews",
      },
      videoSection: {
        badge: "Real Patient Story • Clinical Evidence",
        title: "True Healing Journeys.",
        titleHighlight: "Enduring Recovery.",
        subtitle: "Watch how personalized clinical protocols and root-cause nutrition restored natural health and active vitality.",
        videos: [
          {
            id: "video-feedback-main",
            name: "Verified Patient Story",
            ageLocation: "Chennai, Tamil Nadu",
            category: "insulin",
            badge: "🎉 100% Doctor-Led Remission",
            title: "Strategic Healing. Sustainable Remission.",
            quote: "“From unpredictable blood sugar spikes to steady energy and healthy numbers — watch how doctor-led guidance restored natural metabolic rhythm.”",
            beforeMetric: "High Spikes • Heavy Fatigue",
            beforeLabel: "Before Protocol",
            afterMetric: "Stable Sugar • Active Vitality",
            afterLabel: "Post Remission",
            metricProgress: 95,
            durationTime: "2:30 Mins",
            videoDuration: "2:30",
            videoPoster: "/videos/feedback-poster.webp",
            videoSrc: "/videos/Media_001.mp4",
            verifiedDate: "Verified Experience",
            doctorEndorsement: "Dr. Praveen Raj MD Clinical Protocol",
            tags: ["Metabolic Reset", "Diabetes Remission", "Chennai"],
          },
          {
            id: "video-feedback-2",
            name: "Verified Patient Transformation",
            ageLocation: "Tamil Nadu",
            category: "energy",
            badge: "🌟 100% Doctor-Led Remission",
            title: "Overcoming Diabetes. Reclaiming Vitality.",
            quote: "“Doctor-guided lifestyle reset and targeted nutrition restored my daily energy and freedom from diabetes worries.”",
            beforeMetric: "Daily Fatigue • High Sugar",
            beforeLabel: "Before Protocol",
            afterMetric: "High Stamina • Stable Sugar",
            afterLabel: "Post Remission",
            metricProgress: 96,
            durationTime: "3:19 Mins",
            videoDuration: "3:19",
            videoPoster: "/videos/feedback-poster-2.webp",
            videoSrc: "/videos/Media_002.mp4",
            verifiedDate: "Verified Experience",
            doctorEndorsement: "Dr. Praveen Raj MD Clinical Protocol",
            tags: ["Metabolic Reset", "Active Vitality", "Tamil Nadu"],
          },
        ],
      },
      audioSection: {
        badge: "🎙️ PORTION 2 • AUDIO VOICE TESTIMONIALS",
        title: "Voice of Recovery —",
        titleHighlight: "Real WhatsApp Voice Notes",
        subtitle: "Hear authentic, unedited voice messages sent by patients after breaking free from decades of blood sugar struggle.",
        playPrompt: "Tap to Listen Audio Experience",
        playing: "Playing Voice Note...",
        voiceNoteTitle: "WhatsApp Voice Note",
        audios: [
          {
            id: "audio-meenakshi",
            name: "Meenakshi Sundaram",
            ageLocation: "54 Yrs • Coimbatore",
            category: "hba1c",
            badge: "📉 HbA1c 9.6% ➔ 5.9% Normal",
            title: "“Listen to how my 8-year high sugar dropped to normal range without starving”",
            quote: "“I followed the traditional South Indian glycemic pairing method. Without missing my favourite foods, my HbA1c dropped to 5.9% in just 2.5 months. Listen to my raw voice experience!”",
            audioDuration: "0:48",
            audioVoiceType: "WhatsApp Voice Note (Coimbatore)",
            beforeMetric: "9.6% HbA1c • 230 Fasting",
            beforeLabel: "8 Years High Sugar",
            afterMetric: "5.9% HbA1c • 94 Fasting",
            afterLabel: "In 75 Days",
            metricProgress: 95,
            durationTime: "75 Days",
            verifiedDate: "Verified • July 2026",
            tags: ["HbA1c Drop", "Glycemic Pairing", "South Indian Diet"],
          },
          {
            id: "audio-senthil",
            name: "Senthil Nathan",
            ageLocation: "51 Yrs • Tiruchirappalli",
            category: "insulin",
            badge: "🎉 Stopped 3 Diabetic Tablets",
            title: "“Doctor systematically de-escalated my medicines down to zero”",
            quote: "“Taking 3 pills every day felt like an endless trap. Dr. Praveen's team addressed my fatty liver and cellular insulin resistance. Today my fasting sugar is 98 mg/dL without single tablet.”",
            audioDuration: "0:54",
            audioVoiceType: "WhatsApp Voice Note (Trichy)",
            beforeMetric: "3 Daily Tablets • HbA1c 8.9%",
            beforeLabel: "High Drug Burden",
            afterMetric: "Zero Tablets • HbA1c 6.1%",
            afterLabel: "Medication-Free",
            metricProgress: 89,
            durationTime: "60 Days",
            verifiedDate: "Verified • August 2026",
            tags: ["Zero Pills", "Fatty Liver Reset", "Doctor Guided"],
          },
          {
            id: "audio-kavitha",
            name: "Kavitha Mohan",
            ageLocation: "43 Yrs • Salem",
            category: "energy",
            badge: "🌟 Chronic Fatigue & Brain Fog Reversible",
            title: "“Waking up with immense vitality and stable sugar every single morning”",
            quote: "“By 4 PM, I used to feel completely drained and couldn't even walk 500 meters. Now I easily walk 5 kilometers every morning and stay super active with my family all day.”",
            audioDuration: "0:42",
            audioVoiceType: "WhatsApp Voice Note (Salem)",
            beforeMetric: "Chronic Fatigue • Fasting 180",
            beforeLabel: "Severe Exhaustion",
            afterMetric: "High Energy • Fasting 95",
            afterLabel: "Vibrant Daily Life",
            metricProgress: 90,
            durationTime: "45 Days",
            verifiedDate: "Verified • August 2026",
            tags: ["Energy Surge", "Circadian Rest", "Active Lifestyle"],
          },
          {
            id: "audio-anand",
            name: "Anand Krishnan",
            ageLocation: "44 Yrs • Coimbatore",
            category: "hba1c",
            badge: "🥗 Glycemic Pairing & Zero Sugar Spikes",
            title: "“Traditional rice & sambar without post-meal sugar spikes”",
            quote: "“I never believed I could eat traditional South Indian food and keep my sugar under 135 mg/dL. The meal order technique taught in the masterclass works wonders!”",
            audioDuration: "0:46",
            audioVoiceType: "WhatsApp Voice Note (Coimbatore)",
            beforeMetric: "PPBS 270 mg/dL",
            beforeLabel: "Severe Sugar Spikes",
            afterMetric: "PPBS 135 mg/dL",
            afterLabel: "Controlled Glycemia",
            metricProgress: 92,
            durationTime: "50 Days",
            verifiedDate: "Verified • July 2026",
            tags: ["Meal Sequencing", "PPBS Control", "South Indian Meals"],
          },
          {
            id: "audio-priya",
            name: "Priya Vimal",
            ageLocation: "39 Yrs • Chennai",
            category: "weight",
            badge: "⚡ 8kg Weight Loss & Normal HbA1c",
            title: "“Lost 8kg visceral fat and HbA1c normalized to 5.6%”",
            quote: "“Overcoming insulin resistance completely eliminated my afternoon brain fog. I wake up energized and ready to take on the day!”",
            audioDuration: "0:38",
            audioVoiceType: "WhatsApp Voice Note (Chennai)",
            beforeMetric: "78 kg • HbA1c 8.4%",
            beforeLabel: "High Insulin Resistance",
            afterMetric: "70 kg • HbA1c 5.6%",
            afterLabel: "Fit & Healthy",
            metricProgress: 93,
            durationTime: "60 Days",
            verifiedDate: "Verified • August 2026",
            tags: ["Weight Loss", "Vitality", "Normal HbA1c"],
          },
        ],
      },
      textSection: {
        badge: "💬 PORTION 3 • 10,000+ VERIFIED PATIENT REVIEWS",
        title: "Continuous Stream of",
        titleHighlight: "Real Clinical Turnarounds",
        subtitle: "Hover over any review to pause and read. 3 continuous marquee rows of real patients sharing their health triumphs.",
        row1: [
          {
            id: "text-1",
            name: "Dr. Balasubramanian",
            ageLocation: "62 Yrs • Madurai",
            rating: 5,
            badge: "⚡ 11kg Fat Loss & High Energy",
            conditionPill: "📉 HbA1c 9.2% ➔ 5.7%",
            quote: "“Visceral fat reset healed my insulin resistance. Lost 11kg in 4 months and my energy is higher than in my 40s!”",
            verifiedDate: "Verified • May 2026",
            tag: "Visceral Reset",
          },
          {
            id: "text-2",
            name: "Kavitha Mohan",
            ageLocation: "43 Yrs • Salem",
            rating: 5,
            badge: "🌟 Extreme Vitality",
            conditionPill: "⚡ Fasting 180 ➔ 95 mg/dL",
            quote: "“No more 4 PM exhaustion and energy crashes. Walking 5 kilometers every single morning with pure vitality!”",
            verifiedDate: "Verified • Aug 2026",
            tag: "Energy Surge",
          },
          {
            id: "text-3",
            name: "Karthik Raghavan",
            ageLocation: "48 Yrs • Chennai",
            rating: 5,
            badge: "💉 35 Units Insulin Stopped",
            conditionPill: "🎉 Insulin 35U ➔ 0 Units",
            quote: "“Stopped 35 units of insulin in 90 days. My diabetologist was astonished by my pristine lab reports!”",
            verifiedDate: "Verified • Jun 2026",
            tag: "Insulin Free",
          },
          {
            id: "text-4",
            name: "Anand Krishnan",
            ageLocation: "44 Yrs • Coimbatore",
            rating: 5,
            badge: "🥗 Glycemic Pairing",
            conditionPill: "📊 PPBS 270 ➔ 135 mg/dL",
            quote: "“The South Indian meal sequencing method is magical. Eating rice and sambar with zero post-meal spike!”",
            verifiedDate: "Verified • Jul 2026",
            tag: "Food Sequencing",
          },
          {
            id: "text-5",
            name: "Geetha R.",
            ageLocation: "50 Yrs • Tirunelveli",
            rating: 5,
            badge: "💉 Injection Free",
            conditionPill: "🛡️ 24U Insulin ➔ 0 Units",
            quote: "“Freed from painful daily insulin needles and fear of hypo spikes. Stable sugars and peaceful sleep.”",
            verifiedDate: "Verified • May 2026",
            tag: "Zero Injections",
          },
          {
            id: "text-6",
            name: "Muthukumar S.",
            ageLocation: "57 Yrs • Trichy",
            rating: 5,
            badge: "🔬 Fatty Liver Healed",
            conditionPill: "🧬 Grade 2 Fatty Liver ➔ Normal",
            quote: "“Reversed severe fatty liver Grade 2 and brought HbA1c to 5.9%. HealthEazy clinical approach is life changing!”",
            verifiedDate: "Verified • Aug 2026",
            tag: "Liver Protocol",
          },
        ],
        row2: [
          {
            id: "text-7",
            name: "Senthil Nathan",
            ageLocation: "51 Yrs • Trichy",
            rating: 5,
            badge: "💊 3 Tablets Stopped",
            conditionPill: "🎉 3 Pills ➔ 0 Pills Daily",
            quote: "“Doctor systematically eliminated all 3 daily tablets. My morning fasting is now 98 mg/dL consistently!”",
            verifiedDate: "Verified • Aug 2026",
            tag: "Zero Pills",
          },
          {
            id: "text-8",
            name: "Meenakshi Sundaram",
            ageLocation: "54 Yrs • Coimbatore",
            rating: 5,
            badge: "📉 8 Yrs Sugar Dropped",
            conditionPill: "📉 HbA1c 9.6% ➔ 5.9%",
            quote: "“8 years of uncontrolled high sugar dropped to 5.9% in just 75 days without starving or bitter medicines!”",
            verifiedDate: "Verified • Jul 2026",
            tag: "Root Cause",
          },
          {
            id: "text-9",
            name: "Lakshmi Narayanan",
            ageLocation: "46 Yrs • Bangalore",
            rating: 5,
            badge: "🔬 Lab Proven",
            conditionPill: "📉 HbA1c 10.8% ➔ 6.0%",
            quote: "“Saved from high kidney risk. HbA1c reduced from 10.8% to 6.0% with gut microbiome reset and sleep protocol.”",
            verifiedDate: "Verified • Jul 2026",
            tag: "Organ Protection",
          },
          {
            id: "text-10",
            name: "Venkatesh Subramanian",
            ageLocation: "58 Yrs • Thanjavur",
            rating: 5,
            badge: "🛡️ 12 Yrs Diabetes In Remission",
            conditionPill: "💊 Stopped Metformin & Glimepiride",
            quote: "“12 years on heavy diabetic medications stopped completely. The best clinical health decision of my life.”",
            verifiedDate: "Verified • Jun 2026",
            tag: "Full Remission",
          },
          {
            id: "text-11",
            name: "Priya Vimal",
            ageLocation: "39 Yrs • Madurai",
            rating: 5,
            badge: "🌸 PCOS & Pre-diabetes Reversal",
            conditionPill: "⚖️ Fasting Insulin 22 ➔ 6 μIU/mL",
            quote: "“PCOS and pre-diabetes reversed together. Lost 8kg and period cycle is completely natural and regular.”",
            verifiedDate: "Verified • Jul 2026",
            tag: "Hormone Reset",
          },
          {
            id: "text-12",
            name: "Saravanan K.",
            ageLocation: "56 Yrs • Erode",
            rating: 5,
            badge: "📉 14 Yrs Remission",
            conditionPill: "🎉 4 Medicines ➔ 0 Medicine",
            quote: "“4 medicines to zero medicine in 100 days. Quarterly lab tests consistently stay at 5.7% HbA1c.”",
            verifiedDate: "Verified • Jun 2026",
            tag: "14 Yrs Free",
          },
        ],
        row3: [
          {
            id: "text-13",
            name: "Ramesh Chandran",
            ageLocation: "52 Yrs • Vellore",
            rating: 5,
            badge: "📉 Fasting Sugar Normal",
            conditionPill: "⚡ Fasting 220 ➔ 92 mg/dL",
            quote: "“My morning fasting sugar dropped from 220 to 92 mg/dL. I feel 15 years younger, lighter and energized!”",
            verifiedDate: "Verified • Jul 2026",
            tag: "Morning Spikes",
          },
          {
            id: "text-14",
            name: "Radhika Srinivasan",
            ageLocation: "47 Yrs • Chennai",
            rating: 5,
            badge: "🥗 No Starvation Diet",
            conditionPill: "📉 HbA1c 8.8% ➔ 5.6%",
            quote: "“No strict starvation or crash diets. The food pairing and circadian rhythm worked wonders for my health.”",
            verifiedDate: "Verified • Jun 2026",
            tag: "Circadian Rhythm",
          },
          {
            id: "text-15",
            name: "Nithya Parthasarathy",
            ageLocation: "41 Yrs • Tiruppur",
            rating: 5,
            badge: "⚡ Zero Sugar Cravings",
            conditionPill: "🧬 Triglycerides 280 ➔ 118",
            quote: "“Post-meal drowsiness and constant sweet cravings disappeared within the first 2 weeks of following the protocol.”",
            verifiedDate: "Verified • Aug 2026",
            tag: "Craving Freedom",
          },
          {
            id: "text-16",
            name: "Sundaramurthy P.",
            ageLocation: "65 Yrs • Pondicherry",
            rating: 5,
            badge: "🦶 Neuropathy Relieved",
            conditionPill: "🌟 Nerve Sensation Restored",
            quote: "“Neuropathy foot burning sensation stopped. Blood flow and stamina restored naturally with targeted nutrition.”",
            verifiedDate: "Verified • May 2026",
            tag: "Nerve Health",
          },
          {
            id: "text-17",
            name: "Deepa Ravichandran",
            ageLocation: "45 Yrs • Dindigul",
            rating: 5,
            badge: "❤️ Lipid & Sugar Normal",
            conditionPill: "📊 Cholesterol 260 ➔ 174",
            quote: "“Cholesterol and blood sugar normalized simultaneously without statins or heavy pills. Truly scientific.”",
            verifiedDate: "Verified • Jul 2026",
            tag: "Lipid Balance",
          },
          {
            id: "text-18",
            name: "Vijay Anand",
            ageLocation: "49 Yrs • Kanchipuram",
            rating: 5,
            badge: "🛡️ Kidney Health Protected",
            conditionPill: "🔬 eGFR Normal • HbA1c 5.7%",
            quote: "“From fearing dialysis to achieving pristine kidney markers and 5.7% HbA1c in 4 months. Forever grateful!”",
            verifiedDate: "Verified • Aug 2026",
            tag: "Kidney Care",
          },
        ],
      },
      videoModalLabels: {
        watchReel: "Watch Transformation Story",
        patientStory: "Patient Remission Journey",
        verifiedRemission: "Verified Clinical Remission",
        closeModal: "Close Story",
        bookMasterclass: "Join Live Masterclass Now",
      },
      orbitalLabels: {
        orbitHint: "✨ Continuous orbital loop • Hover to pause • Click to watch full reel",
        hoverPause: "Rotation Paused (Hovering)",
        activeSpotlight: "Active Spotlight Reel",
        watchReelModal: "Watch Full Reel",
        listenVoiceNote: "Listen WhatsApp Voice Note",
        pauseOrbit: "Pause Orbit",
        playOrbit: "Resume Orbit",
        rotateLeft: "Previous Story",
        rotateRight: "Next Story",
      },
      ctaText: "Start Your Remission Journey Today",
      ctaSubtext: "Join 10,000+ patients who took back control of their blood sugar",
    },
    masterclass: {
      badge: "🔴 UPCOMING LIVE INTERACTIVE MASTERCLASS",
      title: "Diabetes Remission",
      titleHighlight: "Masterclass",
      titleSuffix: "— Break Insulin Resistance",
      subtitle: "Join our landmark 2-hour clinical masterclass. Learn the step-by-step scientific roadmap to improve your lifestyle, normalize HbA1c, reduce medication dependency, and regain daily vitality.",
      pricing: {
        originalPrice: "₹999",
        currentPrice: "₹99",
        currency: "₹",
        discountBadge: "90% OFF SPECIAL OFFER",
        offerNote: "⚡ Valid for the first 100 registrations only",
      },
      meta: {
        targetDate: WEBINAR_CONFIG.eventStartIST || WEBINAR_CONFIG.eventDateISO,
        date: {
          label: "Date",
          value: WEBINAR_CONFIG.eventDate,
          sub: "Live Evening Batch",
        },
        time: {
          label: "Time",
          value: WEBINAR_CONFIG.eventTime,
          sub: "2 Hours Interactive (IST)",
        },
        platform: {
          label: "Platform",
          value: "Zoom Live HD",
          sub: "Direct Doctor Q&A Access",
        },
        language: {
          label: "Language",
          value: "Tamil",
          sub: "Bilingual Presentation",
        },
      },
      doctor: {
        name: "Dr. Praveen Raj",
        role: "MBBS, MD (Internal Medicine), CPCDM, MBA, FAGE",
        experience: "Diabetologist and Founder - HealthEazy",
        badge: "FOUNDER & SPECIALIST",
        videoCaption: "“Diabetes is not a life sentence. Breaking insulin resistance restores normal blood sugar without extreme starvation diets.”",
        videoHint: "Click to watch Dr. Praveen Raj explain Diabetes Reversal",
        quote: "Learn how we helped 10,000+ people bring their HbA1c below 5.9% safely.",
      },
      countdown: {
        heading: "Masterclass Starts In",
        days: "Days",
        hours: "Hours",
        minutes: "Mins",
        seconds: "Secs",
      },
      scarcity: {
        seatsLeft: 14,
        totalSeats: 100,
        seatsText: "Hurry! Only 14 seats remaining for this live batch",
        bookedPercent: "86% Seats Reserved",
        urgentBadge: "🔥 Selling Fast",
      },
      takeawaysTitle: "What You Will Master in This 2-Hour Intensive:",
      takeaways: [
        {
          title: "The Insulin Resistance Reset",
          desc: "Understand the biological root cause of blood sugar spikes and how to restore/improve cellular insulin sensitivity.",
        },
        // {
        //   title: "Smart Nutrition Without Starvation",
        //   desc: "How to eat traditional foods with strategic glycemic pairing so glucose stays steady post-meal.",
        // },
        {
          title: "Safe Medication De-escalation Protocol",
          desc: "Learn how patients systematically reduce dependence on pills and insulin under clinical monitoring.",
        },
        {
          title: "Live Doctor Q&A & Personalized Audit",
          desc: "Ask your personal health questions directly to Diabetologists & Health Experts in real-time.",
        },
      ],
      bonusesTitle: "Exclusive Free Bonuses Included:",
      bonuses: [
        {
          icon: "🥗",
          title: "Personalized Diabetes Diet Roadmap PDF",
          value: "Free Bonus",
          desc: "A 7-day meal matrix crafted for Indian households with delicious diabetic-safe recipes.",
        },
        {
          icon: "🎥",
          title: "Lifetime HD Masterclass Recording Access",
          value: "Free Bonus",
          desc: "Rewatch key segments and clinical demonstrations whenever you need refresher guidance.",
        },
        {
          icon: "📊",
          title: "HbA1c & Glucose Tracker Template",
          value: "Free Bonus",
          desc: "Interactive log sheet to monitor fasting and postprandial levels with automated insights.",
        },
      ],
      cta: {
        buttonText: "Join Our Masterclass",
        buttonSubtext: "Includes 2 Hours Live + All 3 Bonuses + Direct Q&A",
        guaranteeText: "100% Satisfaction Guarantee • Verified Medical Guidance",
        instantLinkNotice: "WhatsApp Community link & all session updates will be sent to your WhatsApp",
      },
      modal: {
        title: "Reserve Your Masterclass Pass",
        subtitle: "Live 2-Hour Diabetes Remission Session • Direct Doctor Q&A",
        nameLabel: "Full Name",
        namePlaceholder: "Enter Full name",
        phoneLabel: "WhatsApp Mobile Number",
        phonePlaceholder: "10-digit mobile number",
        ageLabel: "Age",
        agePlaceholder: "45",
        locationLabel: "City / Location",
        locationPlaceholder: "e.g. Chennai",
        emailLabel: "Email Address",
        emailPlaceholder: "name@example.com",
        professionLabel: "Occupation",
        professionPlaceholder: "e.g. Business,Teacher, Homemaker",
        optionalText: "(Optional)",
        summaryTitle: "Order Summary",
        originalPriceLabel: "Regular Fee",
        discountLabel: "Special Offer Discount (90% OFF)",
        totalPayableLabel: "Total Payable",
        submitBtn: "Lock My Seat Now",
        securityNote: "🔒 Encrypted, Safe & Secure Payment Gateway",
        successMessage: "🎉 Registration Confirmed! Join our WhatsApp Community below to receive your live Zoom link.",
        closeBtn: "Done",
        whatsappCommunityBtn: "Join WhatsApp Community",
        whatsappCommunityHeading: "Important Next Step: Join WhatsApp Community",
        whatsappCommunitySubtext: "Live Zoom link, preparation materials, and doctor bonuses will be shared inside this private WhatsApp group.",
      },
    },
    faq: {
      badge: "❓ Common Questions Answered",
      title: "Frequently Asked",
      titleHighlight: "Questions",
      titleSuffix: "About Diabetes Reversal & Masterclass",
      subtitle: "Got questions about diabetes remission, our clinical framework, or the ₹99 Live Masterclass? Find clear, evidence-based answers below.",
      searchPlaceholder: "Search any question (e.g. insulin, diet, recording, medicine)...",
      noResultsText: "No matching questions found",
      noResultsSubtext: "Try searching with different keywords or browse categories above.",
      resetFilterText: "Reset Filters & Show All",
      expandAllText: "Expand All",
      collapseAllText: "Collapse All",
      questionsCountText: "Questions Available",
      categories: [
        { key: "all", label: "All Questions", icon: "✨" },
        { key: "remission", label: "Diabetes Remission", icon: "🩺" },
        { key: "masterclass", label: "Masterclass Details", icon: "🎓" },
        { key: "diet", label: "Diet & Nutrition", icon: "🥗" },
        { key: "medication", label: "Medicines & Safety", icon: "💊" },
      ],
      items: [
        {
          id: "faq-1",
          category: "remission",
          categoryBadge: "Science & Remission",
          question: "Is diabetes remission naturally possible?",
          answer: "Yes, Type 2 diabetes remission is possible for some people through the right lifestyle, food habits, weight management, physical activity, and medical guidance. In this Masterclass, you will understand how to approach it in a structured way.",
          highlightPoints: [
            "Root-cause approach to insulin resistance and metabolic factors",
            "Science-backed dietary and lifestyle protocols",
            "Learn structured step-by-step roadmap under medical guidance"
          ],
          doctorNote: "Remission means maintaining healthy blood glucose levels (HbA1c < 6.5%) with reduced or zero medication under clinical monitoring.",
          badge: "Natural Remission"
        },
        {
          id: "faq-2",
          category: "masterclass",
          categoryBadge: "Pricing & Value",
          question: "Is this masterclass really only ₹99?",
          answer: "Yes, this masterclass is priced at just ₹99. It is a ₹999 worth session, but you can attend it for only ₹99. Register before the 50 seats are filled.",
          highlightPoints: [
            "₹999 worth masterclass session for just ₹99",
            "Limited to only 50 seats per batch",
            "WhatsApp Community invite link & all session updates sent directly to your WhatsApp"
          ],
          badge: "Only ₹99"
        },
        {
          id: "faq-3",
          category: "remission",
          categoryBadge: "High Sugar Spikes",
          question: "My blood sugar level is 250+ mg/dL. Is this Masterclass suitable for me?",
          answer: "Yes, this masterclass can be helpful regardless of your current readings, whether you are prediabetic, managing Type 2 diabetes, or facing high sugar readings. You will get clarity on what steps can support better sugar control.",
          highlightPoints: [
            "Helpful for prediabetes, long-standing Type 2 diabetes, and 250+ mg/dL readings",
            "Gain clarity on the root causes behind sudden glucose spikes",
            "Actionable lifestyle steps to support safe and steady blood sugar control"
          ],
          badge: "Sugar 250+"
        },
        {
          id: "faq-4",
          category: "medication",
          categoryBadge: "Medicine Safety",
          question: "I am already taking diabetes medicine. Can I still attend this Masterclass?",
          answer: "Yes, absolutely. The Masterclass will explain how lifestyle changes can work along with medication. Any change in medication should be done only under medical supervision.",
          highlightPoints: [
            "Learn how diet and lifestyle habits work alongside your prescribed medicines",
            "Never stop or modify your medicines abruptly on your own",
            "Safe, medically supervised guidance on medication management"
          ],
          doctorNote: "Safety first: Any adjustment or reduction in medication must always be done under qualified medical supervision.",
          badge: "Medically Supervised"
        },
        {
          id: "faq-5",
          category: "remission",
          categoryBadge: "Results Timeline",
          question: "How long does it take to see visible results?",
          answer: "Results vary from person to person. With consistent lifestyle changes, some people may notice meaningful changes in their sugar readings within 2–4 weeks. Long-term remission depends on your body, health condition, consistency, and medical guidance.",
          highlightPoints: [
            "Meaningful improvements in sugar readings often observed within 2–4 weeks",
            "Sustainable metabolic reset without dangerous crash starvation diets",
            "Long-term success driven by daily consistency and medical guidance"
          ],
          badge: "2–4 Weeks"
        },
        {
          id: "faq-6",
          category: "masterclass",
          categoryBadge: "Live Session & Q&A",
          question: "If I miss the Masterclass, will a recording be provided?",
          answer: "This is a live session, and the recording will not be shared. To get the full experience, direct doctor Q&A access, and exclusive session resources, register and attend the session live on time.",
          highlightPoints: [
            "Interactive live session with direct Doctor Q&A access",
            "Exclusive session resources and health toolkit for live attendees",
            "Recordings are not shared — be sure to attend live on time"
          ],
          badge: "Live Only"
        }
      ],
      helpCard: {
        badge: "💬 Still Have Questions?",
        title: "Talk Directly with our Clinical Care Team",
        description: "Have a specific medical query or need guidance on whether this masterclass fits your condition? Reach out to our diabetes care coordinators right now.",
        ctaButtonText: "Join Masterclass Now",
        ctaSubtext: "Includes 2 Hours Live Session + Q&A + 3 Free Bonuses",
        whatsappText: "Chat on WhatsApp",
        whatsappNumber: "+91 90437 76890",
        doctorName: "Dr. HealthEazy Medical Desk",
        doctorRole: "Senior Clinical Advisor",
        responseSpeed: "⚡ Instant reply within 5 mins"
      }
    },
  },
  ta: {

    nav: {
      home: "முகப்பு",
      masterclass: "மாஸ்டர்கிளாஸ்",
      transformation: "மாற்றம்",
      aboutDoctor: "மருத்துவர் பற்றி",
      experts: "நிபுணர்கள்",
      system: "HealthEazy முறை",
      features: "மாஸ்டர்கிளாஸ்",
      about: "மருத்துவர் பற்றி",
      stories: "வெற்றி கதைகள்",
      faq: "கேள்வி-பதில்",
      contact: "தொடர்புக்கு",
      getStarted: "முன்பதிவு செய்க",
      badgeText: "✨ இந்தியாவின் முதல் பல்துறை மருத்துவர்கள் வழிநடத்தும் சர்க்கரை நோய் மீட்பு தளம்",
      languageLabel: "மொழி",
      whatsappHelp: "WhatsApp உதவி",
      bonusNotice: "🎁 பிரத்யேக இலவச போனஸ்கள்",
    },
    hero: {
      tagline: "🇮🇳 இந்தியாவின் முதல் பல்துறை மருத்துவர்கள் வழிநடத்தும் வாழ்க்கைமுறை சர்க்கரை நோய் மீட்பு தளம்",
      title: "சர்க்கரை அளவை கட்டுப்படுத்த முடியாமல் தவிக்கிறீர்களா?",
      seesawTitlePrefix: "",
      seesawWord: "சர்க்கரை",
      seesawLine1Suffix: "அளவை",
      titleRemainingLines: [
        "கட்டுப்படுத்த முடியாமல்",
        "தவிக்கிறீர்களா?"
      ],
      seesawTitleSuffix: "அளவை கட்டுப்படுத்த முடியாமல் தவிக்கிறீர்களா?",
      seesawBadge: "சர்க்கரை அளவு ஏற்ற இறக்கமா?",
      seesawTooltip: "அதிகரிக்கும் சர்க்கரை ⬆️ vs சோர்வு ⬇️ — இயற்கையான சமநிலையை மீட்டெடுங்கள்",
      description: "இந்தியாவின் முதல் பல்துறை சிறப்பு மருத்துவர்கள் வழிநடத்தும் வாழ்க்கைமுறை சர்க்கரை நோய் மீட்பு தளம். அறிவியல்பூர்வ ஊட்டச்சத்து, வளர்சிதை மாற்ற சீரமைப்பு மற்றும் வாழ்க்கை முறை மூலம் இன்சுலின் எதிர்ப்பை முறியடிக்கும் பிரத்யேக முறை.",
      highlights: [
        "🔬 100% அறிவியல் பூர்வ மருத்துவ முறைகள்",
        "👨‍⚕️ சர்க்கரை நோய் மருத்துவர், நிபுணர்கள் & நல்வாழ்வு பயிற்சியாளர் ஆதரவு",
        "📊 நிரூபிக்கப்பட்ட சர்க்கரை நோய் மீட்பு வழிகாட்டி",
      ],
      painPoints: [
        { text: "சர்க்கரை அளவு தினமும் மாறிக்கொண்டே இருக்கிறதா?", icon: "📉" },
        { text: "எப்போதும் சோர்வு, சுறுசுறுப்பின்மை & மந்த உணர்வா?", icon: "⚡" },
        { text: "எதிர்கால பக்கவிளைவுகள் & உடல்நல பாதிப்புகள் பற்றிய பயமா?", icon: "⚠️" },
      ],
      worryHeader: "மனதில் எழும் கவலைகள்",
      glucoseReading: "248 mg/dL",
      glucoseStatus: "அதிக சர்க்கரை எச்சரிக்கை",
      hba1cReading: "9.2%",
      hba1cStatus: "அபாயகரமான அளவு",
      reassuranceNote: "HealthEazy முறை மூலம் இதற்கு முழு இயற்கை தீர்வு உண்டு",
      ctaBtn: "Masterclass-ல் இப்போதே இணையுங்கள்",
      thoughtBubbleLabel: "மனதில் எழும் முக்கிய சந்தேகங்கள்",
      masterclassBadge: "🔴 நேரலை சிறப்பு வகுப்பு",
      masterclassTitle: "நேரலை மாஸ்டர்கிளாஸ்",
      masterclassSubtitle: "சர்க்கரை நோய் மீட்பு வழிகாட்டி",
      masterclassDesc: "இயற்கையான முறையில் இன்சுலின் எதிர்ப்பை குறைத்து சர்க்கரை அளவை கட்டுப்படுத்தும் அறிவியல் முறைகள்.",
      expertGuidance: "சர்க்கரை நோய் மருத்துவர், மருத்துவ நிபுணர்கள் & நல்வாழ்வு பயிற்சியாளர்களின் நேரடி வழிகாட்டல்",
      seatsInfo: "⚡ அடுத்த வகுப்பிற்கான முன்பதிவு நடைபெறுகிறது",
      ratingText: "4.9/5 ★★★★★ (10,000+ Diabetic Lives Impacted)",
    },
    ticker: {
      label: "முக்கிய தகவல்",
      items: [
        { prefix: "🇮🇳 ", highlight: "இந்தியாவின் முதல் பல்துறை மருத்துவர்கள் வழிநடத்தும்", suffix: " சர்க்கரை நோய் மீட்பு தளம்" },
        { prefix: "", highlight: "10,000-க்கும் மேற்பட்ட நோயாளிகள்", suffix: " சர்க்கரை நோயில் இருந்து முழு நலம் பெற்றுள்ளனர்" },
        { prefix: "அறிவியல் பூர்வமாக ", highlight: "HbA1c அளவை 5.9% ஆக குறைக்கும்", suffix: " எளிய இயற்கை முறை" },
        { prefix: "பசி பட்டினி இல்லாத ", highlight: "பிரத்யேக மருத்துவ ஊட்டச்சத்து உணவு திட்டம்", suffix: "" },
        { prefix: "தினசரி மாத்திரைகளை குறைக்க ", highlight: "சிறப்பு மருத்துவர்களின் நேரடி ஆலோசனை", suffix: "" },
        { prefix: "இன்சுலின் எதிர்ப்பை ", highlight: "வேரிலிருந்தே மாற்றியமைக்கும்", suffix: " பிரத்யேக மாஸ்டர்கிளாஸ்" },
        { prefix: "உங்கள் சந்தேகங்களுக்கு ", highlight: "நேரடி கேள்வி-பதில் & உடனடி தீர்வு", suffix: "" },
      ],
    },
    diabetesStatsTicker: {
      badge: "சர்க்கரை நோய் நிலவரம்",
      items: [
        { prefix: "🚨 இந்தியாவில் ", highlight: "10.1 கோடிக்கும் அதிகமானோர் சர்க்கரை நோயாலும்", suffix: ", 13.6 கோடி பேர் ஆரம்ப நிலையிலும் (Prediabetes) பாதிக்கப்பட்டுள்ளனர்." },
        { prefix: "⚠️ சரியான வாழ்க்கை முறை மாற்றங்கள் இன்றி, ", highlight: "அடுத்த 5 ஆண்டுகளில் கோடிக்கணக்கானோர் டைப் 2 சர்க்கரை நோய்க்கு", suffix: " ஆளாகும் அபாயம் உள்ளது." },
        { prefix: "📊 சென்னை மற்றும் டெல்லி போன்ற நகரங்களில் ", highlight: "பெரியவர்களிடையே சர்க்கரை பாதிப்பு 22–24% ஆக", suffix: " அதிகரித்துள்ளது." },
      ],
    },
    remissionSecrets: {
      badge: "✨ 3 முக்கிய ரகசியங்கள்",
      title: "சர்க்கரை நோய் மீட்பின்",
      titleHighlight: "3 முக்கிய ரகசியங்கள்",
      subtitle: "ரத்த சர்க்கரை அளவு மாறுபடுவதற்கான மூல காரணத்தை அறிந்து, இயற்கையாகவே சர்க்கரையை கட்டுப்படுத்தும் அறிவியல் வழிமுறைகள்.",
      trustBadge: {
        tag: "உண்மை",
        text: "மருத்துவ அறிவியல் முறை",
        subtext: "பட்டினி கிடக்காமல் வளர்சிதை மாற்றத்தை சீரமைக்கும் முறை",
      },
      cards: [
        {
          sessionNumber: "01",
          sessionTag: "பகுதி 1 • உண்மை புரிதல்",
          title: "உங்கள் சர்க்கரை அளவு ஏன் சீராக இருப்பதில்லை?",
          points: [
            "மாத்திரைகள் மட்டுமே ஏன் போதுமான தீர்வல்ல என்பதைப் புரிந்துகொள்ளுதல்",
            "சர்க்கரை கட்டுப்பாடு மற்றும் நிரந்தர மீட்பு இடையேயான முக்கிய வேறுபாடு",
            "சர்க்கரை அளவு திடீரென அதிகரிப்பதற்கான உண்மையான மூல காரணங்கள்",
          ],
          image: "/secret-1-sugar.webp",
          theme: "coral",
        },
        {
          sessionNumber: "02",
          sessionTag: "பகுதி 2 • அறிவியல் விளக்கம்",
          title: "இன்சுலின் எதிர்ப்பை மாற்றியமைக்க என்ன செய்ய வேண்டும்?",
          points: [
            "உணவுமுறை, ஆழ்ந்த தூக்கம் மற்றும் மன அழுத்தத்தின் நேரடி தாக்கம்",
            "உடற்பயிற்சி எவ்வாறு ரத்த சர்க்கரையை வேகமாக எரிக்க உதவுகிறது",
            "உடல் உறுப்புகளைப் பாதுகாக்கும் வளர்சிதை மாற்ற சீரமைப்பு",
          ],
          image: "/secret-2-science.webp",
          theme: "cyan",
        },
        {
          sessionNumber: "03",
          sessionTag: "பகுதி 3 • எளிய செயல்முறை",
          title: "சர்க்கரை அளவை நிலையாகக் கட்டுப்படுத்துவதற்கான சரியான வழி என்ன?",
          points: [
            "தினசரி எளிதாகப் பின்பற்றக்கூடிய நிலையான வாழ்க்கை முறை வழக்கம்",
            "சரியான உணவு நேரம் மற்றும் சமச்சீர் ஊட்டச்சத்து கட்டமைப்பு",
            "சர்க்கரை நோயிலிருந்து மீண்டவர்களின் நேரடி மருத்துவ அனுபவங்கள்",
          ],
          image: "/secret-3-routine.webp",
          theme: "emerald",
        },
      ],
      navLabels: [
        { num: "01", label: "உண்மை புரிதல்" },
        { num: "02", label: "அறிவியல் விளக்கம்" },
        { num: "03", label: "செயல்முறை வழிகாட்டி" },
      ],
      urgencyBanner: {
        badge: "🔥 Free Seat Closing Soon",
        text: "Free Seat Closing Soon",
        subtext: "இந்த நேரலை வகுப்பிற்கான இலவச முன்பதிவு விரைவில் முடிவடைகிறது.",
        ctaText: "Join Diabetes Remission Masterclass",
        seatsLeftText: "14 இடங்கள் மட்டுமே",
      },
    },
    programForWhom: {
      badge: "✅ இந்த மாஸ்டர்கிளாஸ் உங்களுக்காகதானா?",
      title: "இது உங்களுக்கு",
      titleHighlight: "பொருத்தமானதா?",
      titleSuffix: "",
      subtitle: "இந்த நேரலை மாஸ்டர்கிளாஸ், அறிவியல்பூர்வ மருத்துவ வழிகாட்டலின் மூலம் தங்கள் சர்க்கரை அளவை கட்டுப்படுத்த விரும்புவோருக்கு சிறப்பாக வடிவமைக்கப்பட்டுள்ளது.",
      cards: [
        {
          icon: "💊",
          title: "மாத்திரை / இன்சுலின் பயனர்கள்",
          description: "சர்க்கரை மாத்திரைகள் அல்லது இன்சுலின் எடுக்கிறீர்களா? அதை குறைக்க மருத்துவ வழிகாட்டல் தேடுகிறீர்களா?",
          tags: ["மெட்ஃபார்மின் பயனர்கள்", "இன்சுலின் பயனர்கள்", "பல மாத்திரை நோயாளிகள்"],
        },
        {
          icon: "📈",
          title: "உயர் சர்க்கரை அளவு",
          description: "சர்க்கரை 110 mg/dL-க்கு மேல் உள்ளதா? HbA1c 6.0%-க்கு மேலா? சாப்பிட்ட பிறகு எகிறல் ஏற்படுகிறதா?",
          tags: ["Fasting > 110 mg/dL", "HbA1c > 6.0%", "சர்க்கரை எகிறல்"],
        },
        {
          icon: "🍽️",
          title: "உணவு முறை குழப்பம்",
          description: "என்ன சாப்பிடலாம் என்று தெரியவில்லையா? தினசரி உணவுகளை சாப்பிட பயமா? பட்டினியில்லாத வழி தேடுகிறீர்களா?",
          tags: ["உணவு குழப்பம்", "வட்டார உணவு விரும்பிகள்", "பட்டினியில்லாத முறை"],
        },
        {
          icon: "😴",
          title: "சோர்வு மற்றும் ஆற்றலின்மை",
          description: "தொடர்ந்த சோர்வு, மதியம் கவலை, மனக்குழப்பம் போன்ற பிரச்சினைகள் வாழ்க்கைத் தரத்தை பாதிக்கிறதா?",
          tags: ["நாள்பட்ட சோர்வு", "மந்த உணர்வு", "தூக்க கோளாறு"],
        },
        {
          icon: "⚠️",
          title: "பக்கவிளைவு அச்சம்",
          description: "சிறுநீரக, இதய பாதிப்பு, கண் பார்வை இழப்பு போன்ற சிக்கல்களைப் பற்றி கவலைப்படுகிறீர்களா?",
          tags: ["சிறுநீரக பாதுகாப்பு", "இதய பாதுகாப்பு", "நரம்பு பாதுகாப்பு"],
        },
        {
          icon: "🧬",
          title: "புதிதாக கண்டறியப்பட்டவர்கள்",
          description: "சமீபத்தில் Type 2 Diabetes அல்லது முன்-நீரிழிவு கண்டுபிடிக்கப்பட்டு இப்போதே செயல்பட விரும்புகிறீர்களா?",
          tags: ["புதிய கண்டுபிடிப்பு", "முன்-நீரிழிவு", "ஆரம்ப கட்டத்தில் செயல்படுதல்"],
        },
      ],
      notForTitle: "உங்களுக்கு பொருந்தாது ஐவேளை:",
      notForItems: [
        "மாய மருந்து / உடனடி தீர்வு தேடுகிறீர்கள்",
        "வாழ்க்கை மாற்றம் எதுவும் செய்ய மறுக்கிறீர்கள்",
        "Type 1 Diabetes உள்ளவர்கள் (தனி பாதை)",
        "முயற்சியில்லாமல் பலன் மட்டுமே எதிர்பார்க்கிறீர்கள்",
      ],
      ctaText: "ஆமாம், இது என்னுக்கானது — உடனே இணையுங்கள்",
      ctaSubtext: "2 மணி நேர நேரலை + நேரடி கேள்வி-பதில் + இலவச போனஸ்கள்",
    },
    transformation: {

      badge: "✨ உண்மையான மாற்றம்",
      title: "இந்த மாஸ்டர்கிளாஸுக்குப் பிறகு நீங்கள் அடையும்",
      titleHighlight: "உண்மையான மாற்றம்",
      subtitle: "தெளிவான புரிதல் சிறந்த பழக்கங்களை உருவாக்கும். சிறந்த பழக்கங்கள் கண்கூடான முன்னேற்றத்தை தரும்.",
      tableHeaders: {
        area: "முக்கிய பகுதி",
        before: "இந்த வகுப்பிற்கு முன்",
        after: "இந்த வகுப்பிற்குப் பின்",
      },
      rows: [
        {
          id: 1,
          area: "தினசரி உணவு",
          before: "என்ன சாப்பிடுவது என்ற குழப்பம்; பிடித்த உணவுகளை சாப்பிட பயந்து சுவையற்ற உணவை உண்பது",
          after: "பிடித்த வீட்டு உணவுகளை பட்டினி கிடக்காமல் சாப்பிட்டு, சர்க்கரையை கட்டுப்படுத்தும் எளிய முறை",
        },
        {
          id: 2,
          area: "சர்க்கரை அளவு",
          before: "ரத்த சர்க்கரை அளவு திடீரென ஏறி இறங்குவது (Sugar Spikes & Drops)",
          after: "சர்க்கரை ஏன் ஏறுகிறது என்பதை எளிதாகப் புரிந்து அதை சீராக வைக்கும் தெளிவு",
        },
        {
          id: 3,
          area: "தினசரி வழக்கம்",
          before: "சர்க்கரையை கட்டுப்படுத்த தெளிவான தினசரி திட்டம் இல்லாமை",
          after: "சர்க்கரையை எளிதாக கட்டுக்குள் வைக்கும் எளிய தினசரி பழக்கங்கள்",
        },
        {
          id: 4,
          area: "மாத்திரைகள்",
          before: "ஆயுள் முழுவதும் மாத்திரைகளும் ஊசிகளும் தொடருமோ என்ற பயம்",
          after: "மருத்துவர் வழிகாட்டலில் மாத்திரைகளை படிப்படியாக குறைக்கும் தெளிவான பாதை",
        },
        {
          id: 5,
          area: "முயற்சி & பலன்",
          before: "உணவு கட்டுப்பாடு, நடைப்பயிற்சி செய்தும் சர்க்கரை குறையாத ஏமாற்றம்",
          after: "சர்க்கரை அளவுகள் குறைந்து, மீண்டும் ஆரோக்கியமான வாழ்வுக்கான முழு மன நிம்மதி",
        },
      ],
      ctaText: "நேரலை மாஸ்டர்கிளாஸில் உடனே இணையுங்கள்",
    },
    webinarHost: {
      badge: "தலைமை சிறப்பு மருத்துவர் & வழிகாட்டி",
      eyebrowBadge: "உங்கள் பயிற்றுவிப்பாளர்",
      title: "டாக்டர் பிரவீன் ராஜுடன்",
      titleHighlight: "நேரடி சந்திப்பு",
      titleSuffix: "",
      subtitle: "பாஸ்டன் (USA) நீரிழிவு நோய் சிறப்பு மருத்துவப் பயிற்சி பெற்ற தலைமை மருத்துவரின் நேரடி அறிவியல் வழிகாட்டல்.",
      name: "டாக்டர் பிரவீன் ராஜ்",
      roleTitle: "நீரிழிவு சிறப்பு மருத்துவர் & நிறுவனர் – HealthEazy",
      specialization: "வகை 1 & வகை 2 சர்க்கரை நோய் சிகிச்சை சிறப்பு மருத்துவர்",
      credentials: "MBBS • MD (Internal Medicine) • CPCDM • MBA • FAGE",
      bioParagraphs: [
        "டாக்டர் பிரவீன் ராஜ் HealthEazy-ல் பல்துறை மருத்துவக் குழுவை வழிநடத்தி, அறிவியல் பூர்வமான சிகிச்சை மற்றும் நீடித்த வாழ்க்கை முறை மாற்றங்கள் மூலம் Type 2 சர்க்கரை நோயாளிகளுக்கு சர்க்கரை அளவைக் கட்டுப்படுத்தவும், உடல் எடையைக் குறைக்கவும், சர்க்கரை நோயிலிருந்து முழுமையான மீட்பு (Remission) பெறவும் வழிகாட்டுகிறார்.",
      ],
      highlights: [
        "தீவிர மருத்துவப் பணியில் உள்ள கன்சல்டன்ட் மருத்துவர் & நீரிழிவு நிபுணர்",
        "நீரிழிவு & வாழ்க்கை முறை மருத்துவத்தில் சிறப்பு பயிற்சி (Boston University & DipIBLM)",
        "அறிவியல் பூர்வமான, நடைமுறை சர்க்கரை நோய் மீட்பு முறை",
      ],
      metrics: [
        { value: "10,000+", label: "நலம்பெற்ற நோயாளிகள்", sublabel: "இந்தியா & உலகம் முழுவதும்" },
        { value: "12+ ஆண்டுகள்", label: "மருத்துவ அனுபவம்", sublabel: "நீரிழிவு நோய் நிபுணத்துவம்" },
        { value: "<5.9%", label: "இலக்கு HbA1c அளவு", sublabel: "இயற்கை மீட்பு முறை" },
        { value: "100%", label: "அறிவியல் வழிமுறை", sublabel: "பட்டினி இல்லாத உணவு திட்டம்" },
      ],
      credentialsList: [
        { degree: "MBBS", institute: "தலைசிறந்த மருத்துவ பல்கலைக்கழகம்", badge: "மருத்துவ பட்டம்" },
        { degree: "MD (Internal Medicine)", institute: "மருத்துவ முதுகலை பட்டம்", badge: "Clinical Excellence" },
        { degree: "CPCDM", institute: "Clinical Diabetes Care Management", badge: "நீரிழிவு சிறப்பு மருத்துவர்" },
        { degree: "MBA", institute: "மருத்துவ நிர்வாக மேலாண்மை", badge: "மருத்துவ தலைமை" },
        { degree: "FAGE", institute: "Fellow of Academy of General Education", badge: "சர்வதேச பெல்லோஷிப்" },
      ],
      specializations: [
        "வகை 1 & வகை 2 சர்க்கரை நோய் முழுமையான மீட்பு",
        "இன்சுலின் எதிர்ப்பை வேரிலிருந்து சீரமைக்கும் முறை",
        "மாத்திரைகள் & இன்சுலின் அளவை பாதுகாப்பாக குறைத்தல்",
        "தென்னிந்திய உணவுக்கேற்ற மருத்துவ ஊட்டச்சத்து திட்டம்",
        "தொடர் ரத்த சர்க்கரை கண்காணிப்பு (CGM) பகுப்பாய்வு",
      ],
      quote: "“சர்க்கரை நோய் என்பது ஆயுள் முழுவதும் மாத்திரைகளை கூட்டி எடுக்கும் நோய் அல்ல. இன்சுலின் எதிர்ப்புக்கான மூல காரணத்தை சீரமைத்தால், சர்க்கரை நோய் மீட்பு என்பது சாத்தியமான ஒன்றே.”",
      quoteAuthor: "டாக்டர் பிரவீன் ராஜ், MD",
      trustNotes: [
        "மருத்துவரிடம் நேரடி கேள்வி-பதில் வசதி",
        "100% மருத்துவர் வழிநடத்தும் நேரலை வகுப்பு",
        "நிரூபிக்கப்பட்ட அறிவியல் சிகிச்சை முறை",
      ],
      ctaText: "டாக்டர் பிரவீன் ராஜின் நேரலை வகுப்பில் இணையுங்கள்",
      ctaSubtext: "2 மணி நேர நேரலை வகுப்பு + மருத்துவ ஆலோசனை + இலவச பலன்கள்",
    },
    remissionExperts: {
      badge: "ஒரு முழுமையான மருத்துவ கட்டமைப்பு",
      title: "சர்க்கரை நோய்",
      titleHighlight: "மீட்பு சிறப்பு மருத்துவ குழு",
      titleSuffix: "",
      subtitle: "சர்க்கரை நோய் மீட்பு என்பது மாத்திரைகளை மட்டும் சார்ந்தது அல்ல. செரிமானம், மன அழுத்தம், தோல் அறிகுறிகள், உடற்பயிற்சி, உணவு முறை மற்றும் உளவியல் ஆகிய அனைத்தையும் ஒருங்கிணைத்து குணப்படுத்தும் தலைசிறந்த மருத்துவ நிபுணர் குழு.",
      ecosystemBadge: "ஒருங்கிணைந்த சிகிச்சை முறை",
      ecosystemTitle: "பலதுறை மருத்துவ குழு ஏன் அவசியம்?",
      ecosystemSubtitle: "குடல் நுண்ணுயிரிகள், கல்லீரல் கொழுப்பு, மன அழுத்த ஹார்மோன், இன்சுலின் தோல் அறிகுறிகள், உடற்பயிற்சி தசை இயக்கம் மற்றும் தென்னிந்திய பாரம்பரிய உணவு சமநிலை என அனைத்திற்கும் தனித்தனி நிபுணர்களின் வழிகாட்டல்.",
      filterLabels: {
        all: "அனைத்து நிபுணர்கள் (10)",
        clinical: "மருத்துவ நிபுணர்கள்",
        nutrition: "ஊட்டச்சத்து, உடற்பயிற்சி & நல்வாழ்வு",
      },
      experts: [
        {
          id: "praveen",
          name: "டாக்டர் பிரவீன் ராஜ்",
          role: "நீரிழிவு சிறப்பு மருத்துவர் & நிறுவனர் – HealthEazy",
          credentials: "MBBS • MD (Internal Medicine) • CPCDM • MBA • FAGE",
          specialty: "மருத்துவ சர்க்கரை நோய் மீட்பு & மெட்டபாலிசம்",
          category: "clinical",
          image: "/experts/praveen.webp",
          badge: "நீரிழிவு மருத்துவர் & நிறுவனர்",
          focusHighlight: "ஆதாரப்பூர்வ மருத்துவ வழிகாட்டல் மூலம் சர்க்கரை நோய் மூலக்காரணத்தை கண்டறிந்து வாழ்வியல் முறை மூலம் மாத்திரைகளை குறைத்தல்.",
          remissionRole: "தலைமை மருத்துவ வழிகாட்டல்",
          experienceTag: "தலைமை சர்க்கரை நோய் மருத்துவர்",
          keySkills: ["சர்க்கரை நோய் மீட்பு", "மருத்துவ வழிகாட்டல்", "மாத்திரை குறைப்பு"],
        },
        {
          id: "karthikeyan",
          name: "டாக்டர் கார்த்திகேயன்",
          role: "இணை நிறுவனர் & பராமரிப்பு இயக்குநர்",
          credentials: "MBBS",
          specialty: "நடத்தை உளவியல் & பழக்கவழக்க கட்டமைப்பு",
          category: "clinical",
          image: "/experts/karthikeyan.webp",
          badge: "இணை நிறுவனர் & பராமரிப்பு இயக்குநர்",
          focusHighlight: "நோயாளிகளுக்கான தொடர் மருத்துவ கண்காணிப்பு, மன உறுதி மற்றும் நீண்டகால ஆரோக்கிய பழக்கங்களை உருவாக்குதல்.",
          remissionRole: "மனநிலை & பழக்கவழக்க கட்டமைப்பு",
          experienceTag: "இணை நிறுவனர் & பராமரிப்பு இயக்குநர்",
          keySkills: ["MBBS", "பழக்கவழக்க கட்டமைப்பு", "நோயாளி ஆதரவு"],
        },
        {
          id: "perarasu",
          name: "டாக்டர் பேரரசு",
          role: "இரைப்பை & குடல் சிறப்பு மருத்துவர்",
          credentials: "MBBS, MD (Int Med), DrNB (Gastro)",
          specialty: "செரிமான மண்டலம் & மெட்டபாலிச நல்வாழ்வு",
          category: "clinical",
          image: "/experts/perarasu.webp",
          badge: "இரைப்பை & குடல் நிபுணர்",
          focusHighlight: "குடல் நுண்ணுயிர் சமநிலை மற்றும் மெட்டபாலிச ஹார்மோன் சீரமைப்பு மூலம் கொழுப்பு கல்லீரல் மற்றும் இன்சுலின் எதிர்ப்பை குறைத்தல்.",
          remissionRole: "குடல் & கல்லீரல் சீரமைப்பு",
          experienceTag: "இரைப்பை சிறப்பு மருத்துவர்",
          keySkills: ["Gut-Incretin Axis", "கல்லீரல் கொழுப்பு குறைப்பு", "செரிமான சீரமைப்பு"],
        },
        {
          id: "sudharshan",
          name: "டாக்டர் சுதர்ஷன்",
          role: "மனநல சிறப்பு மருத்துவர்",
          credentials: "MBBS, MD (Psychiatry)",
          specialty: "நரம்பியல் மனநலம் & மன அழுத்த சீரமைப்பு",
          category: "clinical",
          image: "/experts/dr_sudharshan.webp",
          badge: "மனநல சிறப்பு மருத்துவர்",
          focusHighlight: "மன அழுத்தம், ஹார்மோன் சமநிலையின்மை மற்றும் நரம்பியல் ஆரோக்கியத்தை சீரமைத்து ரத்த சர்க்கரையை கட்டுப்படுத்துதல்.",
          remissionRole: "மனநல மருத்துவம் & நரம்பியல் சமநிலை",
          experienceTag: "Psychiatrist",
          keySkills: ["மனநல மருத்துவம்", "ஹார்மோன் சமநிலை", "மன அழுத்த மேலாண்மை"],
        },
        {
          id: "sarvajith",
          name: "டாக்டர் சர்வஜித்",
          role: "தோல் நோய் சிறப்பு மருத்துவர்",
          credentials: "MBBS, MD (Derm)",
          specialty: "இன்சுலின் எதிர்ப்பு தோல் அடையாளங்கள் & சிகிச்சை",
          category: "clinical",
          image: "/experts/sarvajith.webp",
          badge: "தோல் நோய் சிறப்பு மருத்துவர்",
          focusHighlight: "கழுத்து மற்றும் மூட்டுகளில் தோன்றும் கருந்திட்டு (Acanthosis Nigricans) போன்ற தீவிர இன்சுலின் எதிர்ப்பு தோல் அறிகுறிகளை கண்டறிந்து சரிசெய்தல்.",
          remissionRole: "இன்சுலின் தோல் அறிகுறிகள்",
          experienceTag: "தோல் மருத்துவர்",
          keySkills: ["Acanthosis Nigricans", "தோல் அடையாளங்கள்", "ரத்த ஓட்டம்"],
        },
        {
          id: "sivapakkiyam",
          name: "திருமதி சிவபாக்கியம்",
          role: "தலைமை ஊட்டச்சத்து நிபுணர்",
          credentials: "M.Sc., NET, CDE",
          specialty: "பாரம்பரிய தென்னிந்திய டயட் & சர்க்கரை சமநிலை உணவு முறை",
          category: "nutrition",
          image: "/experts/sivapakkiyam.webp",
          badge: "தலைமை ஊட்டச்சத்து நிபுணர்",
          focusHighlight: "நமது தென்னிந்திய பாரம்பரிய உணவுகளையே சர்க்கரை அளவை உயர்த்தாத வகையில் மாற்றி அமைத்து, HbA1c அளவை 5.9%-க்குள் கொண்டுவருதல்.",
          remissionRole: "சமச்சீர் உணவு கட்டமைப்பு",
          experienceTag: "Senior Head Nutritionist",
          keySkills: ["தென்னிந்திய டயட் திட்டம்", "HbA1c குறைப்பு", "சமச்சீர் ஊட்டச்சத்து"],
        },
        {
          id: "muthulakshmi",
          name: "செல்வி முத்து லட்சுமி",
          role: "நல்வாழ்வு பயிற்சியாளர் & ஊட்டச்சத்து நிபுணர்",
          credentials: "M.Sc (Nutrition), B.Sc FSN, D.Yoga",
          specialty: "பாரம்பரிய ஊட்டச்சத்து & மருத்துவ யோகா முறை",
          category: "nutrition",
          image: "/experts/muthulakshmi.webp",
          badge: "நல்வாழ்வு பயிற்சியாளர் & ஊட்டச்சத்து நிபுணர்",
          focusHighlight: "ஆரோக்கியமான சமச்சீர் ஊட்டச்சத்து மற்றும் மருத்துவ யோகா முறைகள் மூலம் ரத்த சர்க்கரை அளவை சமன் செய்தல்.",
          remissionRole: "ஊட்டச்சத்து & மருத்துவ யோகா",
          experienceTag: "Health Coach & Nutritionist",
          keySkills: ["மருத்துவ ஊட்டச்சத்து", "யோகா பயிற்சி", "சர்க்கரை கட்டுப்பாடு"],
        },
        {
          id: "ramya",
          name: "திருமதி ரம்யா G",
          role: "நல்வாழ்வு பயிற்சியாளர் & ஊட்டச்சத்து நிபுணர்",
          credentials: "M.Sc., Food Science and Nutrition",
          specialty: "தினசரி ரத்த சர்க்கரை கண்காணிப்பு & வழிகாட்டல்",
          category: "nutrition",
          image: "/experts/ramya.webp",
          badge: "நல்வாழ்வு பயிற்சியாளர் & ஊட்டச்சத்து நிபுணர்",
          focusHighlight: "தினசரி சர்க்கரை அளவு மாற்றங்களை கவனித்து, எளிய உணவு மற்றும் ஆரோக்கிய பழக்கங்களை தொடர்ந்து கடைப்பிடிக்க உதவுதல்.",
          remissionRole: "சர்க்கரை நோய் விழிப்புணர்வு & பயிற்சி",
          experienceTag: "Health Coach & Nutritionist",
          keySkills: ["சர்க்கரை கண்காணிப்பு", "பழக்கவழக்க வழிகாட்டல்", "நோயாளி ஆதரவு"],
        },
        {
          id: "rajkiran",
          name: "திரு. ராஜ்கிரண் S",
          role: "உடற்பயிற்சி & உடல்திறன் தலைமை பயிற்சியாளர்",
          credentials: "B.A. Public Administration, ACE Certified Fitness Coach",
          specialty: "தசை குளுக்கோஸ் பயன்பாடு & இலக்கு உடற்பயிற்சி",
          category: "nutrition",
          image: "/experts/rajkiran.webp",
          badge: "ACE சான்றளிக்கப்பட்ட பயிற்சியாளர்",
          focusHighlight: "தசைகளில் சர்க்கரை உறிஞ்சும் திறனை அதிகரிக்கும் பிரத்யேக எளிய உடற்பயிற்சிகள் மற்றும் உடல்திறன் பயிற்சி அளித்தல்.",
          remissionRole: "உடற்பயிற்சி & தசை இயக்கம்",
          experienceTag: "ACE சான்றளிக்கப்பட்ட உடற்பயிற்சி பயிற்சியாளர்",
          keySkills: ["தசை இயக்கம்", "எளிய உடற்பயிற்சிகள்", "மெட்டபாலிச சுறுசுறுப்பு"],
        },
        {
          id: "sneha",
          name: "செல்வி சினேகா",
          role: "மனநல சமூகப் பணியாளர் & ஆலோசகர்",
          credentials: "M.S.W, M.Phil",
          specialty: "தூக்க சுழற்சி, மன அமைதி & உளவியல் ஆதரவு",
          category: "nutrition",
          image: "/experts/sneha.webp",
          badge: "மனநல சமூகப் பணியாளர்",
          focusHighlight: "மன அழுத்தம் காரணமாக ஏற்படும் தேவையில்லாத உணவு உண்பதை தவிர்த்து, ஆரோக்கியமான தூக்க சுழற்சியை மீட்டெடுத்தல்.",
          remissionRole: "உளவியல் & பழக்க வழக்க உறுதி",
          experienceTag: "Psychiatric Social Worker",
          keySkills: ["உணவு மன உறுதி", "பழக்க வழக்க வழிகாட்டல்", "மனநல ஆதரவு"],
        },
      ],
      protocolPillars: [
        {
          title: "சர்க்கரை நோய் மூலக்காரணம் சீரமைப்பு",
          desc: "ஆதாரப்பூர்வ மருத்துவ வழிகாட்டல் & மாத்திரை குறைப்பு",
          expert: "டாக்டர் பிரவீன் ராஜ் (Diabetologist & Founder)",
          icon: "Stethoscope",
        },
        {
          title: "குடல் & கல்லீரல் சீரமைப்பு",
          desc: "குடல் நுண்ணுயிர் சமநிலை & மெட்டபாலிச ஹார்மோன் முறை",
          expert: "டாக்டர் பேரரசு (Gastroenterologist)",
          icon: "Activity",
        },
        {
          title: "இன்சுலின் தோல் அடையாளங்கள்",
          desc: "கருந்திட்டு (Acanthosis) & தோல் அறிகுறிகள் சரிசெய்தல்",
          expert: "டாக்டர் சர்வஜித் (Dermatologist)",
          icon: "Sparkles",
        },
        {
          title: "பாரம்பரிய தென்னிந்திய டயட்",
          desc: "HbA1c-ஐ 5.9%-க்குள் கொண்டுவரும் சமச்சீர் முறை",
          expert: "திருமதி சிவபாக்கியம் (Senior Head Nutritionist)",
          icon: "Salad",
        },
        {
          title: "உடற்பயிற்சி & தசை இயக்கம்",
          desc: "தசைகளில் குளுக்கோஸ் உறிஞ்சுதலை தூண்டும் உடற்பயிற்சி",
          expert: "திரு. ராஜ்கிரண் S (ACE Certified Fitness Coach)",
          icon: "Zap",
        },
        {
          title: "தூக்கம் & மன அழுத்த சீரமைப்பு",
          desc: "கார்டிசோல் சமநிலை & ஆழ்ந்த தூக்க வழிகாட்டல்",
          expert: "செல்வி சினேகா (Psychiatric Social Worker)",
          icon: "HeartHandshake",
        },
      ],
      ctaText: "மாஸ்டர்கிளாஸில் இணைந்து மருத்துவ குழுவை சந்தியுங்கள்",
      ctaSubtext: "முழுமையான பலதுறை மருத்துவ சிகிச்சை முறை வெறும் ₹99 கட்டணத்தில்",
    },
    patientStories: {
      badge: "🌟 உண்மையான நோயாளிகளின் வெற்றிக் கதைகள்",
      title: "சர்க்கரை நோயை வென்றவர்களின்",
      titleHighlight: "உண்மை அனுபவங்கள்",
      titleSuffix: "— நேரடி மருத்துவ சான்றுகள்",
      subtitle: "வீடியோ ரீல்ஸ், வாட்ஸ்அப் குரல் பதிவுகள் மற்றும் 10,000+ நேரடி நோயாளிகளின் உண்மை பதிவுகளை பாருங்கள். இன்சுலின் எதிர்ப்பை வென்று புதிய ஆரோக்கிய வாழ்வை பெற்றவர்களின் நேரடி பகிர்வு.",
      statsPill: {
        number: "10,000+",
        label: "நலம்பெற்ற நோயாளிகள்",
        sublabel: "94.2% மாத்திரைகள் குறைப்பு விகிதம்",
      },
      navPills: {
        video: "🎬 வீடியோ சான்றுகள்",
        audio: "🎙️ குரல் பதிவுகள்",
        text: "💬 உண்மை பதிவுகள்",
      },
      videoSection: {
        badge: "நேரடி நோயாளி பகிர்வு • உண்மை அனுபவம்",
        title: "சர்க்கரை நோயை வென்றவரின்",
        titleHighlight: "உண்மை நேரடிப் பகிர்வு",
        subtitle: "மருத்துவர் தலைமையிலான வாழ்க்கைமுறை சிகிச்சை மற்றும் அறிவியல் ஊட்டச்சத்தால் சர்க்கரை நோய் குணமாகிய உண்மைப் பகிர்வு.",
        videos: [
          {
            id: "video-feedback-main",
            name: "உண்மை நோயாளி அனுபவம்",
            ageLocation: "சென்னை, தமிழ்நாடு",
            category: "insulin",
            badge: "🎉 மருத்துவர் வழிநடத்திய நல்வாழ்வு",
            title: "இயல்பான வாழ்க்கை முறை. நிலையான விடுதலை.",
            quote: "“சர்க்கரை நோயின் பயமும் சோர்வும் நீங்கி, டாக்டர் பிரவீன் ராஜ் மற்றும் மருத்துவக் குழுவின் வழிகாட்டலில் இயல்பான ஆரோக்கிய வாழ்வு பெற்ற உண்மை அனுபவம்.”",
            beforeMetric: "உயர் சர்க்கரை • கடுமையான சோர்வு",
            beforeLabel: "சிகிச்சைக்கு முன்",
            afterMetric: "இயல்பான சுகர் • புதிய புத்துணர்ச்சி",
            afterLabel: "முழு நலம்",
            metricProgress: 95,
            durationTime: "2:30 நிமிடங்கள்",
            videoDuration: "2:30",
            videoPoster: "/videos/feedback-poster.webp",
            videoSrc: "/videos/Media_001.mp4",
            verifiedDate: "நேரடி அனுபவம்",
            doctorEndorsement: "டாக்டர் பிரவீன் ராஜ் MD மருத்துவ சான்று",
            tags: ["மெட்டபாலிக் சீரமைப்பு", "நீரிழிவு நலம்", "சென்னை"],
          },
          {
            id: "video-feedback-2",
            name: "உண்மை நோயாளி அனுபவம் 2",
            ageLocation: "தமிழ்நாடு",
            category: "energy",
            badge: "🌟 மருத்துவர் வழிநடத்திய நல்வாழ்வு",
            title: "சர்க்கரை பயம் நீங்கி, சுறுசுறுப்பான வாழ்க்கை.",
            quote: "“மருத்துவர்களின் துல்லியமான வழிகாட்டலால் சர்க்கரை பயம் மற்றும் சோர்வு நீங்கி, மீண்டும் சுறுசுறுப்பான இயல்பான வாழ்க்கையை அடைந்த உண்மை அனுபவம்.”",
            beforeMetric: "உயர் சர்க்கரை • கடுமையான சோர்வு",
            beforeLabel: "சிகிச்சைக்கு முன்",
            afterMetric: "சுறுசுறுப்பான நடை • இயல்பான சுகர்",
            afterLabel: "முழு நலம்",
            metricProgress: 96,
            durationTime: "3:19 நிமிடங்கள்",
            videoDuration: "3:19",
            videoPoster: "/videos/feedback-poster-2.webp",
            videoSrc: "/videos/Media_002.mp4",
            verifiedDate: "நேரடி அனுபவம்",
            doctorEndorsement: "டாக்டர் பிரவீன் ராஜ் MD மருத்துவ சான்று",
            tags: ["மெட்டபாலிக் சீரமைப்பு", "நீரிழிவு நலம்", "தமிழ்நாடு"],
          },
        ],
      },
      audioSection: {
        badge: "🎙️ பகுதி 2 • குரல் சான்றுகள்",
        title: "உண்மையான நோயாளிகளின்",
        titleHighlight: "WhatsApp குரல் பதிவுகள்",
        subtitle: "ஆரோக்கியம் பெற்று மகிழ்ச்சியோடு நோயாளிகள் அனுப்பிய உண்மையான, மாற்றப்படாத குரல் பதிவுகளை கேட்டு மகிழுங்கள்.",
        playPrompt: "குரல் பதிவை கேட்க தட்டவும்",
        playing: "குரல் பதிவு ஒலிக்கிறது...",
        voiceNoteTitle: "WhatsApp வாய்ஸ் நோட்",
        audios: [
          {
            id: "audio-meenakshi",
            name: "மீனாட்சி சுந்தரம்",
            ageLocation: "54 வயது • கோயம்புத்தூர்",
            category: "hba1c",
            badge: "📉 HbA1c 9.6% ➔ 5.9% இயல்பு நிலை",
            title: "“8 வருட சர்க்கரை நோய் 5.9% ஆக குறைந்த என் நேரடி ஆடியோ பதிவு”",
            quote: "“டாக்டர் சொன்ன glycemic pairing முறைப்படி பாரம்பரிய சாதத்தை சாப்பிட்டேன். பசி பட்டினி இல்லாமலேயே 3 மாதத்துல HbA1c 5.9% ஆகிடுச்சு. எனக்கு புது வாழ்வு கிடைத்த மாதிரி இருக்கு.”",
            audioDuration: "0:48",
            audioVoiceType: "WhatsApp வாய்ஸ் நோட் (கோவை)",
            beforeMetric: "9.6% HbA1c • 230 Fasting",
            beforeLabel: "8 வருட அதிக சர்க்கரை",
            afterMetric: "5.9% HbA1c • 94 Fasting",
            afterLabel: "75 நாட்களில்",
            metricProgress: 95,
            durationTime: "75 நாட்கள்",
            verifiedDate: "உறுதிசெய்யப்பட்டது • ஜூலை 2026",
            tags: ["HbA1c குறைப்பு", "உணவு சேர்க்கை முறை", "பாரம்பரிய உணவு"],
          },
          {
            id: "audio-senthil",
            name: "செந்தில் நாதன்",
            ageLocation: "51 வயது • திருச்சி",
            category: "insulin",
            badge: "🎉 3 மாத்திரைகள் முழுமையாக நிறுத்தம்",
            title: "“மருத்துவரின் வழிகாட்டலில் மாத்திரைகள் படிப்படியாக நிறுத்தப்பட்டது”",
            quote: "“தினமும் 3 வேளை மாத்திரை சாப்பிட்டும் சர்க்கரை குறையல. HealthEazy டீம் என் கல்லீரல் கொழுப்பை சரிசெஞ்சாங்க. இப்போ ஒரு மாத்திரை கூட இல்லாம Fasting Sugar 98-ல் இருக்கு.”",
            audioDuration: "0:54",
            audioVoiceType: "WhatsApp வாய்ஸ் நோட் (திருச்சி)",
            beforeMetric: "தினசரி 3 மாத்திரைகள் • HbA1c 8.9%",
            beforeLabel: "அதிக மாத்திரை சுமை",
            afterMetric: "0 மாத்திரை • HbA1c 6.1%",
            afterLabel: "மாத்திரை இல்லாத வாழ்வு",
            metricProgress: 89,
            durationTime: "60 நாட்கள்",
            verifiedDate: "உறுதிசெய்யப்பட்டது • ஆகஸ்ட் 2026",
            tags: ["மாத்திரை நிறுத்தம்", "கல்லீரல் சீரமைப்பு", "மருத்துவர் ஆலோசனை"],
          },
          {
            id: "audio-kavitha",
            name: "கவிதா மோகன்",
            ageLocation: "43 வயது • சேலம்",
            category: "energy",
            badge: "🌟 கடுமையான சோர்வு & சுறுசுறுப்பின்மை நீங்கியது",
            title: "“தினமும் காலையில் மிகுந்த புத்துணர்ச்சியோடு விழிக்கிறேன்”",
            quote: "“சாயங்காலம் ஆனா கண் அசந்து தூக்கம் வரும், நடக்குறதுக்கே கஷ்டமா இருக்கும். இப்போ 5 கிலோ மீட்டர் சுலபமா வாக்கிங் போறேன். சுகர் அளவும் கட்டுக்குள் இருக்கு.”",
            audioDuration: "0:42",
            audioVoiceType: "WhatsApp வாய்ஸ் நோட் (சேலம்)",
            beforeMetric: "தொடர் சோர்வு • Fasting 180",
            beforeLabel: "அதிக களைப்பு",
            afterMetric: "உயர் ஆற்றல் • Fasting 95",
            afterLabel: "சுறுசுறுப்பான வாழ்வு",
            metricProgress: 90,
            durationTime: "45 நாட்கள்",
            verifiedDate: "உறுதிசெய்யப்பட்டது • ஆகஸ்ட் 2026",
            tags: ["உயர் ஆற்றல்", "ஆழ்ந்த தூக்கம்", "சுறுசுறுப்பு"],
          },
          {
            id: "audio-anand",
            name: "ஆனந்த் கிருஷ்ணன்",
            ageLocation: "44 வயது • கோவை",
            category: "hba1c",
            badge: "🥗 பாரம்பரிய உணவு முறை & சுகர் கட்டுப்பாடு",
            title: "“சாப்பாடு சாம்பார் சாப்பிட்டும் சுகர் எகிறாத எளிய முறை”",
            quote: "“பாரம்பரிய தென்னிந்திய உணவை சாப்பிட்டுக்கொண்டே சர்க்கரையை 135-க்குள் வைக்க முடியும் என்பதை மாஸ்டர்கிளாஸ் மூலம் உணர்ந்தேன்!”",
            audioDuration: "0:46",
            audioVoiceType: "WhatsApp வாய்ஸ் நோட் (கோவை)",
            beforeMetric: "PPBS 270 mg/dL",
            beforeLabel: "அதிக சுகர் ஸ்பைக்",
            afterMetric: "PPBS 135 mg/dL",
            afterLabel: "சீரான சர்க்கரை",
            metricProgress: 92,
            durationTime: "50 நாட்கள்",
            verifiedDate: "உறுதிசெய்யப்பட்டது • ஜூலை 2026",
            tags: ["உணவு வரிசை", "PPBS கட்டுப்பாடு", "தென்னிந்திய உணவு"],
          },
          {
            id: "audio-priya",
            name: "பிரியா விமல்",
            ageLocation: "39 வயது • சென்னை",
            category: "weight",
            badge: "⚡ 8 கிலோ எடை குறைப்பு & நார்மல் HbA1c",
            title: "“8 கிலோ எடை குறைந்து HbA1c 5.6% ஆக மாறியது”",
            quote: "“இன்சுலின் எதிர்ப்பு குறைந்ததால் மதிய நேர அசதி முழுமையாக நீங்கியது. உடலும் மனதும் மிகுந்த ஆற்றலோடு இருக்கிறது!”",
            audioDuration: "0:38",
            audioVoiceType: "WhatsApp வாய்ஸ் நோட் (சென்னை)",
            beforeMetric: "78 கிலோ • HbA1c 8.4%",
            beforeLabel: "அதிக இன்சுலின் எதிர்ப்பு",
            afterMetric: "70 கிலோ • HbA1c 5.6%",
            afterLabel: "சுறுசுறுப்பான ஆரோக்கியம்",
            metricProgress: 93,
            durationTime: "60 நாட்கள்",
            verifiedDate: "உறுதிசெய்யப்பட்டது • ஆகஸ்ட் 2026",
            tags: ["எடை குறைப்பு", "புத்துணர்ச்சி", "நார்மல் HbA1c"],
          },
        ],
      },
      textSection: {
        badge: "💬 பகுதி 3 • 10,000+ உண்மை பதிவுகள்",
        title: "தொடர்ச்சியான நேரடி",
        titleHighlight: "நோயாளிகளின் நல்வாழ்வு பதிவுகள்",
        subtitle: "படிக்க விரும்பும் பதிவின் மீது கர்சரை வைக்கவும். 3 தொடர் சுழற்சி வரிசைகளில் நோயாளிகளின் உண்மை அனுபவங்கள்.",
        row1: [
          {
            id: "text-1",
            name: "முனைவர் பாலசுப்பிரமணியன்",
            ageLocation: "62 வயது • மதுரை",
            rating: 5,
            badge: "⚡ 11 கிலோ எடை குறைப்பு",
            conditionPill: "📉 HbA1c 9.2% ➔ 5.7%",
            quote: "“உள் உறுப்பு கொழுப்பை கரைத்ததால் இன்சுலின் எதிர்ப்பு நீங்கியது. 11 கிலோ குறைந்து 40 வயதில் இருந்த சுறுசுறுப்பு கிடைத்துள்ளது!”",
            verifiedDate: "உறுதிசெய்யப்பட்டது • மே 2026",
            tag: "உள் உறுப்பு கொழுப்பு",
          },
          {
            id: "text-2",
            name: "கவிதா மோகன்",
            ageLocation: "43 வயது • சேலம்",
            rating: 5,
            badge: "🌟 அதிக புத்துணர்ச்சி",
            conditionPill: "⚡ Fasting 180 ➔ 95 mg/dL",
            quote: "“மதிய சோர்வு முழுமையாக நீங்கியது. தினமும் காலையில் 5 கிலோமீட்டர் எளிதாக நடைப்பயிற்சி செய்கிறேன்!”",
            verifiedDate: "உறுதிசெய்யப்பட்டது • ஆகஸ்ட் 2026",
            tag: "உயர் ஆற்றல்",
          },
          {
            id: "text-3",
            name: "கார்த்திக் ராகவன்",
            ageLocation: "48 வயது • சென்னை",
            rating: 5,
            badge: "💉 35 யூனிட் இன்சுலின் நிறுத்தம்",
            conditionPill: "🎉 இன்சுலின் 35U ➔ 0 யூனிட்",
            quote: "“90 நாட்களில் 35 யூனிட் இன்சுலின் நின்றது. எனது மருத்துவரே இந்த மாற்றத்தை பார்த்து வியந்தார்!”",
            verifiedDate: "உறுதிசெய்யப்பட்டது • ஜூன் 2026",
            tag: "இன்சுலின் விடுதலை",
          },
          {
            id: "text-4",
            name: "ஆனந்த் கிருஷ்ணன்",
            ageLocation: "44 வயது • கோவை",
            rating: 5,
            badge: "🥗 உணவு சேர்க்கை முறை",
            conditionPill: "📊 PPBS 270 ➔ 135 mg/dL",
            quote: "“சாதம், சாம்பார் சாப்பிட்டும் சுகர் ஏறாத தென்னிந்திய உணவு முறை மிக அற்புதம்!”",
            verifiedDate: "உறுதிசெய்யப்பட்டது • ஜூலை 2026",
            tag: "பாரம்பரிய உணவு",
          },
          {
            id: "text-5",
            name: "கீதா ஆர்.",
            ageLocation: "50 வயது • திருநெல்வேலி",
            rating: 5,
            badge: "💉 ஊசி இல்லா நல்வாழ்வு",
            conditionPill: "🛡️ 24U இன்சுலின் ➔ 0 ஊசி",
            quote: "“வலி மிகுந்த தினசரி இன்சுலின் ஊசிகளிலிருந்தும் லோ சுகர் பயத்திலிருந்தும் முழு விடுதலை கிடைத்தது.”",
            verifiedDate: "உறுதிசெய்யப்பட்டது • மே 2026",
            tag: "ஊசி விடுதலை",
          },
          {
            id: "text-6",
            name: "முத்துக்குமார் எஸ்.",
            ageLocation: "57 வயது • திருச்சி",
            rating: 5,
            badge: "🔬 கல்லீரல் கொழுப்பு குணமானது",
            conditionPill: "🧬 கிரேடு 2 கொழுப்பு ➔ நார்மல்",
            quote: "“கடுமையான ஃபேட்டி லிவர் கிரேடு 2 சரியாகி HbA1c 5.9% ஆனது. HealthEazy ஒரு வரப்பிரசாதம்!”",
            verifiedDate: "உறுதிசெய்யப்பட்டது • ஆகஸ்ட் 2026",
            tag: "கல்லீரல் நலம்",
          },
        ],
        row2: [
          {
            id: "text-7",
            name: "செந்தில் நாதன்",
            ageLocation: "51 வயது • திருச்சி",
            rating: 5,
            badge: "💊 3 மாத்திரைகள் நிறுத்தம்",
            conditionPill: "🎉 3 மாத்திரை ➔ 0 மாத்திரை",
            quote: "“3 வேளை மாத்திரைகளும் மருத்துவரின் ஆலோசனையோடு நின்றது. Fasting Sugar இப்போது 98 mg/dL!”",
            verifiedDate: "உறுதிசெய்யப்பட்டது • ஆகஸ்ட் 2026",
            tag: "மாத்திரை நிறுத்தம்",
          },
          {
            id: "text-8",
            name: "மீனாட்சி சுந்தரம்",
            ageLocation: "54 வயது • கோவை",
            rating: 5,
            badge: "📉 8 வருட சுகர் குறைந்தது",
            conditionPill: "📉 HbA1c 9.6% ➔ 5.9%",
            quote: "“8 வருடங்களாக குறையாத சர்க்கரை 75 நாட்களில் 5.9% ஆனது. பட்டினி கிடையாது!”",
            verifiedDate: "உறுதிசெய்யப்பட்டது • ஜூலை 2026",
            tag: "மூல காரணம்",
          },
          {
            id: "text-9",
            name: "லட்சுமி நாராயணன்",
            ageLocation: "46 வயது • பெங்களூரு",
            rating: 5,
            badge: "🔬 ஆய்வக சான்று",
            conditionPill: "📉 HbA1c 10.8% ➔ 6.0%",
            quote: "“HbA1c 10.8%-லிருந்து 6.0% ஆக குறைந்தது. சிறுநீரக பாதிப்பு பயம் முழுமையாக நீங்கியது.”",
            verifiedDate: "உறுதிசெய்யப்பட்டது • ஜூலை 2026",
            tag: "உறுப்புகள் பாதுகாப்பு",
          },
          {
            id: "text-10",
            name: "வெங்கடேஷ் சுப்ரமணியன்",
            ageLocation: "58 வயது • தஞ்சாவூர்",
            rating: 5,
            badge: "🛡️ 12 வருட நோயில் முழு மீட்பு",
            conditionPill: "💊 மெட்பார்மின் மாத்திரை நின்றது",
            quote: "“12 வருடங்களாக சாப்பிட்ட சர்க்கரை மாத்திரைகள் நின்றது. என் வாழ்வின் சிறந்த முடிவு.”",
            verifiedDate: "உறுதிசெய்யப்பட்டது • ஜூன் 2026",
            tag: "முழுமையான மீட்பு",
          },
          {
            id: "text-11",
            name: "பிரியா விமல்",
            ageLocation: "39 வயது • மதுரை",
            rating: 5,
            badge: "🌸 PCOS & சுகர் மீட்பு",
            conditionPill: "⚖️ Fasting Insulin 22 ➔ 6",
            quote: "“PCOS மற்றும் சர்க்கரை இரண்டும் குணமாகி 8 கிலோ எடை குறைந்தது. மாதவிடாய் சீரானது.”",
            verifiedDate: "உறுதிசெய்யப்பட்டது • ஜூலை 2026",
            tag: "ஹார்மோன் சீரமைப்பு",
          },
          {
            id: "text-12",
            name: "சரவணன் கே.",
            ageLocation: "56 வயது • ஈரோடு",
            rating: 5,
            badge: "📉 14 வருட சர்க்கரைக்கு விடை",
            conditionPill: "🎉 4 மருந்து ➔ 0 மருந்து",
            quote: "“4 மருந்துகள் சாப்பிட்ட நான் 100 நாட்களில் மருந்தில்லா வாழ்வை அடைந்தேன். HbA1c 5.7%!”",
            verifiedDate: "உறுதிசெய்யப்பட்டது • ஜூன் 2026",
            tag: "14 வருட நலம்",
          },
        ],
        row3: [
          {
            id: "text-13",
            name: "ரமேஷ் சந்திரன்",
            ageLocation: "52 வயது • வேலூர்",
            rating: 5,
            badge: "📉 Fasting சுகர் இயல்பு நிலை",
            conditionPill: "⚡ Fasting 220 ➔ 92 mg/dL",
            quote: "“காலை சர்க்கரை 220-லிருந்து 92 mg/dL ஆனது. 15 வருடங்களுக்கு முன் இருந்த சுறுசுறுப்பு மீண்டும் வந்துள்ளது!”",
            verifiedDate: "உறுதிசெய்யப்பட்டது • ஜூலை 2026",
            tag: "காலை சுகர்",
          },
          {
            id: "text-14",
            name: "ராதிகா சீனிவாசன்",
            ageLocation: "47 வயது • சென்னை",
            rating: 5,
            badge: "🥗 பட்டினி இல்லாத டயட்",
            conditionPill: "📉 HbA1c 8.8% ➔ 5.6%",
            quote: "“கடுமையான டயட் இல்லை. உணவு சேர்க்கை மற்றும் தூக்க ஒழுங்குமுறை என் உடலை முழுமையாக மாற்றியது.”",
            verifiedDate: "உறுதிசெய்யப்பட்டது • ஜூன் 2026",
            tag: "உயிரியல் கடிகாரம்",
          },
          {
            id: "text-15",
            name: "நித்யா பார்த்தசாரதி",
            ageLocation: "41 வயது • திருப்பூர்",
            rating: 5,
            badge: "⚡ இனிப்பு ஆசை நீங்கியது",
            conditionPill: "🧬 டிரைகிளிசரைடு 280 ➔ 118",
            quote: "“சாப்பிட்டதும் வரும் தூக்கமும் இனிப்பு சாப்பிட வேண்டும் என்ற தீவிர ஆசையும் 2 வாரத்தில் காணாமல் போனது.”",
            verifiedDate: "உறுதிசெய்யப்பட்டது • ஆகஸ்ட் 2026",
            tag: "ஆசைகள் கட்டுப்பாடு",
          },
          {
            id: "text-16",
            name: "சுந்தரமூர்த்தி பி.",
            ageLocation: "65 வயது • பாண்டிச்சேரி",
            rating: 5,
            badge: "🦶 நரம்பு எரிச்சல் குணம்",
            conditionPill: "🌟 நரம்பு உணர்வு திரும்பியது",
            quote: "“பாதத்தில் இருந்த கடுமையான எரிச்சல் மற்றும் உணர்வின்மை நீங்கி இயல்பாக நடக்க முடிகிறது.”",
            verifiedDate: "உறுதிசெய்யப்பட்டது • மே 2026",
            tag: "நரம்பு நலம்",
          },
          {
            id: "text-17",
            name: "தீபா ரவிச்சந்திரன்",
            ageLocation: "45 வயது • திண்டுக்கல்",
            rating: 5,
            badge: "❤️ கொலஸ்ட்ரால் & சுகர் நார்மல்",
            conditionPill: "📊 கொலஸ்ட்ரால் 260 ➔ 174",
            quote: "“கொலஸ்ட்ரால் மற்றும் சர்க்கரை இரண்டுமே மாத்திரை இன்றி ஒரே நேரத்தில் சீரானது. மிகச்சிறந்த சிகிச்சை முறை.”",
            verifiedDate: "உறுதிசெய்யப்பட்டது • ஜூலை 2026",
            tag: "இதய பாதுகாப்பு",
          },
          {
            id: "text-18",
            name: "விஜய் ஆனந்த்",
            ageLocation: "49 வயது • காஞ்சிபுரம்",
            rating: 5,
            badge: "🛡️ சிறுநீரகம் நலம் பெற்றது",
            conditionPill: "🔬 eGFR நார்மல் • HbA1c 5.7%",
            quote: "“டயாலிசிஸ் வந்துவிடுமோ என்ற பயத்தில் இருந்த எனக்கு 4 மாதங்களில் அனைத்து டெஸ்ட் முடிவுகளும் நார்மல் ஆனது!”",
            verifiedDate: "உறுதிசெய்யப்பட்டது • ஆகஸ்ட் 2026",
            tag: "சிறுநீரக பாதுகாப்பு",
          },
        ],
      },
      videoModalLabels: {
        watchReel: "முழு அனுபவ வீடியோவை பார்க்க",
        patientStory: "நோயாளியின் உண்மை வெற்றி கதை",
        verifiedRemission: "உறுதிசெய்யப்பட்ட மருத்துவ வெற்றி",
        closeModal: "மூடுக",
        bookMasterclass: "நேரலை மாஸ்டர்கிளாஸில் உடனே இணையுங்கள்",
      },
      orbitalLabels: {
        orbitHint: "✨ தொடர் சுழற்சி வட்ட வடிவம் • நிறுத்த கர்சரை வைக்கவும் • வீடியோவை பார்க்க தட்டவும்",
        hoverPause: "சுழற்சி நிறுத்தப்பட்டது",
        activeSpotlight: "சிறப்பு வீடியோ பதிவு",
        watchReelModal: "முழு வீடியோவை பார்க்க",
        listenVoiceNote: "நேரடி WhatsApp ஆடியோவை கேட்க",
        pauseOrbit: "சுழற்சியை நிறுத்து",
        playOrbit: "தொடர் சுழற்சி",
        rotateLeft: "முந்தைய கதை",
        rotateRight: "அடுத்த கதை",
      },
      ctaText: "சர்க்கரை நோய் மீட்பு பயணத்தை தொடங்குங்கள்",
      ctaSubtext: "10,000-க்கும் மேற்பட்ட நோயாளிகளுடன் இணைந்து உங்கள் சர்க்கரையை கட்டுப்படுத்துங்கள்",
    },
    masterclass: {
      badge: "🔴 நேரலை பிரத்யேக மாஸ்டர்கிளாஸ்",
      title: "சர்க்கரை நோய் மீட்பு",
      titleHighlight: "மாஸ்டர்கிளாஸ்",
      titleSuffix: "— இன்சுலின் எதிர்ப்பை வெல்லுங்கள்",
      subtitle: "2 மணி நேர சிறப்பு மருத்துவ நேரலை வகுப்பு. இன்சுலின் எதிர்ப்பை குறைத்து, HbA1c அளவை சீராக்கி, மாத்திரை தேவையை குறைப்பதற்கான முழுமையான அறிவியல் வழிகாட்டி.",
      pricing: {
        originalPrice: "₹999",
        currentPrice: "₹99",
        currency: "₹",
        discountBadge: "90% பிரத்யேக தள்ளுபடி",
        offerNote: "⚡ முதல் 100 முன்பதிவுகளுக்கு மட்டுமே பொருந்தும்",
      },
      meta: {
        targetDate: WEBINAR_CONFIG.eventStartIST || WEBINAR_CONFIG.eventDateISO,
        date: {
          label: "தேதி",
          value: WEBINAR_CONFIG.eventDateTa || WEBINAR_CONFIG.eventDate,
          sub: "மாலை நேரலை வகுப்பு",
        },
        time: {
          label: "நேரம்",
          value: WEBINAR_CONFIG.eventTimeTa || WEBINAR_CONFIG.eventTime,
          sub: "2 மணி நேரம் (IST)",
        },
        platform: {
          label: "தளம்",
          value: "Zoom நேரலை HD",
          sub: "நேரடி கேள்வி-பதில் வசதி",
        },
        language: {
          label: "மொழி",
          value: "தமிழ் & English",
          sub: "இருமொழி வழிகாட்டல்",
        },
      },
      doctor: {
        name: "டாக்டர் பிரவீன் ராஜ்",
        role: "MBBS, MD (Internal Medicine), CPCDM, MBA, FAGE",
        experience: "Diabetologist and Founder - HealthEazy",
        badge: "நிறுவனர் & மருத்துவர்",
        videoCaption: "“சர்க்கரை நோய் நிரந்தரமானது அல்ல. சரியான அறிவியல் உணவு முறையில் இன்சுலின் எதிர்ப்பை முறியடிக்க முடியும்.”",
        videoHint: "மருத்துவர் பிரவீன் ராஜின் வீடியோவை பார்க்க தட்டவும்",
        quote: "10,000-க்கும் மேற்பட்டோர் தங்கள் HbA1c-ஐ 5.9%-க்கு கீழ் கொண்டுவந்த முறையை அறிந்துகொள்ளுங்கள்.",
      },
      countdown: {
        heading: "வகுப்பு தொடங்க இன்னும்",
        days: "நாட்கள்",
        hours: "மணி",
        minutes: "நிமிடம்",
        seconds: "நொடி",
      },
      scarcity: {
        seatsLeft: 14,
        totalSeats: 100,
        seatsText: "விரையுங்கள்! இந்த வகுப்பில் 14 இடங்கள் மட்டுமே மீதமுள்ளன",
        bookedPercent: "86% முன்பதிவு முடிந்தது",
        urgentBadge: "🔥 வேகமாக நிறைகிறது",
      },
      takeawaysTitle: "இந்த 2 மணி நேர வகுப்பில் நீங்கள் அறிந்துகொள்வது:",
      takeaways: [
        {
          title: "இன்சுலின் எதிர்ப்பை முறியடிக்கும் வழி",
          desc: "ரத்த சர்க்கரை அளவு கூடுவதற்கான மூல காரணத்தை அறிந்து செல்களை மீண்டும் சுறுசுறுப்பாக்கும் முறை.",
        },
        {
          title: "பட்டினி இல்லாத சத்தான உணவு முறை",
          desc: "நமது பாரம்பரிய உணவுகளிலேயே சர்க்கரை அளவை உயர்த்தாத சரியான உணவு சேர்க்கை ரகசியம்.",
        },
        {
          title: "மாத்திரைகளை பாதுகாப்பாக குறைக்கும் முறை",
          desc: "மருத்துவர்களின் நேரடி வழிகாட்டலில் மாத்திரைகளின் அளவை படிப்படியாக குறைப்பது எப்படி.",
        },
        {
          title: "நேரடி கேள்வி-பதில் & மருத்துவ ஆலோசனை",
          desc: "உங்கள் தனிப்பட்ட உடல்நல சந்தேகங்களுக்கு சிறப்பு மருத்துவரிடம் நேரலையில் உடனடி தீர்வு.",
        },
      ],
      bonusesTitle: "இலவசமாக கிடைக்கும் கூடுதல் பலன்கள்:",
      bonuses: [
        {
          icon: "🥗",
          title: "தனிப்பயனாக்கப்பட்ட உணவு வழிகாட்டி PDF",
          value: "இலவசம்",
          desc: "தென்னிந்திய பாரம்பரிய உணவுகளுக்கான 7 நாள் முழுமையான டயட் சார்ட்.",
        },
        {
          icon: "🎥",
          title: "வகுப்பின் வாழ்நாள் முழுமையான ரெக்கார்டிங்",
          value: "இலவசம்",
          desc: "வகுப்பு முடிந்த பிறகும் நீங்கள் எப்போது வேண்டுமானாலும் மீண்டும் பார்த்து பயன்பெறலாம்.",
        },
        {
          icon: "📊",
          title: "சர்க்கரை அளவு கண்காணிப்பு அட்டவணை",
          value: "இலவசம்",
          desc: "தினசரி Fasting மற்றும் உணவுக்குப் பின் சர்க்கரை அளவை துல்லியமாக கண்காணிக்க எளிய டிராக்கர்.",
        },
      ],
      cta: {
        buttonText: "Join Our Masterclass",
        buttonSubtext: "2 மணி நேர நேரலை + 3 இலவச போனஸ்கள் + கேள்வி-பதில்",
        guaranteeText: "100% முழுமையான மருத்துவ வழிகாட்டல் உத்தரவாதம்",
        instantLinkNotice: "முன்பதிவு செய்தவுடன் WhatsApp Community இணைப்பு & நேரலை அப்டேட்கள் WhatsApp-க்கு அனுப்பப்படும்",
      },
      modal: {
        title: "உங்கள் நேரலை பாஸை உறுதி செய்யுங்கள்",
        subtitle: "2 மணி நேர நேரலை மருத்துவ வழிகாட்டல் • நேரடி கேள்வி-பதில்",
        nameLabel: "முழு பெயர்",
        namePlaceholder: "உங்கள் பெயரை உள்ளிடவும்",
        phoneLabel: "WhatsApp மொபைல் எண்",
        phonePlaceholder: "10 இலக்க மொபைல் எண்",
        ageLabel: "வயது",
        agePlaceholder: "உதா: 45",
        locationLabel: "ஊர் / இருப்பிடம்",
        locationPlaceholder: "உதா: சென்னை, கோவை, மதுரை...",
        emailLabel: "மின்னஞ்சல் முகவரி",
        emailPlaceholder: "name@example.com",
        professionLabel: "தொழில் / பணி",
        professionPlaceholder: "உதா: ஆசிரியர், வணிகம், பணி...",
        optionalText: "(விருப்பப்பட்டால்)",
        summaryTitle: "கட்டண விவரம்",
        originalPriceLabel: "வழக்கமான கட்டணம்",
        discountLabel: "சிறப்பு தள்ளுபடி (90% OFF)",
        totalPayableLabel: "செலுத்த வேண்டிய தொகை",
        submitBtn: "இடத்தை உடனே உறுதி செய்க",
        securityNote: "🔒 256-bit பாதுகாப்பான பணப்பரிவர்த்தனை (UPI, Cards, NetBanking)",
        successMessage: "🎉 முன்பதிவு வெற்றிகரமாக முடிந்தது! நேரலை Zoom இணைப்பு பெற கீழே உள்ள WhatsApp குழுவில் இணையுங்கள்.",
        closeBtn: "நிறைவு செய்க",
        whatsappCommunityBtn: "வாட்ஸ்அப் கம்யூனிட்டியில் இணையுங்கள்",
        whatsappCommunityHeading: "அடுத்த முக்கிய நடவடிக்கை: WhatsApp குழுவில் இணையுங்கள்",
        whatsappCommunitySubtext: "நேரலை Zoom இணைப்பு, டயட் PDF மற்றும் மருத்துவ வழிகாட்டல்கள் அனைத்தும் இந்த பிரத்யேக வாட்ஸ்அப் குழுவிலேயே பகிரப்படும்.",
      },
    },
    faq: {
      badge: "❓ உங்கள் சந்தேகங்களுக்கான விடைகள்",
      title: "அடிக்கடி கேட்கப்படும்",
      titleHighlight: "கேள்விகள்",
      titleSuffix: "— சர்க்கரை நோய் மீட்பு & மாஸ்டர்கிளாஸ்",
      subtitle: "சர்க்கரை நோய் மீட்பு, எங்களின் மருத்துவ முறை மற்றும் ₹99 நேரலை மாஸ்டர்கிளாஸ் பற்றிய உங்கள் அனைத்து சந்தேகங்களுக்கும் மருத்துவர்களின் நேரடி அறிவியல் விளக்கம்.",
      searchPlaceholder: "உங்கள் கேள்வியை தேடுங்கள் (உதா: மாத்திரை, உணவு, ரெக்கார்டிங், 250+)...",
      noResultsText: "கேள்விகள் எதுவும் பொருந்தவில்லை",
      noResultsSubtext: "வேறு வார்த்தைகளை பயன்படுத்தி தேடவும் அல்லது மேலே உள்ள பிரிவுகளை தேர்வு செய்யவும்.",
      resetFilterText: "அனைத்து கேள்விகளையும் காண்க",
      expandAllText: "அனைத்தையும் திற",
      collapseAllText: "அனைத்தையும் சுருக்கு",
      questionsCountText: "கேள்விகள் உள்ளன",
      categories: [
        { key: "all", label: "அனைத்து கேள்விகள்", icon: "✨" },
        { key: "remission", label: "சர்க்கரை நோய் மீட்பு", icon: "🩺" },
        { key: "masterclass", label: "மாஸ்டர்கிளாஸ் விவரம்", icon: "🎓" },
        { key: "diet", label: "உணவு & ஊட்டச்சத்து", icon: "🥗" },
        { key: "medication", label: "மாத்திரைகள் & பாதுகாப்பு", icon: "💊" },
      ],
      items: [
        {
          id: "faq-1",
          category: "remission",
          categoryBadge: "அறிவியல் உண்மை",
          question: "சர்க்கரை நோயை (Type 2 Diabetes) இயற்கை முறையில் குணப்படுத்த / மீட்டெடுக்க (Remission) முடியுமா?",
          answer: "ஆம், நிச்சயம் முடியும்! சரியான உணவுப் பழக்கம், வாழ்க்கை முறை மாற்றங்கள், உடல் எடை கட்டுப்பாடு, எளிய உடற்பயிற்சி மற்றும் மருத்துவ வழிகாட்டல் மூலம் டைப் 2 சர்க்கரை நோயை இயற்கையாகவே மீட்டெடுக்க (Remission) முடியும். இந்த நேரலை வெபினாரில், அதை எவ்வாறு சீரான அறிவியல் முறையில் அணுகுவது என்பதை நீங்கள் முழுமையாகப் புரிந்து கொள்ளலாம்.",
          highlightPoints: [
            "இன்சுலின் எதிர்ப்பை வேரிலிருந்தே சரிசெய்யும் அறிவியல் முறை",
            "பட்டினி கிடக்காமல் சர்க்கரையை கட்டுப்படுத்தும் எளிய உணவு பழக்கம்",
            "மருத்துவ வழிகாட்டலில் படிப்படியாக நலம் பெறும் நேரடி திட்டம்"
          ],
          doctorNote: "மருத்துவ விளக்கம்: எந்தவித நீரிழிவு மாத்திரைகளும் இன்றி தொடர்ந்து 3 மாதங்களுக்கு HbA1c அளவு 6.5%-க்கு கீழ் இருப்பதே 'சர்க்கரை நோய் மீட்பு' (Remission) ஆகும்.",
          badge: "இயற்கை தீர்வு"
        },
        {
          id: "faq-2",
          category: "masterclass",
          categoryBadge: "கட்டண விவரம்",
          question: "இந்த மாஸ்டர்கிளாஸ் கட்டணம் உண்மையிலேயே ₹99 மட்டுமேதானா?",
          answer: "ஆம், இந்த நேரலை மாஸ்டர்கிளாஸ் கட்டணம் ₹99 மட்டுமே. இதன் வழக்கமான மதிப்பு ₹999 என்றாலும், இந்த வகுப்பில் நீங்கள் வெறும் ₹99 செலுத்தி கலந்துகொள்ளலாம். ஒரு வகுப்பிற்கு 50 இடங்கள் மட்டுமே ஒதுக்கப்படுவதால், இடங்கள் நிறைவடைவதற்குள் இப்போதே உங்கள் முன்பதிவை செய்து கொள்ளுங்கள்.",
          highlightPoints: [
            "₹999 மதிப்புள்ள சிறப்பு மாஸ்டர்கிளாஸ் வெறும் ₹99 மட்டுமே",
            "ஒரு வகுப்பிற்கு 50 இடங்கள் மட்டுமே அனுமதி",
            "முன்பதிவு செய்தவுடன் WhatsApp Community இணைப்பு & நேரலை தகவல்கள் WhatsApp-க்கு வரும்"
          ],
          badge: "₹99 மட்டுமே"
        },
        {
          id: "faq-3",
          category: "remission",
          categoryBadge: "அதிக சர்க்கரை கட்டுப்பாடு",
          question: "எனது ரத்த சர்க்கரை அளவு 250+ mg/dL உள்ளது. இந்த வெபினார் எனக்குப் பொருந்துமா?",
          answer: "ஆம், நிச்சயமாக! நீங்கள் ஆரம்ப நிலையில் (Prediabetes) இருந்தாலும், பல வருடங்களாக டைப் 2 சர்க்கரை நோயால் பாதிக்கப்பட்டிருந்தாலும் அல்லது சர்க்கரை அளவு 250+ என மிக அதிகமாக இருந்தாலும் இந்த வெபினார் உங்களுக்கு மிகவும் பயனுள்ளதாக இருக்கும். சர்க்கரை அளவை சிறப்பாகக் கட்டுப்படுத்த என்னென்ன வழிமுறைகள் உதவும் என்பதை நீங்கள் தெளிவாக அறிந்துகொள்ளலாம்.",
          highlightPoints: [
            "சர்க்கரை அளவு 250+ mg/dL அல்லது அதிக ஏற்ற இறக்கம் உள்ளவர்களுக்கும் ஏற்றது",
            "சர்க்கரை திடீரென அதிகரிப்பதற்கான மூல காரணத்தை அறிந்து கொள்ளலாம்",
            "பாதுகாப்பாக சர்க்கரை அளவை குறைப்பதற்கான தினசரி பழக்கவழக்கங்கள்"
          ],
          badge: "சர்க்கரை 250+"
        },
        {
          id: "faq-4",
          category: "medication",
          categoryBadge: "மருத்துவ பாதுகாப்பு",
          question: "நான் ஏற்கனவே சர்க்கரை மாத்திரைகள் எடுத்து வருகிறேன். அப்படியிருந்தும் இதில் கலந்துகொள்ளலாமா?",
          answer: "தாராளமாகப் பங்கேற்கலாம்! நீங்கள் தற்போது உட்கொள்ளும் மருந்துகளோடு சரியான உணவு மற்றும் வாழ்க்கை முறை மாற்றங்களை எவ்வாறு இணைத்துப் பின்பற்றுவது என்பதை இந்த வெபினார் விளக்கும். மாத்திரைகளின் அளவை மாற்றுவது அல்லது குறைப்பது மருத்துவர்களின் நேரடி கண்காணிப்பில் மட்டுமே செய்யப்பட வேண்டும்.",
          highlightPoints: [
            "தற்போது எடுக்கும் மாத்திரைகளோடு எளிய உணவு முறையை இணைக்கும் வழிகாட்டல்",
            "மாத்திரைகளை நீங்களாகவே திடீரென நிறுத்தக் கூடாது",
            "மருத்துவரின் கண்காணிப்பில் பாதுகாப்பாக மாத்திரைகளை குறைக்கும் முறை"
          ],
          doctorNote: "முக்கிய பாதுகாப்பு குறிப்பு: மருத்துவரின் ஆலோசனை இன்றி மருந்துகளின் அளவை நீங்களாக மாற்றக் கூடாது.",
          badge: "மருத்துவ பாதுகாப்பு"
        },
        {
          id: "faq-5",
          category: "remission",
          categoryBadge: "முன்னேற்ற காலம்",
          question: "சர்க்கரை அளவில் நல்ல முன்னேற்றம் தெரிய எத்தனை நாட்கள் ஆகும்?",
          answer: "ஒவ்வொருவரின் உடல்நிலையைப் பொறுத்து பலன்கள் மாறுபடும். எனினும், பரிந்துரைக்கப்படும் வாழ்க்கை முறை மாற்றங்களைத் தொடர்ந்து பின்பற்றுவதன் மூலம் 2 முதல் 4 வாரங்களிலேயே ரத்த சர்க்கரை அளவுகளில் நல்ல சாதகமான மாற்றங்களை நீங்கள் உணர முடியும். நீண்ட கால சர்க்கரை நோய் மீட்பு என்பது உங்கள் உடலமைப்பு, உடல்நிலை, தொடர் முயற்சி மற்றும் மருத்துவ வழிகாட்டலைப் பொறுத்தது.",
          highlightPoints: [
            "2 முதல் 4 வாரங்களிலேயே சர்க்கரை அளவில் நல்ல முன்னேற்றம் தெரியும்",
            "பட்டினி கிடக்காமல் ஆரோக்கியமான வளர்சிதை மாற்ற சீரமைப்பு",
            "தொடர் முயற்சி மற்றும் மருத்துவர் வழிகாட்டலில் நிரந்தர நலம்"
          ],
          badge: "2–4 வாரங்கள்"
        },
        {
          id: "faq-6",
          category: "masterclass",
          categoryBadge: "நேரலை வகுப்பு & மருத்துவ வழிகாட்டல்",
          question: "நான் வெபினாரில் கலந்துகொள்ள முடியாவிட்டால் ரெக்கார்டிங் கிடைக்குமா?",
          answer: "இது ஒரு நேரடி கலந்துரையாடல் வகுப்பு என்பதால், இதன் வீடியோ பதிவு (Recording) வழங்கப்பட மாட்டாது. வகுப்பின் முழுமையான பயனைப் பெறவும், மருத்துவர்களிடம் நேரலையில் சந்தேகங்களைக் கேட்கவும், குறிப்பிட்ட நேரத்தில் நேரலையில் தவறாமல் கலந்துகொள்ளுங்கள்.",
          highlightPoints: [
            "மருத்துவர்களிடம் நேரடி கேள்வி-பதில் அரங்கம் (Live Q&A)",
            "நேரலையில் கலந்துகொள்பவர்களுக்கு பிரத்யேக மருத்துவ வழிகாட்டல் ஆதாரங்கள்",
            "ரெக்கார்டிங் வழங்கப்படாது — நேரலையில் தவறாமல் இணையுங்கள்"
          ],
          badge: "நேரலை மட்டுமே"
        }
      ],
      helpCard: {
        badge: "💬 மேலும் சந்தேகங்கள் உள்ளதா?",
        title: "எங்கள் மருத்துவ ஒருங்கிணைப்பாளரிடம் நேரடியாக பேசுங்கள்",
        description: "உங்கள் தனிப்பட்ட உடல்நல நிலை அல்லது மாஸ்டர்கிளாஸ் பற்றிய சந்தேகங்களுக்கு எங்கள் மருத்துவ ஆலோசனைக் குழுவிடம் இப்போதே தெளிவு பெறுங்கள்.",
        ctaButtonText: "நேரலை வகுப்பில் இணையுங்கள்",
        ctaSubtext: "2 மணி நேர நேரலை + கேள்வி-பதில் + 3 இலவச போனஸ்கள்",
        whatsappText: "WhatsApp-ல் பேசவும்",
        whatsappNumber: "+91 90437 76890",
        doctorName: "HealthEazy மருத்துவ உதவிக் குழு",
        doctorRole: "மூத்த மருத்துவ ஆலோசகர்",
        responseSpeed: "⚡ 5 நிமிடங்களில் உடனடி பதில்"
      }
    },
  },
};

export const languagesList: { code: Language; label: string; nativeLabel: string }[] = [
  { code: "en", label: "English", nativeLabel: "English" },
  { code: "ta", label: "Tamil", nativeLabel: "தமிழ்" },
];

/**
 * Dedicated content retrieval service
 */
export const getContent = (lang: Language): ContentData => {
  return contentDictionary[lang] || contentDictionary.en;
};
