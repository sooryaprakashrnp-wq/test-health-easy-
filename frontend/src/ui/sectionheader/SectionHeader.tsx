"use client";

import React from "react";
import styles from "../styles/MasterclassSections.module.css";

interface SectionHeaderProps {
  eyebrow: string;
  heading: string;
  subheading?: string;
}

export default function SectionHeader({
  eyebrow,
  heading,
  subheading,
}: SectionHeaderProps) {
  return (
    <div className={styles.sectionHeader}>
      <span className={styles.eyebrow}>{eyebrow}</span>
      <h2 className={styles.heading}>{heading}</h2>
      {subheading ? <p className={styles.subheading}>{subheading}</p> : null}
    </div>
  );
}
