"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import styles from "./RemissionExperts.module.css";
import { useLanguage } from "../../context/LanguageContext";
import { trackCTAClick, CTASource } from "../../lib/client/analytics";

interface RemissionExpertsProps {
  onRegisterClick?: (source?: CTASource) => void;
}

export default function RemissionExperts({ onRegisterClick }: RemissionExpertsProps) {
  const { t, language } = useLanguage();
  const data = t.remissionExperts;

  const handleCtaClick = () => {
    trackCTAClick("doctor cta", "Remission Experts Click", language);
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

  const isTamil = language === "ta";

  return (
    <section className={styles.expertsSection} id="experts">
      {/* Anchor helper for scroll */}
      <span className={styles.anchorOffset} id="team" />

      {/* Fluid ambient light auras */}
      <div className={styles.ambientGlowLeft} />
      <div className={styles.ambientGlowRight} />

      {/* Subtle dotted matrix pattern background */}
      <div className={styles.dotMatrixBg} />

      <div className={styles.container}>
        {/* ── 1. EXPANSIVE MINIMAL HEADER (100% Synced Across Components) ── */}
        <motion.div
          className={styles.headerWrapper}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {/* Top Pill Badge */}
          <div className={styles.badgePill}>
            <Sparkles size={14} className={styles.sparkleIcon} />
            <span>{data.badge || (isTamil ? "ஒரு முழுமையான மருத்துவ கட்டமைப்பு" : "A Complete Medical Ecosystem")}</span>
          </div>

          {/* Main Title with Gradient Highlight & Underline */}
          <h2 className={styles.mainTitle}>
            {data.title || (isTamil ? "சர்க்கரை நோய்" : "Meet Your Diabetes")}{" "}
            <span className={styles.titleHighlight}>
              {data.titleHighlight || (isTamil ? "மீட்பு சிறப்பு மருத்துவ குழு" : "Remission Experts")}
              <span className={styles.titleUnderline} />
            </span>
            {data.titleSuffix ? ` ${data.titleSuffix}` : ""}
          </h2>

          {/* Subtitle */}
          <p className={styles.subtitleText}>
            {data.subtitle ||
              (isTamil
                ? "சர்க்கரை நோய் மீட்பு என்பது மாத்திரைகளை மட்டும் சார்ந்தது அல்ல. செரிமானம், மன அழுத்தம், தோல் அறிகுறிகள் மற்றும் உணவு முறை ஆகிய அனைத்தையும் ஒருங்கிணைத்து குணப்படுத்தும் தலைசிறந்த மருத்துவ நிபுணர் குழு."
                : "True diabetes remission goes far beyond blood sugar pills. Our elite multidisciplinary panel of gastroenterologists, psychiatrists, dermatologists, and clinical nutritionists addresses every physiological and behavioral root cause.")}
          </p>
        </motion.div>
      </div>

      {/* ───────── 2. CONTINUOUS SLIDING CUTOUTS MARQUEE (FULL WIDTH) ───────── */}
      <div className={styles.marqueeWrapper}>
        <div className={styles.marqueeTrack}>
            {/* First sequence */}
            {data.experts.map((expert, idx) => (
              <div
                key={`${expert.id}-1`}
                className={styles.expertSlide}
                onClick={handleCtaClick}
                role="button"
                tabIndex={0}
                aria-label={`${expert.name} - ${expert.role}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleCtaClick();
                  }
                }}
              >
                <div className={styles.imageContainer}>
                  <div className={styles.haloGlow} />
                  <div className={styles.pedestalShadow} />
                  <Image
                    src={expert.image}
                    alt={expert.name}
                    width={260}
                    height={320}
                    loading="lazy"
                    unoptimized
                    className={`${styles.cutoutImage} ${styles[expert.id] || ""}`}
                  />
                </div>

                <div className={styles.expertInfo}>
                  <h3 className={styles.expertName}>{expert.name}</h3>
                  <p className={styles.expertRole}>{expert.role}</p>
                  <p className={styles.expertCredentials}>{expert.credentials}</p>
                </div>
              </div>
            ))}

            {/* Duplicate sequence for infinite seamless loop */}
            {data.experts.map((expert) => (
              <div
                key={`${expert.id}-2`}
                className={styles.expertSlide}
                onClick={handleCtaClick}
                role="button"
                tabIndex={0}
                aria-label={`${expert.name} - ${expert.role}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleCtaClick();
                  }
                }}
              >
                <div className={styles.imageContainer}>
                  <div className={styles.haloGlow} />
                  <div className={styles.pedestalShadow} />
                  <Image
                    src={expert.image}
                    alt={expert.name}
                    width={260}
                    height={320}
                    loading="lazy"
                    unoptimized
                    className={`${styles.cutoutImage} ${styles[expert.id] || ""}`}
                  />
                </div>

                <div className={styles.expertInfo}>
                  <h3 className={styles.expertName}>{expert.name}</h3>
                  <p className={styles.expertRole}>{expert.role}</p>
                  <p className={styles.expertCredentials}>{expert.credentials}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
