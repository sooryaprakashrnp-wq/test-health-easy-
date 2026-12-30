"use client";

import React from "react";
import styles from "../styles/MasterclassHero.module.css";

export default function HeroLeaves() {
  return (
    <>
      <svg
        className={styles.leafTopLeft}
        viewBox="0 0 120 160"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M-10 10C45 12 85 52 72 112C22 102 -8 62 -10 10Z"
          fill="#1d4ed8"
          fillOpacity="0.32"
        />
        <path
          d="M12 -8C58 2 88 32 95 76C52 72 18 42 12 -8Z"
          fill="#1e40af"
          fillOpacity="0.28"
        />
        <path
          d="M-8 64C34 72 58 102 52 146C14 138 -10 106 -8 64Z"
          fill="#2563eb"
          fillOpacity="0.28"
        />
      </svg>
      <svg
        className={styles.leafTopRight}
        viewBox="0 0 100 120"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M100 10C58 18 32 52 44 96C82 86 106 52 100 10Z"
          fill="#1d4ed8"
          fillOpacity="0.24"
        />
      </svg>
      <svg
        className={styles.leafBottomRight}
        viewBox="0 0 120 150"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M128 24C72 34 38 78 52 136C100 122 130 78 128 24Z"
          fill="#1e40af"
          fillOpacity="0.26"
        />
        <path
          d="M120 74C78 80 54 108 62 146C96 140 120 112 120 74Z"
          fill="#2563eb"
          fillOpacity="0.28"
        />
      </svg>
    </>
  );
}
