"use client";

import React from "react";
import type { MasterclassCopy } from "../../lib/masterclassContent";
import styles from "./masterclass.module.css";
import sectionStyles from "./HealthEazySections.module.css";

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
          {copy.subheading && (
            <p className={styles.sectionSubtitle}>{copy.subheading}</p>
          )}
        </div>

        <div className={styles.beforeGrid}>
          {copy.items.map((item) => (
            <article
              key={item.id}
              className={`${sectionStyles.beforeCardClean} ${
                item.id === "medicine-advice" ? styles.beforeCardFull : ""
              }`}
            >
              <h3 className={sectionStyles.whyCardTitle}>{item.label}</h3>
              <p className={sectionStyles.whyCardText}>{item.value}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
