"use client";

import React from "react";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import type { MasterclassCopy } from "../../config/masterclassContent";
import styles from "../styles/Masterclass.module.css";

interface FinalCtaSectionProps {
  copy: MasterclassCopy["finalCta"];
  onRegisterClick: () => void;
}

export default function FinalCtaSection({
  copy,
  onRegisterClick,
}: FinalCtaSectionProps) {
  return (
    <section className={`hero-band--teal ${styles.finalCtaBand}`} id="register">
      <div className={`${styles.container} ${styles.finalCtaInner}`}>
        <span className={styles.heroBadge}>{copy.eyebrow}</span>
        <h2 className={styles.finalHeading}>{copy.heading}</h2>
        <p className={styles.finalSub}>{copy.subheading}</p>

        <div className={styles.finalMetaRow}>
          <span className={styles.finalMetaPill}>
            <Calendar size={16} aria-hidden="true" />
            <span>
              {copy.dateLabel}: {copy.dateValue}
            </span>
          </span>
          <span className={styles.finalMetaPill}>
            <Clock size={16} aria-hidden="true" />
            <span>
              {copy.timeLabel}: {copy.timeValue}
            </span>
          </span>
        </div>

        <button
          type="button"
          onClick={onRegisterClick}
          className={styles.primaryCta}
        >
          <span>{copy.ctaButton}</span>
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
