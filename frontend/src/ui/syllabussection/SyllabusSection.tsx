"use client";

import React from "react";
import type { MasterclassCopy } from "../../config/masterclassContent";
import styles from "../styles/Masterclass.module.css";

interface SyllabusSectionProps {
  copy: MasterclassCopy["syllabus"];
}

export default function SyllabusSection({ copy }: SyllabusSectionProps) {
  return (
    <section className={styles.sectionAlt} id="syllabus">
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.eyebrow}>{copy.eyebrow}</span>
          <h2 className={styles.sectionTitle}>{copy.heading}</h2>
        </div>

        <div className={styles.syllabusList}>
          {copy.steps.map((item) => (
            <article key={item.step} className={styles.syllabusItem}>
              <span className={styles.stepBadge}>{item.step}</span>
              <div>
                <h3 className={styles.stepTitle}>{item.title}</h3>
                <p className={styles.stepDesc}>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
