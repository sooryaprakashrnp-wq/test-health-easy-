"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Star,
  Award,
} from "lucide-react";
import styles from "./WebinarHost.module.css";
import { useLanguage, getConsultationCtaText } from "../../context/LanguageContext";
import { trackCTAClick, CTASource } from "../../lib/client/analytics";

interface WebinarHostProps {
  onRegisterClick?: (source?: CTASource) => void;
}

export default function WebinarHost({ onRegisterClick }: WebinarHostProps) {
  const { t, language, isConsultation } = useLanguage();
  const host = t.webinarHost;
  const isTamil = language === "ta";
  const ctaLabel = isConsultation
    ? getConsultationCtaText(language)
    : isTamil
      ? (host.ctaText || "டாக்டர் பிரவீனுடன் நேரலையில் இணையுங்கள்")
      : (host.ctaText || "Join Dr. Praveen Raj's Live Masterclass");

  const handleCtaClick = (e: React.MouseEvent) => {
    e.preventDefault();
    trackCTAClick("doctor cta", ctaLabel, language);
    if (onRegisterClick) {
      onRegisterClick("doctor cta");
    } else {
      const masterclassEl = document.getElementById("masterclass");
      if (masterclassEl) {
        const totalOffset = 50;
        const offsetPosition = masterclassEl.getBoundingClientRect().top + window.pageYOffset - totalOffset;
        window.scrollTo({ top: Math.max(0, offsetPosition), behavior: "smooth" });
      }
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("open-register-modal", { detail: { source: "doctor cta" } }));
      }
    }
  };

  // High-Impact, Clean 4 Metrics (Open & Fluid)
  const metricsData = [
    {
      value: "10,000+",
      label: isTamil ? "நலம்பெற்றவர்கள்" : "Diabetic Lives Impacted",
      sublabel: isTamil ? "இந்தியா & உலகம்" : "India & Global",
    },
    {
      value: "6+ Yrs",
      label: isTamil ? "மருத்துவ சேவை" : "Clinical Practice",
      sublabel: isTamil ? "நீரிழிவு சிறப்பு" : "Metabolic Remission",
    },
    {
      value: "< 5.9%",
      label: isTamil ? "இலக்கு HbA1c" : "Target HbA1c",
      sublabel: isTamil ? "இயற்கை மீட்பு" : "Remission Benchmark",
    },
    {
      value: "100%",
      label: isTamil ? "அறிவியல் வழிமுறை" : "Science-Backed",
      sublabel: isTamil ? "பட்டினி இல்லை" : "Zero Starvation",
    },
  ];

  // Official Credentials
  const credentialsList = [
    "MBBS",
    "MD (Internal Medicine)",
    "CPCDM",
    "MBA",
    "FAGE",
  ];

  // 3 Clinical & Practice Highlights
  const highlightsList = host.highlights || (isTamil
    ? [
        "தீவிர மருத்துவப் பணியில் உள்ள கன்சல்டன்ட் மருத்துவர் & நீரிழிவு நிபுணர்",
        "நீரிழிவு & வாழ்க்கை முறை மருத்துவத்தில் சிறப்பு பயிற்சி (Boston University & DipIBLM)",
        "அறிவியல் பூர்வமான, நடைமுறை சர்க்கரை நோய் மீட்பு முறை",
      ]
    : [
        "Practising Consultant Physician & Diabetologist",
        "Specialised Training in Diabetes & Lifestyle Medicine",
        "Evidence-Based, Practical Diabetes Remission Approach",
      ]);

  return (
    <section className={styles.hostSection} id="about">
      {/* Anchor helper for #host */}
      <span id="host" className={styles.anchorOffset} />

      {/* Fluid ambient backdrops */}
      <div className={styles.ambientGlowLeft} />
      <div className={styles.ambientGlowRight} />

      <div className={styles.container}>
        {/* ── 1. EXPANSIVE MINIMAL HEADER ── */}
        <motion.div
          className={styles.headerWrapper}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className={styles.badgePill}>
            <Sparkles size={14} className={styles.sparkleIcon} />
            <span>{host.badge || (isTamil ? "தலைமை சிறப்பு மருத்துவர் & வழிகாட்டி" : "CHIEF MEDICAL DIRECTOR & LEAD SPEAKER")}</span>
          </div>

          <h2 className={styles.mainTitle}>
            {host.title}{" "}
            <span className={styles.titleHighlight}>
              {host.titleHighlight || (isTamil ? "நேரடி சந்திப்பு" : "Dr. Praveen Raj")}
              <span className={styles.titleUnderline} />
            </span>
            {host.titleSuffix ? ` ${host.titleSuffix}` : ""}
          </h2>

          <p className={styles.subtitleText}>{host.subtitle}</p>
        </motion.div>

        {/* ═════════ 2. FLUID, OPEN 2-COLUMN SHOWCASE (NO BOXES) ═════════ */}
        <div className={styles.fluidContentGrid}>
          
          {/* ── LEFT: ORGANIC DOCTOR PORTRAIT ── */}
          <div className={styles.portraitColumn}>
            <div className={styles.portraitStage}>
              {/* Organic Soft Radial Halo */}
              <div className={styles.portraitAura} />

              {/* Floating Social Proof Pill */}
              <div className={styles.ratingBadge}>
                <div className={styles.starsRow}>
                  <Star size={11} className={styles.starIcon} />
                  <span>4.9/5</span>
                </div>
                <span className={styles.dotSeparator}>•</span>
                <span className={styles.patientText}>{isTamil ? "10,000+ நலம்பெற்றவர்கள்" : "10,000+ Patients"}</span>
              </div>

              {/* Experience Pill */}
              <div className={styles.expBadge}>
                <Award size={12} className={styles.expIcon} />
                <span>{isTamil ? "6+ ஆண்டுகள் அனுபவம்" : "6+ Yrs Clinical Practice"}</span>
              </div>

              {/* Doctor Cutout */}
              <Image
                src="/dr praveen_2.webp"
                alt="Dr. Praveen Raj - Diabetologist and Founder - HealthEazy"
                width={420}
                height={520}
                loading="lazy"
                sizes="(max-width: 768px) 320px, 420px"
                className={styles.doctorCutout}
              />
            </div>
          </div>

          {/* ── RIGHT: OPEN CLINICAL PROFILE & VALUE ── */}
          <div className={styles.infoColumn}>
            {/* Doctor Identity */}
            <div className={styles.identityGroup}>
              <div className={styles.nameHeader}>
                <h3 className={styles.doctorName}>
                  {isTamil ? (host.name || "டாக்டர் பிரவீன் ராஜ்") : "Dr. Praveen Raj"}
                </h3>
              </div>

              {/* Degrees / Credentials Row */}
              <div className={styles.credentialsRow}>
                {credentialsList.map((cred, idx) => (
                  <span key={idx} className={styles.credPill}>
                    {cred}
                  </span>
                ))}
              </div>

              {/* Role Title */}
              <p className={styles.doctorRole}>
                {isTamil
                  ? (host.roleTitle || "நீரிழிவு சிறப்பு மருத்துவர் & நிறுவனர் – HealthEazy")
                  : (host.roleTitle || "Diabetologist and Founder - HealthEazy")}
              </p>
            </div>

            {/* Crisp Clinical Bio */}
            <p className={styles.bioText}>
              {isTamil
                ? (host.bioParagraphs?.[0] || "டாக்டர் பிரவீன் ராஜ் HealthEazy-ல் பல்துறை மருத்துவக் குழுவை வழிநடத்தி, அறிவியல் பூர்வமான சிகிச்சை மற்றும் நீடித்த வாழ்க்கை முறை மாற்றங்கள் மூலம் Type 2 சர்க்கரை நோயாளிகளுக்கு சர்க்கரை அளவைக் கட்டுப்படுத்தவும், உடல் எடையைக் குறைக்கவும், சர்க்கரை நோயிலிருந்து முழுமையான மீட்பு (Remission) பெறவும் வழிகாட்டுகிறார்.")
                : (host.bioParagraphs?.[0] || "Dr. Praveen Raj leads a multidisciplinary team at HealthEazy, helping people with Type 2 Diabetes achieve better blood sugar control, weight loss and diabetes remission through evidence-based medical care and sustainable lifestyle changes.")}
            </p>

            {/* ── OPEN 4-METRICS STAT BAR (NO BOXES) ── */}
            <div className={styles.openStatsBar}>
              {metricsData.map((st, i) => (
                <div key={i} className={styles.statNode}>
                  <div className={styles.statValue}>{st.value}</div>
                  <div className={styles.statLabel}>{st.label}</div>
                  <div className={styles.statSub}>{st.sublabel}</div>
                </div>
              ))}
            </div>

            {/* 3 Core Highlights (Tick-marks) */}
            <div className={styles.highlightsSection}>
              <div className={styles.highlightsList}>
                {highlightsList.map((item, idx) => (
                  <div key={idx} className={styles.highlightRow}>
                    <div className={styles.checkIconWrap}>
                      <CheckCircle2 size={18} className={styles.checkIcon} />
                    </div>
                    <span className={styles.highlightText}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* ── SLEEK FLOATING CTA BUTTON ── */}
            <div className={styles.ctaContainer}>
              <motion.button
                type="button"
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
                onClick={handleCtaClick}
                className={styles.fluidCtaBtn}
              >
                <span>{ctaLabel}</span>
                <div className={styles.ctaArrowWrap}>
                  <ArrowRight size={17} />
                </div>
              </motion.button>
              <div className={styles.reassuranceRow}>
                <span>{isTamil ? "✓ 100% நேரலை வகுப்பு" : "✓ 100% Live Doctor-Led"}</span>
                <span>•</span>
                <span>{isTamil ? "நேரடி கேள்வி-பதில்" : "Direct Doctor Q&A"}</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
