"use client";

import React from "react";
import type { MasterclassCopy, MasterclassLang } from "../../config/masterclassContent";
import ExpertMarqueeCard from "../expertmarqueecard/ExpertMarqueeCard";
import styles from "./ExpertTeamSection.module.css";

interface ExpertTeamSectionProps {
  copy: MasterclassCopy["experts"];
  lang?: MasterclassLang;
}

export default function ExpertTeamSection({
  copy,
  lang = "en",
}: ExpertTeamSectionProps) {
  const isTa = lang === "ta";
  const loopItems = [...copy.items, ...copy.items];

  return (
    <section
      className={styles.section}
      id="experts"
      aria-label={
        isTa
          ? "சர்க்கரை நோய் மீட்பு நிபுணர்கள்"
          : "Meet Your Diabetes Remission Experts"
      }
    >
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.badge}>
            {isTa
              ? "முழுமையான மருத்துவ சூழல்"
              : "A COMPLETE MEDICAL ECOSYSTEM"}
          </span>

          <h2 className={styles.heading}>
            {isTa ? (
              <>
                உங்கள் சர்க்கரை நோய்{" "}
                <span className={styles.highlightGreen}>பராமரிப்புக் குழுவைச்</span>{" "}
                சந்தியுங்கள்
              </>
            ) : (
              <>
                Meet the Team Behind Your{" "}
                <span className={styles.highlightGreen}>Diabetes Care</span>
              </>
            )}
          </h2>

          <p className={styles.subtitle}>{copy.subheading}</p>
        </div>
      </div>

      <div className={styles.marqueeViewport}>
        <div className={styles.marqueeTrack}>
          {loopItems.map((expert, idx) => (
            <ExpertMarqueeCard
              key={`${expert.id}-${idx}`}
              expert={expert}
              isDuplicate={idx >= copy.items.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
