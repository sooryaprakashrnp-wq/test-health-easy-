"use client";

import React from "react";
import type { MasterclassLang } from "../../lib/masterclassContent";
import styles from "./HealthEazySections.module.css";

interface WhatMakesDifferentSectionProps {
  lang: MasterclassLang;
}

export default function WhatMakesDifferentSection({
  lang,
}: WhatMakesDifferentSectionProps) {
  const isTa = lang === "ta";

  const items = isTa
    ? [
        {
          title: "தமிழில் தெளிவான மருத்துவர் வழி கல்வி",
          desc: "சிக்கலான மருத்துவச் சொற்களை எளிய தமிழில் புரிந்து கொள்ளலாம்.",
        },
        {
          title: "தென்னிந்திய உணவுகளுக்கேற்ற வழிகாட்டுதல்",
          desc: "இட்லி, தோசை, சாதம் போன்ற அன்றாட உணவுகளை அடிப்படையாகக் கொண்ட நடைமுறை ஆலோசனைகள்.",
        },
        {
          title: "பல்துறை நிபுணர்களின் ஒருங்கிணைந்த பார்வை",
          desc: "மருத்துவர், ஊட்டச்சத்து நிபுணர், மனநல மருத்துவர் மற்றும் உடற்பயிற்சிப் பயிற்சியாளரின் வழிகாட்டுதல்.",
        },
        {
          title: "மருந்துகளுடன் இணைந்த பாதுகாப்பான அணுகுமுறை",
          desc: "உங்கள் மருத்துவர் பரிந்துரைத்த மருந்துகளை மாற்றாமல் ஆரோக்கியப் பழக்கங்களை மேம்படுத்துங்கள்.",
        },
        {
          title: "நேரலை கேள்வி பதில் அமர்வு",
          desc: "உங்கள் சந்தேகங்களை நேரலையில் கேட்டுத் தெளிவுபடுத்திக் கொள்ளும் வாய்ப்பு.",
        },
        {
          title: "30–50+ வயதினருக்கும் குடும்பங்களுக்கும் ஏற்றது",
          desc: "வேலைக்குச் செல்வோர் மற்றும் சர்க்கரை நோயாளிகளின் குடும்பத்தினருக்கு நடைமுறைப் பயன்பாடு.",
        },
      ]
    : [
        {
          title: "Doctor-Led Education in Tamil",
          desc: "Complex diabetes concepts explained clearly in everyday Tamil with simple medical terms.",
        },
        {
          title: "Built Around South Indian Food",
          desc: "Practical strategies centered on idli, dosa, rice, sambar, and familiar home-cooked meals.",
        },
        {
          title: "Multidisciplinary Care Team",
          desc: "Combined insights across diabetology, nutrition, gut health, stress, sleep, and safe exercise.",
        },
        {
          title: "Safe Alongside Your Doctor",
          desc: "Education designed to support — never replace — your physician's advice or prescribed medication.",
        },
        {
          title: "Live Interactive Q&A Session",
          desc: "Ask your practical everyday questions live and get structured, evidence-based clarity.",
        },
        {
          title: "Designed for Working Adults & Families",
          desc: "Simple, sustainable routines tailored for busy schedules and Indian family lifestyles.",
        },
      ];

  return (
    <section className={styles.sectionMint} id="different">
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.eyebrow}>
            {isTa ? "எங்கள் தனித்துவம்" : "What Makes HealthEazy Different?"}
          </span>
          <h2 className={styles.heading}>
            {isTa
              ? "தினசரி இந்திய வாழ்க்கைக்குப் பொருந்தும் நடைமுறை சர்க்கரை நோய் கல்வி."
              : "Practical Diabetes Education Designed for Everyday Indian Life."}
          </h2>
        </div>

        <div className={styles.diffGrid}>
          {items.map((item) => (
            <div key={item.title} className={styles.diffItem}>
              <h3 className={styles.diffTitle}>{item.title}</h3>
              <p className={styles.diffDesc}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
