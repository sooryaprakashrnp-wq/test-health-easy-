"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Globe,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import styles from "./NriProgram.module.css";
import RegistrationModal from "../../frontend/src/components/registrationmodal";
import { useLanguage } from "../../frontend/src/context/LanguageContext";
import { CTASource, trackCTAClick } from "../../frontend/src/utils/analytics";
import { NRI_CONFIG } from "../../backend/src/config/nri.config";

const NRI_TARGET_ISO = NRI_CONFIG.eventStartIST || NRI_CONFIG.eventDateISO;

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(targetDateInput: string): TimeLeft {
  const target = new Date(targetDateInput).getTime();
  const diff = target - Date.now();

  if (isNaN(target) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function NriProgramClient() {
  const { language, setLanguage } = useLanguage();
  const isTamil = language === "ta";

  const [isRegModalOpen, setIsRegModalOpen] = useState(false);
  const [activeCtaSource, setActiveCtaSource] = useState<CTASource>("hero cta");
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calculateTimeLeft(NRI_TARGET_ISO)
  );

  useEffect(() => {
    const updateTimer = () => {
      setTimeLeft(calculateTimeLeft(NRI_TARGET_ISO));
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  const ctaLabel = isTamil ? NRI_CONFIG.ctaLabelTa : NRI_CONFIG.ctaLabel;

  const handleRegister = (source: CTASource = "hero cta") => {
    setActiveCtaSource(source);
    trackCTAClick(source, ctaLabel, language);
    setIsRegModalOpen(true);
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("open-register-modal", {
          detail: { source },
        })
      );
    }
  };

  const badgeText = isTamil ? NRI_CONFIG.badgeTa : NRI_CONFIG.badge;
  const headlinePrefix = isTamil
    ? NRI_CONFIG.headlinePrefixTa
    : NRI_CONFIG.headlinePrefix;
  const headlineHighlight = isTamil
    ? NRI_CONFIG.headlineHighlightTa
    : NRI_CONFIG.headlineHighlight;
  const subtitle = isTamil ? NRI_CONFIG.subtitleTa : NRI_CONFIG.subtitle;
  const highlights = isTamil ? NRI_CONFIG.highlightsTa : NRI_CONFIG.highlights;
  const reassuranceText = isTamil
    ? NRI_CONFIG.reassuranceTextTa
    : NRI_CONFIG.reassuranceText;

  const eventDate = isTamil ? NRI_CONFIG.eventDateTa : NRI_CONFIG.eventDate;
  const eventTimeIST = isTamil ? NRI_CONFIG.eventTimeISTTa : NRI_CONFIG.eventTimeIST;
  const eventTimePST = isTamil ? NRI_CONFIG.eventTimePSTTa : NRI_CONFIG.eventTimePST;

  return (
    <div className={styles.pageShell}>
      {/* Subtle Ambient Background Glows */}
      <div className={styles.ambientOrbLeft} aria-hidden="true" />
      <div className={styles.ambientOrbRight} aria-hidden="true" />

      {/* Minimal Top Bar */}
      <header className={styles.topHeader}>
        <div className={styles.headerInner}>
          <Link href="/" className={styles.logoLink} aria-label="HealthEazy Home">
            <Image
              src="/logo/Healtheazy word logo.webp"
              alt="HealthEazy"
              width={185}
              height={66}
              className={styles.brandWordLogo}
              priority
            />
          </Link>

          <button
            type="button"
            className={styles.langToggleBtn}
            onClick={() => setLanguage(isTamil ? "en" : "ta")}
            aria-label={isTamil ? "Switch to English" : "Switch to Tamil"}
          >
            <Globe size={14} className={styles.langIcon} />
            <span>{isTamil ? "தமிழ்" : "EN"}</span>
          </button>
        </div>
      </header>

      {/* Main Dedicated NRI Program Showcase */}
      <main className={styles.mainContent}>
        <section className={styles.heroSection} aria-labelledby="nri-program-heading">
          <div className={styles.heroGrid}>
            {/* Left Column: Headline, Highlights & Register CTA */}
            <motion.div
              className={styles.leftColumn}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className={styles.badgePill}>
                <span className={styles.liveDot} aria-hidden="true" />
                <Sparkles size={13} className={styles.badgeIcon} />
                <span>{badgeText}</span>
              </div>

              <h1 id="nri-program-heading" className={styles.headline}>
                {headlinePrefix}{" "}
                <span className={styles.headlineHighlight}>
                  {headlineHighlight}
                  <span className={styles.headlineUnderline} aria-hidden="true" />
                </span>
              </h1>

              <p className={styles.subtitle}>{subtitle}</p>

              <ul className={styles.highlightsList}>
                {highlights.map((item) => (
                  <li key={item} className={styles.highlightItem}>
                    <span className={styles.checkWrap} aria-hidden="true">
                      <CheckCircle2 size={16} className={styles.checkIcon} />
                    </span>
                    <span className={styles.highlightText}>{item}</span>
                  </li>
                ))}
              </ul>

              <div className={styles.ctaGroup}>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className={styles.registerBtn}
                  onClick={() => handleRegister("hero cta")}
                >
                  <span>{ctaLabel}</span>
                  <span className={styles.btnArrowWrap} aria-hidden="true">
                    <ArrowRight size={17} />
                  </span>
                </motion.button>

                <div className={styles.sessionScheduleCard}>
                  <div className={styles.scheduleUpper}>
                    <div className={styles.sessionCardTop}>
                      <span className={styles.iconChip} aria-hidden="true">
                        <Calendar size={15} />
                      </span>
                      <span className={styles.dateItem}>{eventDate}</span>
                    </div>

                    <div className={styles.sessionCardTimeRow}>
                      <span className={styles.iconChip} aria-hidden="true">
                        <Clock size={15} />
                      </span>
                      <div className={styles.timeHighlightGroup}>
                        <span className={styles.timeBadge}>
                          <span className={styles.timeValue}>{eventTimeIST}</span>
                          <span className={styles.tzTag}>IST</span>
                        </span>
                        <span className={styles.timeBadge}>
                          <span className={styles.timeValue}>{eventTimePST}</span>
                          <span className={styles.tzTag}>PST</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className={styles.countdownHub}>
                    <div className={styles.countdownHeader}>
                      <span className={styles.countdownPulseDot} aria-hidden="true" />
                      <span className={styles.countdownLabel}>
                        {isTamil ? "நேரலை தொடங்க இன்னும்" : "Starts in"}
                      </span>
                    </div>
                    <div className={styles.timerDigitsRow}>
                      <div className={styles.digitUnitPill}>
                        <span className={styles.digitVal} suppressHydrationWarning>
                          {String(timeLeft.days).padStart(2, "0")}
                        </span>
                        <span className={styles.digitLabel}>
                          {isTamil ? "நாள்" : "Days"}
                        </span>
                      </div>
                      <span className={styles.digitDivider}>:</span>
                      <div className={styles.digitUnitPill}>
                        <span className={styles.digitVal} suppressHydrationWarning>
                          {String(timeLeft.hours).padStart(2, "0")}
                        </span>
                        <span className={styles.digitLabel}>
                          {isTamil ? "மணி" : "Hrs"}
                        </span>
                      </div>
                      <span className={styles.digitDivider}>:</span>
                      <div className={styles.digitUnitPill}>
                        <span className={styles.digitVal} suppressHydrationWarning>
                          {String(timeLeft.minutes).padStart(2, "0")}
                        </span>
                        <span className={styles.digitLabel}>
                          {isTamil ? "நிமி" : "Min"}
                        </span>
                      </div>
                      <span className={styles.digitDivider}>:</span>
                      <div className={styles.digitUnitPill}>
                        <span
                          className={`${styles.digitVal} ${styles.digitValSeconds}`}
                          suppressHydrationWarning
                        >
                          {String(timeLeft.seconds).padStart(2, "0")}
                        </span>
                        <span className={styles.digitLabel}>
                          {isTamil ? "விநா" : "Sec"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className={styles.reassuranceLine}>
                  <ShieldCheck size={14} className={styles.shieldIcon} />
                  <span>{reassuranceText}</span>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Dr. Praveen Raj Portrait Stage */}
            <motion.div
              className={styles.rightColumn}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className={styles.portraitStage}>
                <div className={styles.portraitAura} aria-hidden="true" />

                <div className={styles.floatingRatingPill}>
                  <Star size={12} className={styles.starIcon} />
                  <span>4.9/5</span>
                  <span className={styles.pillDivider}>•</span>
                  <span className={styles.pillHighlight}>
                    {isTamil ? "10,000+ நோயாளிகள்" : "10,000+ Lives"}
                  </span>
                </div>

                <Image
                  src="/dr praveen_2.webp"
                  alt="Dr. Praveen Raj - Diabetologist and Founder - HealthEazy"
                  width={420}
                  height={520}
                  priority
                  sizes="(max-width: 768px) 270px, 400px"
                  className={styles.doctorImage}
                />

                <div className={styles.doctorCard}>
                  <div className={styles.doctorNameRow}>
                    <h2 className={styles.doctorName}>
                      {isTamil ? "டாக்டர் பிரவீன் ராஜ்" : "Dr. Praveen Raj"}
                    </h2>
                    <span className={styles.verifiedTag}>
                      {isTamil ? "நிறுவனர்" : "Founder"}
                    </span>
                  </div>
                  <p className={styles.doctorCredentials}>
                    MBBS • MD (Internal Medicine) • CPCDM • MBA • FAGE
                  </p>
                  <p className={styles.doctorRole}>
                    {isTamil
                      ? "நீரிழிவு & வளர்சிதை மாற்ற சிறப்பு மருத்துவர் — HealthEazy"
                      : "Diabetologist & Metabolic Remission Specialist — HealthEazy"}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Shared HealthEazy Registration Modal */}
      <RegistrationModal
        isOpen={isRegModalOpen}
        onClose={() => setIsRegModalOpen(false)}
        ctaSource={activeCtaSource}
        mobileVariant="modal"
        useNriConfig
      />
    </div>
  );
}
