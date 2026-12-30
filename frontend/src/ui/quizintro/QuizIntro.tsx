"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import styles from "../styles/MasterclassSections.module.css";

interface QuizIntroProps {
  isTa: boolean;
  onStart: () => void;
}

export default function QuizIntro({ isTa, onStart }: QuizIntroProps) {
  return (
    <div className={styles.quizIntro}>
      <h3 className={styles.quizResultTitle}>
        {isTa
          ? "60 விநாடிகளில் உங்கள் அறிவைச் சோதிக்கவும்"
          : "Test Your Everyday Diabetes Awareness in 60 Seconds"}
      </h3>
      <p className={styles.subheading}>
        {isTa
          ? "இது கல்வி விழிப்புணர்வுக்கானது மட்டுமே; மருத்துவப் பரிசோதனைக்கு மாற்றானது அல்ல."
          : "For educational awareness only — not a medical diagnosis."}
      </p>
      <div className={styles.quizActions}>
        <button
          type="button"
          onClick={onStart}
          className={styles.quizPrimaryBtn}
        >
          <span>{isTa ? "உங்கள் அறிவைச் சோதிக்கவும்" : "Test Your Knowledge"}</span>
          <ArrowRight size={17} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
