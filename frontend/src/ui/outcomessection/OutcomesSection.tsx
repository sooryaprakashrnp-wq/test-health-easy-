"use client";

import React from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { MasterclassCopy } from "../../config/masterclassContent";
import styles from "../styles/Masterclass.module.css";

interface OutcomesSectionProps {
  copy: MasterclassCopy["outcomes"];
  onRegisterClick: () => void;
}

export default function OutcomesSection({
  copy,
  onRegisterClick,
}: OutcomesSectionProps) {
  return (
    <section className={styles.section} id="outcomes">
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.eyebrow}>{copy.eyebrow}</span>
          <h2 className={styles.sectionTitle}>{copy.heading}</h2>
        </div>

        <ul className={styles.outcomesList}>
          {copy.items.map((item) => (
            <li key={item.id} className={styles.outcomeListItem}>
              <span className={styles.outcomeListIcon} aria-hidden="true">
                <CheckCircle2 size={22} />
              </span>
              <div className={styles.outcomeListText}>
                <h3 className={styles.outcomeTitle}>{item.title}</h3>
                <p className={styles.outcomeDesc}>{item.description}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className={styles.sectionCtaWrap}>
          <button
            type="button"
            onClick={onRegisterClick}
            className={styles.primaryCta}
          >
            <span>{copy.ctaButton}</span>
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
