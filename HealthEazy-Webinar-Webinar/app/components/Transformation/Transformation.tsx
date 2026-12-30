"use client";

import React from "react";
import { motion } from "framer-motion";
import { X, Check, Sparkle, ArrowRight, MoveHorizontal } from "lucide-react";
import styles from "./Transformation.module.css";
import { useLanguage, getConsultationCtaText } from "../../context/LanguageContext";
import { trackCTAClick, CTASource } from "../../lib/client/analytics";

interface TransformationProps {
  onRegisterClick?: (source?: CTASource) => void;
}

export default function Transformation({ onRegisterClick }: TransformationProps) {
  const { t, language, isConsultation } = useLanguage();
  const tr = t.transformation;
  const ctaText = isConsultation ? getConsultationCtaText(language) : tr.ctaText;

  const handleScrollToMasterclass = () => {
    trackCTAClick("transformation cta", ctaText || "Join Masterclass", language);
    if (onRegisterClick) {
      onRegisterClick("transformation cta");
    } else {
      const masterclassEl = document.getElementById("masterclass");
      if (masterclassEl) {
        const totalOffset = 50;
        const offsetPosition = masterclassEl.getBoundingClientRect().top + window.pageYOffset - totalOffset;
        window.scrollTo({ top: Math.max(0, offsetPosition), behavior: "smooth" });
      }
      if (typeof window !== "undefined") {
        window.dispatchEvent(
          new CustomEvent("open-register-modal", {
            detail: { source: "transformation cta" },
          })
        );
      }
    }
  };

  return (
    <section className={styles.transformationSection} id="transformation">
      {/* Background Soft Lighting Gradients */}
      <div className={styles.ambientGlowLeft} />
      <div className={styles.ambientGlowRight} />

      <div className={styles.container}>
        {/* ══════════════════ 1. EXPANSIVE MINIMAL HEADER ══════════════════ */}
        <motion.div
          className={styles.headerWrapper}
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className={styles.badgePill}>
            <Sparkle size={14} className={styles.sparkleIcon} />
            <span>{tr.badge}</span>
          </div>

          <h2 className={styles.mainTitle}>
            {tr.title}{" "}
            <span className={styles.titleHighlight}>
              {tr.titleHighlight}
              <span className={styles.titleUnderline} />
            </span>
          </h2>

          <p className={styles.subtitleText}>{tr.subtitle}</p>
        </motion.div>

        {/* ══════════════════ 2. MOBILE HORIZONTAL SWIPE HINT ══════════════════ */}
        {/* <div className={styles.scrollHintBar}>
          <MoveHorizontal size={15} className={styles.scrollHintIcon} />
          <span>
            {language === "ta"
              ? "முழு ஒப்பீட்டையும் பார்க்க அட்டவணையை கிடைமட்டமாக உருட்டவும் ↔"
              : "Swipe horizontally to compare full table (Scroll ↔)"}
          </span>
        </div> */}

        {/* ══════════════════ 3. HORIZONTALLY SCROLLABLE TABLE ══════════════════ */}
        <div className={styles.tableScrollContainer}>
          <div className={styles.tableCard}>
            <div className={styles.tableGrid}>
              {/* Header Row */}
              <div className={`${styles.thCell} ${styles.thArea}`}>
                <span>{tr.tableHeaders.area}</span>
              </div>
              <div className={`${styles.thCell} ${styles.thBefore}`}>
                <span className={styles.headerDotBefore} />
                <span>{tr.tableHeaders.before}</span>
              </div>
              <div className={`${styles.thCell} ${styles.thAfter}`}>
                <span className={styles.headerDotAfter} />
                <span>{tr.tableHeaders.after}</span>
              </div>

              {/* Data Rows */}
              {tr.rows.map((row, index) => {
                const isEven = index % 2 === 1;
                const rowBgClass = isEven ? styles.rowEven : styles.rowOdd;
                return (
                  <React.Fragment key={row.id}>
                    <div className={`${styles.tdCell} ${styles.tdArea} ${rowBgClass}`}>
                      <span className={styles.areaNum}>0{row.id}</span>
                      <span className={styles.areaText}>{row.area}</span>
                    </div>
                    <div className={`${styles.tdCell} ${styles.tdBefore} ${rowBgClass}`}>
                      <span className={styles.crossBadge}>
                        <X size={14} strokeWidth={2.6} />
                      </span>
                      <span className={styles.beforeText}>{row.before}</span>
                    </div>
                    <div className={`${styles.tdCell} ${styles.tdAfter} ${rowBgClass}`}>
                      <span className={styles.checkBadge}>
                        <Check size={14} strokeWidth={2.8} />
                      </span>
                      <span className={styles.afterText}>{row.after}</span>
                    </div>
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>

        {/* ══════════════════ 4. MINIMAL ACTION LINK ══════════════════ */}
        {tr.ctaText && (
          <motion.div
            className={styles.actionWrapper}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <button
              type="button"
              className={styles.ctaButton}
              onClick={handleScrollToMasterclass}
            >
              <span>{ctaText}</span>
              <ArrowRight size={18} className={styles.btnArrow} />
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
