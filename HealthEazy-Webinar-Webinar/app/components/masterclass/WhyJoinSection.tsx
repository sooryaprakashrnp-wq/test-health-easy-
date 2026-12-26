"use client";

import React from "react";
import type { MasterclassLang } from "../../lib/masterclassContent";
import styles from "./HealthEazySections.module.css";

interface WhyJoinSectionProps {
  lang: MasterclassLang;
}

export default function WhyJoinSection({ lang }: WhyJoinSectionProps) {
  const isTa = lang === "ta";

  const cards = isTa
    ? [
        {
          title: "இரத்த சர்க்கரையைப் புரிந்து கொள்ளுங்கள்",
          text: "உணவு, தூக்கம், மன அழுத்தம் மற்றும் தினசரி நேரங்கள் வெறும் வயிற்று மற்றும் உணவுக்குப் பிந்தைய சர்க்கரை அளவுகளை எவ்வாறு பாதிக்கின்றன என்பதைத் தெளிவாக அறியுங்கள்.",
        },
        {
          title: "தெளிவான உணவுத் தேர்வுகள்",
          text: "நீங்கள் தினமும் விரும்பி சாப்பிடும் தென்னிந்திய உணவுகளைக் கைவிடாமல், அளவு மற்றும் சேர்க்கை முறைகளை எளிமையாக மாற்றியமைக்கக் கற்றுக்கொள்ளுங்கள்.",
        },
        {
          title: "ஆரோக்கியமான தினசரி பழக்கங்கள்",
          text: "வேலை மற்றும் குடும்ப வாழ்க்கைக்குப் பொருந்தும் நடைமுறை நடைப்பயிற்சி, தூக்கம் மற்றும் நீர்ச்சத்து பழக்கங்களை உருவாக்குங்கள்.",
        },
        {
          title: "மருத்துவ நிபுணர்களிடம் கற்றுக்கொள்ளுங்கள்",
          text: "சர்க்கரை நோய் மருத்துவர், ஊட்டச்சத்து நிபுணர் மற்றும் உடற்பயிற்சிப் பயிற்சியாளரின் அறிவியல் பூர்வமான வழிகாட்டுதலைப் பெறுங்கள்.",
        },
      ]
    : [
        {
          title: "Understand Blood Sugar",
          text: "Learn clearly how meals, sleep, stress, and daily timing influence your fasting and post-meal glucose readings.",
        },
        {
          title: "Make Informed Food Choices",
          text: "Discover how to balance the everyday South Indian foods you already love using practical portions and smart combinations.",
        },
        {
          title: "Build Healthier Daily Habits",
          text: "Create realistic post-meal movement, hydration, and sleep routines that fit smoothly into work and family life.",
        },
        {
          title: "Learn From Medical Professionals",
          text: "Get evidence-based education directly from a diabetologist, certified diabetes educator, and multidisciplinary care team.",
        },
      ];

  return (
    <section className={styles.sectionLight} id="why-join">
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.eyebrow}>
            {isTa ? "ஏன் HealthEazy?" : "Why Join HealthEazy?"}
          </span>
          <h2 className={styles.heading}>
            {isTa
              ? "சர்க்கரை நோயை நிர்வகிப்பது, அதைப் புரிந்து கொள்வதில் தொடங்குகிறது."
              : "Managing Diabetes Starts With Understanding It."}
          </h2>
        </div>

        <div className={styles.whyGrid}>
          {cards.map((card) => (
            <article key={card.title} className={styles.whyCard}>
              <h3 className={styles.whyCardTitle}>{card.title}</h3>
              <p className={styles.whyCardText}>{card.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
