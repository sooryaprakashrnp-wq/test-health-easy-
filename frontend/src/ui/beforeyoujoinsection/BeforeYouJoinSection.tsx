"use client";

import React from "react";
import type { MasterclassCopy } from "../../config/masterclassContent";
import TextCard from "../textcard/TextCard";
import styles from "../styles/Masterclass.module.css";

interface BeforeYouJoinSectionProps {
  copy: MasterclassCopy["beforeJoin"];
}

export default function BeforeYouJoinSection({ copy }: BeforeYouJoinSectionProps) {
  return (
    <section className={styles.sectionAlt} id="before-you-join">
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.eyebrow}>{copy.eyebrow}</span>
          <h2 className={styles.sectionTitle}>{copy.heading}</h2>
          {copy.subheading ? (
            <p className={styles.sectionSubtitle}>{copy.subheading}</p>
          ) : null}
        </div>

        <div className={styles.beforeGrid}>
          {copy.items.map((item) => (
            <TextCard
              key={item.id}
              title={item.label}
              text={item.value}
              variant="before"
              className={
                item.id === "medicine-advice" ? styles.beforeCardFull : ""
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
