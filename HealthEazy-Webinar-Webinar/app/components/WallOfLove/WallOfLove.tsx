"use client";

import React from "react";
import { ShieldCheck, Star, Sparkles } from "lucide-react";
import styles from "./WallOfLove.module.css";
import { useLanguage, getConsultationCtaText } from "../../context/LanguageContext";
import { trackCTAClick, CTASource } from "../../lib/analytics";

interface WallOfLoveProps {
  onRegisterClick?: (source?: CTASource) => void;
}

interface Testimonial {
  id: string;
  categoryTag: string;
  categoryTagTa: string;
  headline: string;
  headlineTa: string;
  quote: string;
  quoteTa: string;
  name: string;
  programTag: string;
  programTagTa: string;
  rating: number;
  metric?: string;
  metricTa?: string;
}

/* ─────────────────────────────────────────────────────────────
   13 Polished Testimonials — split across 3 marquee rows
───────────────────────────────────────────────────────────── */
const TESTIMONIALS: Testimonial[] = [
  {
    id: "t-01",
    categoryTag: "Diabetes Reversal",
    categoryTagTa: "நீரிழிவு மீட்பு",
    headline: "21 Days That Changed Everything",
    headlineTa: "எல்லாவற்றையும் மாற்றிய 21 நாட்கள்",
    quote:
      "Every single day of the program brought new, practical insights I could act on immediately. The coaches and doctors were always on hand — patiently, promptly, and without judgment.",
    quoteTa:
      "21 நாள் திட்டத்தின் ஒவ்வொரு நாளும் உடனடியாக செயல்படுத்தக்கூடிய நடைமுறை அறிவுகளை கொண்டு வந்தது.",
    name: "Radhika Raman",
    programTag: "21-Day Diabetes Reversal",
    programTagTa: "21 நாள் திட்டம்",
    rating: 5,
    metric: "21-Day Program",
    metricTa: "21 நாள் திட்டம்",
  },
  {
    id: "t-02",
    categoryTag: "Holistic Healthcare",
    categoryTagTa: "ஒருங்கிணைந்த சுகாதாரம்",
    headline: "Technology Meets Personalized Care",
    headlineTa: "தொழில்நுட்பமும் தனிப்பட்ட கவலையும்",
    quote:
      "Booking consultations and following my prescribed routine was completely seamless. HealthEazy blends technology with personalized, affordable care in a way nothing else does.",
    quoteTa:
      "ஆலோசனைகளை பதிவு செய்வதும் வழக்கத்தை பின்பற்றுவதும் மிகவும் எளிதாக இருந்தது.",
    name: "A. Mohamed Iqbal",
    programTag: "Holistic Health Program",
    programTagTa: "ஒருங்கிணைந்த திட்டம்",
    rating: 4.5,
    metric: "Seamless Experience",
    metricTa: "தடையற்ற அனுபவம்",
  },
  {
    id: "t-03",
    categoryTag: "Mindset & Wellness",
    categoryTagTa: "மனநிலை & நல்வாழ்வு",
    headline: "From Pre-Diabetic to Fully Transformed",
    headlineTa: "முன்-நீரிழிவிலிருந்து முழு மாற்றம்",
    quote:
      "More than the physical changes, I am seeing a profound mindset shift within me. With HealthEazy's guidance, I know I will fully step out of the pre-diabetic range — and inspire others.",
    quoteTa:
      "உடல் மாற்றங்களை விட, என்னுள் ஒரு ஆழமான மனநிலை மாற்றம் நிகழ்வதை பார்க்கிறேன்.",
    name: "Aysha",
    programTag: "Diabetes Reversal Program",
    programTagTa: "நீரிழிவு மீட்பு திட்டம்",
    rating: 5,
    metric: "Mindset Shift",
    metricTa: "மனநிலை மாற்றம்",
  },
  {
    id: "t-04",
    categoryTag: "Live Yoga & Gut Health",
    categoryTagTa: "நேரலை யோகா & குடல் ஆரோக்கியம்",
    headline: "Expert Guidance That Truly Enlightens",
    headlineTa: "உண்மையாக ஒளி பரப்பும் நிபுணர் வழிகாட்டுதல்",
    quote:
      "The live yoga sessions were exceptional — expertly conducted and deeply insightful. Our doctors shared invaluable knowledge on skin and gut health we had simply never encountered before.",
    quoteTa:
      "நேரலை யோகா வகுப்புகள் விதிவிலக்காக இருந்தன. சரும மற்றும் குடல் ஆரோக்கியம் பற்றிய மதிப்புமிக்க அறிவை மருத்துவர்கள் பகிர்ந்தனர்.",
    name: "Ramarajini",
    programTag: "Yoga & Gut Wellness",
    programTagTa: "யோகா & குடல் நல்வாழ்வு",
    rating: 4.5,
    metric: "Live Expert Sessions",
    metricTa: "நேரலை நிபுணர் அமர்வுகள்",
  },
  {
    id: "t-05",
    categoryTag: "Daily Habit Tracking",
    categoryTagTa: "தினசரி பழக்க கண்காணிப்பு",
    headline: "Consistency Is the New Medicine",
    headlineTa: "நிலைத்தன்மையே புதிய மருந்து",
    quote:
      "Seeing my progress through the habit tracker is genuinely motivating. The team holds me accountable and keeps me inspired — every single day toward a healthier future.",
    quoteTa:
      "பழக்க கண்காணிப்பி மூலம் என் முன்னேற்றத்தை பார்ப்பது உண்மையிலேயே உந்துதலாக இருக்கிறது.",
    name: "Verified Member",
    programTag: "Habit Tracker Program",
    programTagTa: "பழக்க கண்காணிப்பு திட்டம்",
    rating: 5,
    metric: "Daily Streak",
    metricTa: "தினசரி வரிசை",
  },
  {
    id: "t-06",
    categoryTag: "Mindful Living",
    categoryTagTa: "கவனமான வாழ்க்கை",
    headline: "Chew More. Eat Less. Feel Full Longer.",
    headlineTa: "அதிகமாக மெல்லுங்கள். குறைவாக சாப்பிடுங்கள்.",
    quote:
      "In just two days of mindful chewing, I feel satisfied with smaller portions and stay full for over 3 hours — zero hunger pangs. One simple habit shift, powerful results.",
    quoteTa:
      "இரண்டு நாட்களில் 30+ முறை மெல்லும் பழக்கத்தில், சிறிய அளவிலேயே திருப்தி கிடைக்கிறது மற்றும் 3 மணி நேரத்திற்கு மேல் பசி எடுக்கவில்லை.",
    name: "Community Member",
    programTag: "Mindful Living Program",
    programTagTa: "கவனமான வாழ்க்கை திட்டம்",
    rating: 4,
    metric: "3+ Hrs Satiety",
    metricTa: "3+ மணி நேர திருப்தி",
  },
  {
    id: "t-07",
    categoryTag: "Daily Habit Tracking",
    categoryTagTa: "தினசரி பழக்க கண்காணிப்பு",
    headline: "Five Small Habits. One Unrecognisable Life.",
    headlineTa: "ஐந்து சிறிய பழக்கங்கள். ஒரு முற்றிலும் மாறிய வாழ்க்கை.",
    quote:
      "Skipped the lift, added vegetables, organised my desk, ate without TV, and started walking. Looking at myself now, I genuinely asked: 'Is this really me?' It really is.",
    quoteTa:
      "லிஃப்ட் தவிர்த்தேன், காய்கறிகள் சேர்த்தேன், பணியிட சுத்தம், டிவி இல்லாமல் சாப்பிட்டேன், நடைப்பயிற்சி செய்தேன்.",
    name: "Parthasarathy",
    programTag: "CRP Habit Program",
    programTagTa: "CRP பழக்க திட்டம்",
    rating: 5,
    metric: "5 Habits Locked In",
    metricTa: "5 பழக்கங்கள்",
  },
  {
    id: "t-08",
    categoryTag: "Life Coaching",
    categoryTagTa: "வாழ்க்கை பயிற்சி",
    headline: "Learning to Honour Myself First",
    headlineTa: "முதலில் என்னை மதிக்க கற்றுக்கொள்கிறேன்",
    quote:
      "Beyond knowledge, I have been learning from how Muthulakshmi Ma'am carries herself — with self-respect and authentic confidence. Not just my health, but how I see my own worth has changed.",
    quoteTa:
      "அறிவுக்கு அப்பால், மாறாத தன்னம்பிக்கையுடன் முதுலக்ஷ்மி மேடம் செயல்படும் விதத்திலிருந்து கற்கிறேன்.",
    name: "Verified Member",
    programTag: "Life Coaching & Mentorship",
    programTagTa: "வாழ்க்கை பயிற்சி",
    rating: 4.5,
    metric: "Self-Worth Restored",
    metricTa: "சுய மதிப்பு மீட்கப்பட்டது",
  },
  {
    id: "t-09",
    categoryTag: "Metabolic Health",
    categoryTagTa: "வளர்சிதை மாற்ற ஆரோக்கியம்",
    headline: "Morning Ritual. Real Numbers. Real Results.",
    headlineTa: "காலை சடங்கு. உண்மையான எண்கள். உண்மையான முடிவுகள்.",
    quote:
      "Soaked fenugreek water, morning sunlight walk, coffee without sugar — BP perfectly normal, blood sugar 111 mg/dL. A morning routine that actually moves the needle every single day.",
    quoteTa:
      "வெந்தயம் நீர், காலை சூரிய நடை, சர்க்கரை இல்லாத காபி. BP: சாதாரணம். சர்க்கரை: 111 mg/dL.",
    name: "Verified Member",
    programTag: "Metabolic Health Track",
    programTagTa: "வளர்சிதை மாற்ற ஆரோக்கிய பாதை",
    rating: 5,
    metric: "BS 111 mg/dL",
    metricTa: "சர்க்கரை 111 mg/dL",
  },
  {
    id: "t-10",
    categoryTag: "Nutritional Clarity",
    categoryTagTa: "ஊட்டச்சத்து தெளிவு",
    headline: "Protein Decoded. Doubts Gone. Energy Back.",
    headlineTa: "புரதம் புரிந்தது. சந்தேகங்கள் நீங்கின. ஆற்றல் திரும்பியது.",
    quote:
      "The protein deep-dive session with Sivapakkiyam Ma'am cleared every question I had been holding onto. One of the most useful health education sessions I have ever attended.",
    quoteTa:
      "சிவபாக்கியம் மேடாமின் புரத அமர்வு என் அனைத்து சந்தேகங்களையும் தீர்த்தது.",
    name: "Aparna Palanivel",
    programTag: "Nutrition Masterclass",
    programTagTa: "ஊட்டச்சத்து மாஸ்டர்கிளாஸ்",
    rating: 4.5,
    metric: "Nutrition Clarity",
    metricTa: "ஊட்டச்சத்து தெளிவு",
  },
  {
    id: "t-11",
    categoryTag: "Nutritional Clarity",
    categoryTagTa: "ஊட்டச்சத்து தெளிவு",
    headline: "One Session. A Lifetime of Better Choices.",
    headlineTa: "ஒரு அமர்வு. வாழ்நாள் சிறந்த தேர்வுகள்.",
    quote:
      "Today's deep dive into protein nutrition was genuinely eye-opening. So many doubts I had carried for years were resolved in a single, engaging session. Expert knowledge, made accessible.",
    quoteTa:
      "இன்றைய புரத ஊட்டச்சத்து அமர்வு மிகவும் கண்களை திறக்கும்படியாக இருந்தது. ஆண்டுகளாக கொண்டிருந்த பல சந்தேகங்கள் ஒரே அமர்வில் தீர்க்கப்பட்டன.",
    name: "Veni",
    programTag: "Nutrition Masterclass",
    programTagTa: "ஊட்டச்சத்து மாஸ்டர்கிளாஸ்",
    rating: 5,
    metric: "Doubts Cleared",
    metricTa: "சந்தேகங்கள் நீங்கின",
  },
  {
    id: "t-12",
    categoryTag: "Holistic Wellness",
    categoryTagTa: "ஒருங்கிணைந்த நல்வாழ்வு",
    headline: "Every Goal I Set — I Am Achieving It.",
    headlineTa: "நான் நிர்ணயித்த ஒவ்வொரு இலக்கும் நிறைவேறுகிறது.",
    quote:
      "Balanced nutrition, daily walks, morning sunlight, meditation, restful sleep, pranayama, exercise — achieving all of it, one milestone at a time. With HealthEazy, every goal is within reach.",
    quoteTa:
      "சரியான உணவு, நடைப்பயிற்சி, காலை வெயில், தியானம், தூக்கம், பிராணாயாமம் — அனைத்தையும் அடைகிறேன்.",
    name: "Verified Member",
    programTag: "Complete Wellness Journey",
    programTagTa: "முழு நல்வாழ்வு பயணம்",
    rating: 5,
    metric: "8 Goals Unlocked",
    metricTa: "8 இலக்குகள்",
  },
  {
    id: "t-13",
    categoryTag: "Group Accountability",
    categoryTagTa: "குழு பொறுப்பு",
    headline: "Your Good Habits Are Someone Else's Inspiration.",
    headlineTa: "உங்கள் நல்ல பழக்கங்கள் வேறொருவரின் உத்வேகம்.",
    quote:
      "Dr. Praveen Raj's session showed us that sharing even one daily good habit can ignite a chain reaction of positive change across the entire community. We all rise together.",
    quoteTa:
      "டாக்டர் பிரவீன் ராஜின் அமர்வு ஒரு நல்ல பழக்கத்தை பகிர்வது முழு சமூகத்திலும் நேர்மறை மாற்றத்தை தூண்டலாம் என்று காட்டியது.",
    name: "Tharun Heymage",
    programTag: "Group Accountability Program",
    programTagTa: "குழு பொறுப்பு திட்டம்",
    rating: 4,
    metric: "Community Growth",
    metricTa: "சமூக வளர்ச்சி",
  },
];

/* ── Split 13 cards into 2 rows and repeat so no screen ever sees an empty loop gap ── */
const ROW_1_BASE = TESTIMONIALS.slice(0, 7);   // 7 cards
const ROW_2_BASE = TESTIMONIALS.slice(7, 13);  // 6 cards

// Duplicated so each marquee set spans >3500px — 100% gapless on all desktop & ultrawide screens
const ROW_1 = [...ROW_1_BASE, ...ROW_1_BASE];
const ROW_2 = [...ROW_2_BASE, ...ROW_2_BASE];

/* ── Star Rating Component (Supports 4, 4.5 and 5) ── */
function StarRating({ rating }: { rating: number }) {
  return (
    <div className={styles.starRow} aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((pos) => {
        if (rating >= pos) {
          return (
            <Star key={pos} size={14} className={styles.starIcon} fill="#f59e0b" color="#f59e0b" />
          );
        }
        if (rating >= pos - 0.5) {
          return (
            <span key={pos} className={styles.halfStarWrap}>
              <Star size={14} className={styles.starIconEmpty} fill="#e2e8f0" color="#e2e8f0" />
              <span className={styles.halfStarFill}>
                <Star size={14} className={styles.starIcon} fill="#f59e0b" color="#f59e0b" />
              </span>
            </span>
          );
        }
        return (
          <Star key={pos} size={14} className={styles.starIconEmpty} fill="#e2e8f0" color="#e2e8f0" />
        );
      })}
    </div>
  );
}

/* ── Single Card (Focus: Title, Subtitle/Story, Stars & Author) ── */
function LoveCard({ item, isTa }: { item: Testimonial; isTa: boolean }) {
  const headline = isTa ? item.headlineTa : item.headline;
  const quote    = isTa ? item.quoteTa    : item.quote;
  const name     = item.name;

  return (
    <div className={styles.card}>
      {/* 4, 4.5, and 5 Star Rating */}
      <StarRating rating={item.rating} />

      {/* Main Title */}
      <h3 className={styles.headline}>{headline}</h3>

      {/* Subtitle / Quote Story */}
      <p className={styles.quoteText}>&ldquo;{quote}&rdquo;</p>

      {/* Author */}
      <div className={styles.cardFooter}>
        <div className={styles.avatar} aria-hidden="true">
          {name.charAt(0)}
        </div>
        <span className={styles.authorName}>{name}</span>
        <span className={styles.verifiedBadge}>
          <ShieldCheck size={11} className={styles.verifiedIcon} />
          <span>{isTa ? "சரிபார்க்கப்பட்டது" : "Verified"}</span>
        </span>
      </div>
    </div>
  );
}

/* ── Marquee Row (infinite loop with zero blank gap) ── */
function MarqueeRow({
  items,
  reverse = false,
  speed = 70,
  isTa,
}: {
  items: Testimonial[];
  reverse?: boolean;
  speed?: number;
  isTa: boolean;
}) {
  return (
    <div className={styles.marqueeOuter}>
      <div
        className={`${styles.marqueeTrack} ${reverse ? styles.marqueeReverse : ""}`}
        style={{ "--marquee-speed": `${speed}s` } as React.CSSProperties}
      >
        {/* duplicate twice for seamless loop */}
        <div className={styles.marqueeSet}>
          {items.map((item, idx) => (
            <LoveCard key={`set1-${item.id}-${idx}`} item={item} isTa={isTa} />
          ))}
        </div>
        <div className={styles.marqueeSet} aria-hidden="true">
          {items.map((item, idx) => (
            <LoveCard key={`set2-${item.id}-${idx}`} item={item} isTa={isTa} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Main Section ── */
export default function WallOfLove({ onRegisterClick }: WallOfLoveProps) {
  const { language, isConsultation } = useLanguage();
  const isTa = language === "ta";
  const ctaLabel = isConsultation
    ? getConsultationCtaText(language)
    : isTa
      ? "இப்போதே வகுப்பில் இணையுங்கள்"
      : "Join the Live Masterclass";

  return (
    <section className={styles.section} id="wall-of-love">
      {/* Subtle top glow */}
      <div className={styles.ambientGlow} />

      {/* ── Header (100% Synced Across Sections) ── */}
      <div className={styles.container}>
        <div className={styles.headerWrapper}>
          <div className={styles.badgePill}>
            <Sparkles size={13} className={styles.sparkleIcon} />
            <span>
              {isTa ? "சமூகத்தின் குரல் • உண்மை அனுபவங்கள்" : "Voices of HealthEazy • Wall of Love"}
            </span>
          </div>

          <h2 className={styles.mainTitle}>
            {isTa ? "உண்மையான மனிதர்கள். " : "Real People. "}
            <span className={styles.titleHighlight}>
              {isTa ? "அடையாளம் காணும் மாற்றங்கள்." : "Real Health Transformations."}
              <span className={styles.titleUnderline} aria-hidden="true" />
            </span>
          </h2>

          <p className={styles.subtitleText}>
            {isTa
              ? "சர்க்கரை அளவு குறைப்பு முதல் தினசரி புத்துணர்ச்சி வரை — எங்கள் உறுப்பினர்கள் பகிர்ந்த நேரடி அனுபவங்கள்."
              : "From reversing high HbA1c to unlocking all-day energy — unfiltered words and real wins shared directly by our members."}
          </p>
        </div>
      </div>

      {/* ── 2 Marquee Rows (Seamless, Spacious, Crisp) ── */}
      <div className={styles.rowsWrapper}>
        <MarqueeRow items={ROW_1} speed={75} isTa={isTa} />
        <MarqueeRow items={ROW_2} speed={70} reverse isTa={isTa} />
      </div>

      {/* ── Bottom CTA ── */}
      {onRegisterClick && (
        <div className={styles.container}>
          <div className={styles.bottomCta}>
            <div className={styles.ctaTextBlock}>
              <span className={styles.ctaCount}>
                {isTa ? "10,000+ உறுப்பினர்கள்" : "10,000+ Members"}
              </span>
              <span className={styles.ctaSub}>
                {isTa
                  ? "ஏற்கனவே தங்கள் ஆரோக்கிய பயணத்தை ஹெல்த் ஈஸி மூலம் தொடங்கியுள்ளனர்"
                  : "have already started their health transformation with HealthEazy"}
              </span>
            </div>
            <button
              type="button"
              className={styles.ctaButton}
              onClick={() => {
                trackCTAClick("testimonial cta", ctaLabel, language);
                if (onRegisterClick) {
                  onRegisterClick("testimonial cta");
                } else if (typeof window !== "undefined") {
                  window.dispatchEvent(new CustomEvent("open-register-modal", { detail: { source: "testimonial cta" } }));
                }
              }}
            >
              {ctaLabel}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
