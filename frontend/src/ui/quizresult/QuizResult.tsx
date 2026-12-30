"use client";

import React from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import styles from "../styles/MasterclassSections.module.css";

interface QuizResultProps {
  isTa: boolean;
  score: number;
  totalQuestions: number;
  onRegisterClick: () => void;
  onRestart: () => void;
}

export default function QuizResult({
  isTa,
  score,
  totalQuestions,
  onRegisterClick,
  onRestart,
}: QuizResultProps) {
  return (
    <div className={styles.quizIntro}>
      <span className={styles.quizScoreBadge}>
        {isTa
          ? `மதிப்பெண்: ${score} / ${totalQuestions}`
          : `Your Score: ${score} / ${totalQuestions}`}
      </span>
      <h3 className={styles.quizResultTitle}>
        {score >= 4
          ? isTa
            ? "சிறப்பான விழிப்புணர்வு! மேலும் ஆழமாகக் கற்றுக்கொள்ளுங்கள்."
            : "Great awareness! Take it even further live."
          : isTa
            ? "நல்ல தொடக்கம்! நேரலை மாஸ்டர்கிளாஸில் தெளிவாகக் கற்றுக்கொள்ளுங்கள்."
            : "Great start! Join the live masterclass for full clarity."}
      </h3>
      <p className={styles.subheading}>
        {isTa
          ? "இலவச நேரலை மாஸ்டர்கிளாஸில் தென்னிந்திய உணவு, பழக்கவழக்கம் மற்றும் கண்காணிப்பு பற்றி விரிவாக அறிந்து கொள்ளுங்கள்."
          : "Join Dr. Praveen Raj live for practical South Indian meal guidance, habits, and interactive Q&A."}
      </p>
      <div className={styles.quizActions}>
        <button
          type="button"
          onClick={onRegisterClick}
          className={styles.quizPrimaryBtn}
        >
          <span>{isTa ? "இலவசமாகப் பதிவு செய்க" : "Register for FREE"}</span>
          <ArrowRight size={17} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={onRestart}
          className={styles.quizSecondaryBtn}
        >
          <RotateCcw size={16} aria-hidden="true" />
          <span>{isTa ? "மீண்டும் முயற்சிக்க" : "Retake Quiz"}</span>
        </button>
      </div>
    </div>
  );
}
