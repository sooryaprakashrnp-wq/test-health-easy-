"use client";

import React from "react";
import { ArrowRight, BadgeCheck, Calendar, Mic, Radio } from "lucide-react";
import styles from "../styles/MasterclassHero.module.css";

interface HeroContentProps {
  isTa: boolean;
  onRegisterClick: () => void;
}

export default function HeroContent({
  isTa,
  onRegisterClick,
}: HeroContentProps) {
  return (
    <div className={styles.heroLeft}>
      <div className={styles.liveBadge}>
        <span className={styles.liveBadgeDotWrap} aria-hidden="true">
          <span className={styles.liveBadgePing} />
          <span className={styles.liveBadgeDot} />
        </span>
        <span>
          {isTa
            ? "இலவச நேரலை சர்க்கரை நோய் மாஸ்டர்கிளாஸ்"
            : "Free Live Diabetes Management Webinar in Tamil"}
        </span>
        <Radio size={15} className={styles.liveBadgeRadio} aria-hidden="true" />
      </div>

      <h1 className={styles.heroTitle}>
        {isTa ? (
          <>
            உங்கள் இரத்த சர்க்கரையைக்{" "}
            <span className={styles.heroTitleHighlight}>கட்டுப்படுத்துங்கள்,</span>{" "}
            <span className={styles.heroUnderlineWord}>
              ஒவ்வொரு அடியாக.
              <svg
                className={styles.heroUnderlineSvg}
                viewBox="0 0 220 16"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M4 11C58 4 146 3 216 10"
                  stroke="#1d4ed8"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </>
        ) : (
          <>
            Your Diabetes Health Feels Easier{" "}
            <span className={styles.heroTitleHighlight}>
              When Someone is Walking it with{" "}
            </span>
            <span className={styles.heroUnderlineWord}>
              You.
              <svg
                className={styles.heroUnderlineSvg}
                viewBox="0 0 180 16"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M4 12C48 4 122 3 176 9"
                  stroke="#1e40af"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </>
        )}
      </h1>

      <p className={styles.heroSubtitle}>
        {isTa
          ? "அன்றாட தென்னிந்திய உணவு மற்றும் வாழ்க்கை முறையை மையமாகக் கொண்ட, மருத்துவர் வழிநடத்தும் தமிழ் சர்க்கரை நோய் கல்வி."
          : "Join Dr. Praveen Raj for a free, two-hour live masterclass. Learn what affects your blood sugar, how to balance everyday South Indian meals and which daily habits can support your diabetes care."}
      </p>

      <div className={styles.heroButtons}>
        <button
          type="button"
          onClick={onRegisterClick}
          className={styles.primaryBtn}
        >
          <Calendar size={19} aria-hidden="true" />
          <span>{isTa ? "இலவசமாகப் பதிவு செய்க" : "Reserve My Free Spot"}</span>
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>

      <div className={styles.trustRow}>
        <div className={styles.trustItem}>
          <span className={styles.trustIconWrap} aria-hidden="true">
            <BadgeCheck size={18} />
          </span>
          <span className={styles.trustText}>
            {isTa ? "100% இலவசப் பதிவு" : "100% Free Registration"}
          </span>
        </div>

        <div className={styles.trustItem}>
          <span className={styles.trustIconWrap} aria-hidden="true">
            <Mic size={18} />
          </span>
          <span className={styles.trustText}>
            {isTa ? "நேரலை தமிழ் வகுப்பு" : "Live Tamil Session"}
          </span>
        </div>
      </div>
    </div>
  );
}
