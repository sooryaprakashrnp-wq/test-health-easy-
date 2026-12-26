// @ts-nocheck
"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Stethoscope,
  Microscope,
  Layers,
  Activity,
  Brain,
  Compass,
  Leaf,
  Dumbbell,
  Wind,
  CheckCircle2,
} from "lucide-react";
import styles from "./HealthEazyMethod.module.css";
import { useLanguage } from "../../context/LanguageContext";

/* ────────────────────────── 9 SPECIALIZATIONS CLINICAL DATA ────────────────────────── */
export const specialistsData = [
  {
    id: "praveen",
    num: "01",
    name: "Dr. Praveen Raj",
    roleEn: "Diabetologist and Founder - HealthEazy",
    roleTa: "நீரிழிவு சிறப்பு மருத்துவர் & நிறுவனர் – HealthEazy",
    pillar: "science",
    pillarEn: "Science Approach",
    pillarTa: "அறிவியல் அணுகுமுறை",
    specializationEn: "Clinical Diabetology & Root-Cause Protocol",
    specializationTa: "மருத்துவ நீரிழிவு & வேர்க்காரண சிகிச்சை",
    impactEn: "Safely taper diabetes medications while reactivating natural cellular insulin sensitivity.",
    impactTa: "மருந்துகளின் தேவையை படிப்படியாகக் குறைத்து, செல்கள் இயற்கையாக இன்சுலினை ஏற்கச் செய்தல்.",
    image: "/experts/praveen.webp",
    icon: Stethoscope,
    tagsEn: ["Root-Cause Reversal", "Medication Weaning", "Beta-Cell Rest"],
    tagsTa: ["வேர்க்காரண நீக்கம்", "மருந்துகள் குறைப்பு", "செல்லுலார் ரீசெட்"],
  },
  {
    id: "sarvajith",
    num: "02",
    name: "Dr. Sarvajith",
    roleEn: "Dermatologist",
    roleTa: "தோல் நோய் சிறப்பு மருத்துவர்",
    pillar: "science",
    pillarEn: "Science Approach",
    pillarTa: "அறிவியல் அணுகுமுறை",
    specializationEn: "Metabolic Dermatology & Cutaneous Biomarkers",
    specializationTa: "மெட்டபாலிக் சருமவியல் & ரத்த ஓட்டம்",
    impactEn: "Detect cutaneous biomarkers (dark neck patches, skin tags) to reverse vascular insulin resistance.",
    impactTa: "கழுத்து கருமை (Acanthosis), மருக்கள் மூலம் இன்சுலின் தேக்கத்தைக் கண்டறிந்து ரத்த நாளங்களை சீராக்குதல்.",
    image: "/experts/sarvajith.webp",
    icon: Layers,
    tagsEn: ["Acanthosis Nigricans", "Insulin Biomarkers", "Microvascular Flow"],
    tagsTa: ["தோல் கருமை நீக்கம்", "இன்சுலின் அடையாளங்கள்", "இரத்த ஓட்ட சீரமைப்பு"],
  },
  {
    id: "perarasu",
    num: "03",
    name: "Dr. Perarasu",
    roleEn: "Gastroenterologist",
    roleTa: "இரைப்பை & குடல் சிறப்பு மருத்துவர்",
    pillar: "science",
    pillarEn: "Science Approach",
    pillarTa: "அறிவியல் அணுகுமுறை",
    specializationEn: "Gastroenterology & Gut-Incretin Axis",
    specializationTa: "குடல் & கல்லீரல் மெட்டபாலிசம்",
    impactEn: "Restore gut microbiome balance and incretin (GLP-1) pathways to reverse fatty liver.",
    impactTa: "குடல் நுண்ணுயிர் சமநிலை மற்றும் GLP-1 ஹார்மோனை சீராக்கி, கல்லீரல் கொழுப்பை நீக்குதல்.",
    image: "/experts/perarasu.webp",
    icon: Activity,
    tagsEn: ["Gut-Incretin Axis", "Fatty Liver Reversal", "Microbiome Health"],
    tagsTa: ["குடல்-இன்க்ரெட்டின் அச்சு", "ஃபேட்டி லிவர் நீக்கம்", "நுண்ணுயிர் சமநிலை"],
  },
  {
    id: "sneha",
    num: "04",
    name: "Ms. Sneha",
    roleEn: "Psychiatric Social Worker",
    roleTa: "மனநல சமூகப் பணியாளர் & ஆலோசகர்",
    pillar: "science",
    pillarEn: "Science Approach",
    pillarTa: "அறிவியல் அணுகுமுறை",
    specializationEn: "Neuro-Endocrine & Circadian Sleep",
    specializationTa: "சர்க்காடியன் தூக்கம் & நரம்பு நாளமில்லா மருத்துவம்",
    impactEn: "Regulate evening cortisol rhythms to deepen restorative sleep and stop dawn glucose spikes.",
    impactTa: "இரவு நேர கார்டிசால் ஹார்மோனை சமன் செய்து, விடியற்காலை சர்க்கரை உயர்வைத் தடுத்தல்.",
    image: "/experts/sneha.webp",
    icon: Brain,
    tagsEn: ["Circadian Rhythm", "Cortisol Regulation", "Dawn Spike Control"],
    tagsTa: ["சர்க்காடியன் தூக்கம்", "கார்டிசால் சமநிலை", "விடியல் சர்க்கரை தடுப்பு"],
  },
  {
    id: "karthikeyan",
    num: "05",
    name: "Dr. Karthikeyan",
    roleEn: "Co-Founder, Care Director",
    roleTa: "இணை நிறுவனர் & பராமரிப்பு இயக்குநர்",
    pillar: "mindset",
    pillarEn: "Care & Mindset",
    pillarTa: "பராமரிப்பு & பழக்கம்",
    specializationEn: "Behavioral Architecture & Habit Engineering",
    specializationTa: "நடத்தை உளவியல் & பழக்கவழக்க கட்டமைப்பு",
    impactEn: "Build effortless daily adherence through cognitive habit stacking without willpower burnout.",
    impactTa: "மன உறுதி குறையாமல் அன்றாட வாழ்க்கையோடு இயல்பாகப் பொருந்தும் நிரந்தர பழக்கங்களை உருவாக்குதல்.",
    image: "/experts/karthikeyan.webp",
    icon: Compass,
    tagsEn: ["Habit Architecture", "Frictionless Care", "Relapse Prevention"],
    tagsTa: ["பழக்கவழக்க கட்டமைப்பு", "எளிய நடைமுறை", "நிரந்தர நலம்"],
  },
  {
    id: "sivapakkiyam",
    num: "06",
    name: "Mrs. Sivapakkiyam",
    roleEn: "Senior Head Nutritionist",
    roleTa: "தலைமை மருத்துவ ஊட்டச்சத்து நிபுணர்",
    pillar: "mindset",
    pillarEn: "Care & Mindset",
    pillarTa: "பராமரிப்பு & பழக்கம்",
    specializationEn: "Clinical Nutrition & Glycemic Sequencing",
    specializationTa: "மருத்துவ ஊட்டச்சத்து & உணவு வரிசைமுறை",
    impactEn: "Reconfigure traditional South Indian staple meals with anti-spike sequencing without starvation.",
    impactTa: "பட்டினி கிடக்காமல், பாரம்பரிய தென்னிந்திய உணவையே சர்க்கரை ஏறாத அறிவியல் வரிசையில் அமைத்தல்.",
    image: "/experts/sivapakkiyam.webp",
    icon: Leaf,
    tagsEn: ["Food Sequencing", "South Indian Diet", "HbA1c Normalization"],
    tagsTa: ["உணவு வரிசைமுறை", "தென்னிந்திய உணவு திட்டம்", "HbA1c குறைப்பு"],
  },
  {
    id: "ramya",
    num: "07",
    name: "Mrs. Ramya G",
    roleEn: "Health Coach & Nutritionist",
    roleTa: "நல்வாழ்வு பயிற்சியாளர் & ஊட்டச்சத்து நிபுணர்",
    pillar: "mindset",
    pillarEn: "Care & Mindset",
    pillarTa: "பராமரிப்பு & பழக்கம்",
    specializationEn: "Real-Time CGM Biosensor Telemetry",
    specializationTa: "சி.ஜி.எம் தொடர் பயோசென்சார் வழிகாட்டல்",
    impactEn: "Continuous glucose sensor telemetry with instant roadblock troubleshooting every single day.",
    impactTa: "தொடர் குளுக்கோஸ் சென்சார் (CGM) மூலம் சர்க்கரை அளவை தினமும் ஆய்வு செய்து உடனடி தீர்வு தருதல்.",
    image: "/experts/ramya.webp",
    icon: Microscope,
    tagsEn: ["CGM Telemetry", "Daily Protocol", "Spike Troubleshooting"],
    tagsTa: ["CGM கண்காணிப்பு", "தினசரி பொறுப்புணர்வு", "உடனடி வழிகாட்டல்"],
  },
  {
    id: "rajkiran",
    num: "08",
    name: "Mr. Rajkiran S",
    roleEn: "ACE Certified Fitness Coach",
    roleTa: "ACE சான்றளிக்கப்பட்ட உடற்பயிற்சி பயிற்சியாளர்",
    pillar: "mindset",
    pillarEn: "Care & Mindset",
    pillarTa: "பராமரிப்பு & பழக்கம்",
    specializationEn: "Kinesiology & GLUT4 Movement Science",
    specializationTa: "தசை இயக்கம் & GLUT4 சர்க்கரை உறிஞ்சுதல்",
    impactEn: "Trigger muscle GLUT4 receptors to absorb circulating blood sugar without requiring insulin.",
    impactTa: "இன்சுலின் துணையின்றி தசைகள் நேரடியாக சர்க்கரையை உறிஞ்சும் GLUT4 ரிசெப்டார்களைத் தூண்டுதல்.",
    image: "/experts/rajkiran.webp",
    icon: Dumbbell,
    tagsEn: ["GLUT4 Activation", "Zone-2 Movement", "Metabolic Muscle"],
    tagsTa: ["GLUT4 இயக்கம்", "Zone-2 உடற்பயிற்சி", "மெட்டபாலிக் வலிமை"],
  },
  {
    id: "muthulakshmi",
    num: "09",
    name: "Ms. Muthu Lakshmi",
    roleEn: "Health Coach & Nutritionist",
    roleTa: "நல்வாழ்வு பயிற்சியாளர் & ஊட்டச்சத்து நிபுணர்",
    pillar: "mindset",
    pillarEn: "Care & Mindset",
    pillarTa: "பராமரிப்பு & பழக்கம்",
    specializationEn: "Therapeutic Dietetics & Clinical Yoga",
    specializationTa: "சமச்சீர் ஊட்டச்சத்து & மருத்துவ யோகா",
    impactEn: "Combine anti-inflammatory nutrition with restorative clinical yoga to activate cellular metabolic rest.",
    impactTa: "சமச்சீர் ஊட்டச்சத்து மற்றும் மருத்துவ யோகா மூலம் செல்களை சுறுசுறுப்பாக்கி சர்க்கரை அளவை சமன் செய்தல்.",
    image: "/experts/muthulakshmi.webp",
    icon: Leaf,
    tagsEn: ["Therapeutic Diet", "Clinical Yoga", "Metabolic Balance"],
    tagsTa: ["சமச்சீர் ஊட்டச்சத்து", "மருத்துவ யோகா", "மெட்டபாலிக் சமநிலை"],
  },
  {
    id: "sudharshan",
    num: "10",
    name: "Dr. Sudharshan",
    roleEn: "Consultant Psychiatrist",
    roleTa: "மனநல சிறப்பு மருத்துவர்",
    pillar: "science",
    pillarEn: "Science Approach",
    pillarTa: "அறிவியல் அணுகுமுறை",
    specializationEn: "Metabolic Psychiatry & Psychosomatic Balance",
    specializationTa: "மெட்டபாலிக் மனநலம் & நரம்பியல் சமநிலை",
    impactEn: "Modulate central nervous system stress pathways and neuro-endocrine axes to stabilize glycemic variability.",
    impactTa: "மத்திய நரம்பு மண்டலம் மற்றும் மன அழுத்த ஹார்மோன்களை சீரமைத்து ரத்த சர்க்கரை சமநிலையை மீட்டெடுத்தல்.",
    image: "/experts/dr_sudharshan.webp",
    icon: Brain,
    tagsEn: ["Metabolic Psychiatry", "Neuro-Endocrine", "Stress Modulation"],
    tagsTa: ["மனநல மருத்துவம்", "நரம்பியல் சமநிலை", "மன அழுத்த மேலாண்மை"],
  },
];

/* ────────────────── SVG DONUT MATH (EQUAL 40° SPLITS) ────────────────── */
const CX = 210;
const CY = 210;
const INNER_R = 104;
const OUTER_R = 186;
const ACTIVE_EXPAND = 8;
const GAP_DEG = 3.2;

function polarToCartesian(centerX, centerY, radius, angleInDegrees) {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
  return {
    x: +(centerX + radius * Math.cos(angleInRadians)).toFixed(2),
    y: +(centerY + radius * Math.sin(angleInRadians)).toFixed(2),
  };
}

function describeDonutSegment(x, y, innerRadius, outerRadius, startAngle, endAngle) {
  const startOuter = polarToCartesian(x, y, outerRadius, startAngle);
  const endOuter = polarToCartesian(x, y, outerRadius, endAngle);
  const startInner = polarToCartesian(x, y, innerRadius, startAngle);
  const endInner = polarToCartesian(x, y, innerRadius, endAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";

  return [
    `M ${startOuter.x} ${startOuter.y}`,
    `A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 1 ${endOuter.x} ${endOuter.y}`,
    `L ${endInner.x} ${endInner.y}`,
    `A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${startInner.x} ${startInner.y}`,
    "Z",
  ].join(" ");
}

export default function HealthEazyMethod() {
  const { language } = useLanguage();
  const isTa = language === "ta";
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const total = specialistsData.length;
  const current = specialistsData[activeIndex];
  const isCurrentSci = current.pillar === "science";
  const CurrentIcon = current.icon;

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
      }
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [total]);

  // Compute 9 equal 40° segments
  const sliceSpan = 360 / total;
  const segments = specialistsData.map((item, idx) => {
    const startAngle = idx * sliceSpan + GAP_DEG / 2;
    const endAngle = (idx + 1) * sliceSpan - GAP_DEG / 2;
    const midAngle = (idx + 0.5) * sliceSpan;

    return {
      ...item,
      index: idx,
      startAngle,
      endAngle,
      midAngle,
    };
  });

  return (
    <section className={styles.section} id="healtheazy-method">
      <div className={styles.ambientEmerald} />
      <div className={styles.ambientBlue} />

      <div className={styles.container}>
        {/* ── 1. CLEAN SECTION HEADER ── */}
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <div className={styles.badgePill}>
            <Sparkles size={13} className={styles.badgeSparkle} />
            <span>{isTa ? "ஹெல்த்ஈஸி முறை 360°" : "The HealthEazy Method"}</span>
          </div>

          <h2 className={styles.mainTitle}>
            {isTa ? "ஒற்றை மருத்துவர் அல்ல. " : "Not One Doctor. "}
            <span className={styles.highlightText}>
              {isTa ? "ஒரு முழுமையான கட்டமைப்பு." : "A Complete System."}
              <span className={styles.titleUnderline} />
            </span>
          </h2>

          <p className={styles.subtitle}>
            {isTa
              ? "சர்க்கரை நோயை வேரிலேயே குணப்படுத்த 2 தூண்களில் ஒன்றிணைந்து செயல்படும் 9 மருத்துவ சிறப்புப் பிரிவுகள்."
              : "9 specialized medical disciplines working in sync to reverse diabetes at the root."}
          </p>
        </motion.div>

        {/* ── 2. STREAMLINED DASHBOARD (SPECIALIZATION 1st -> EXPERT 2nd) ── */}
        <div className={styles.dashboardLayout}>
          {/* ════ LEFT: SPECIALIZATION SHOWCASE ════ */}
          <div className={styles.leftCol}>
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                className={styles.specializationCard}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                {/* 1st Preference: SPECIALIZATION (Hero) */}
                <div className={styles.specializationHeader}>
                  <div className={styles.metaRow}>
                    <span
                      className={`${styles.pillarBadge} ${
                        isCurrentSci ? styles.pillarBadgeSci : styles.pillarBadgeMind
                      }`}
                    >
                      {isTa ? current.pillarTa : current.pillarEn} • {current.num}
                    </span>
                    <span className={styles.domainKicker}>
                      {isTa ? "மருத்துவ சிறப்புப் பிரிவு" : "Medical Specialization"}
                    </span>
                  </div>

                  <div className={styles.titleRow}>
                    <div
                      className={`${styles.specialtyIconBox} ${
                        isCurrentSci ? styles.iconBoxSci : styles.iconBoxMind
                      }`}
                    >
                      <CurrentIcon size={24} />
                    </div>
                    <h3 className={styles.specializationTitle}>
                      {isTa ? current.specializationTa : current.specializationEn}
                    </h3>
                  </div>
                </div>

                {/* Core Clinical Impact (Crisp 1-Liner) */}
                <p className={styles.impactStatement}>
                  {isTa ? current.impactTa : current.impactEn}
                </p>

                {/* 3 Core Tags */}
                <div className={styles.tagsList}>
                  {(isTa ? current.tagsTa : current.tagsEn).map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className={`${styles.tagItem} ${
                        isCurrentSci ? styles.tagItemSci : styles.tagItemMind
                      }`}
                    >
                      <span className={styles.tagDot} />
                      {tag}
                    </span>
                  ))}
                </div>

                {/* 2nd Preference: RESPECTIVE CLINICAL EXPERT (Clean & Minimal) */}
                <div className={styles.expertRow}>
                  <div className={styles.expertAvatarStage}>
                    <div
                      className={`${styles.avatarAura} ${
                        isCurrentSci ? styles.avatarAuraSci : styles.avatarAuraMind
                      }`}
                    />
                    <Image
                      src={current.image}
                      alt={current.name}
                      width={64}
                      height={76}
                      priority
                      unoptimized
                      className={styles.expertAvatar}
                    />
                  </div>

                  <div className={styles.expertMeta}>
                    <div className={styles.expertKickerLine}>
                      <span className={styles.expertKicker}>
                        {isTa ? "வழிநடத்தும் மருத்துவர்" : "Specialist in charge"}
                      </span>
                      <CheckCircle2 size={13} className={styles.verifiedIcon} />
                    </div>
                    <h4 className={styles.expertName}>{current.name}</h4>
                    <span
                      className={`${styles.expertRole} ${
                        isCurrentSci ? styles.expertRoleSci : styles.expertRoleMind
                      }`}
                    >
                      {isTa ? current.roleTa : current.roleEn}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* ════ RIGHT: 360° INTERACTIVE WHEEL ════ */}
          <div className={styles.centerCol}>
            <div className={styles.svgWrapper}>
              <svg
                viewBox="0 0 420 420"
                className={styles.donutSvg}
                role="img"
                aria-label="HealthEazy Method Interactive 360 Wheel"
              >
                <defs>
                  <filter id="emerald-glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="4" stdDeviation="7" floodColor="#059669" floodOpacity="0.4" />
                  </filter>
                  <filter id="blue-glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="4" stdDeviation="7" floodColor="#0284C7" floodOpacity="0.4" />
                  </filter>
                </defs>

                {/* Donut Slices */}
                {segments.map((seg) => {
                  const isActive = activeIndex === seg.index;
                  const isHov = hoveredIndex === seg.index;
                  const isSci = seg.pillar === "science";

                  const currentOuter = isActive ? OUTER_R + ACTIVE_EXPAND : OUTER_R;
                  const currentInner = isActive ? INNER_R - 2 : INNER_R;

                  const pathD = describeDonutSegment(
                    CX,
                    CY,
                    currentInner,
                    currentOuter,
                    seg.startAngle,
                    seg.endAngle
                  );

                  const labelPos = polarToCartesian(
                    CX,
                    CY,
                    (currentInner + currentOuter) / 2,
                    seg.midAngle
                  );

                  let sliceFill = "";
                  let textFill = "";

                  if (isSci) {
                    sliceFill = isActive ? "#059669" : isHov ? "#34D399" : "#ECFDF5";
                    textFill = isActive ? "#FFFFFF" : "#047857";
                  } else {
                    sliceFill = isActive ? "#0284C7" : isHov ? "#38BDF8" : "#F0F9FF";
                    textFill = isActive ? "#FFFFFF" : "#0369A1";
                  }

                  return (
                    <g
                      key={seg.id}
                      className={styles.sliceGroup}
                      onClick={() => setActiveIndex(seg.index)}
                      onMouseEnter={() => setHoveredIndex(seg.index)}
                      onMouseLeave={() => setHoveredIndex(null)}
                      style={{ cursor: "pointer" }}
                      role="button"
                      tabIndex={0}
                      aria-label={`${seg.num}: ${isTa ? seg.specializationTa : seg.specializationEn}`}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveIndex(seg.index);
                        }
                      }}
                    >
                      <path
                        d={pathD}
                        fill={sliceFill}
                        stroke="#FFFFFF"
                        strokeWidth="3.2"
                        filter={
                          isActive
                            ? isSci
                              ? "url(#emerald-glow)"
                              : "url(#blue-glow)"
                            : "none"
                        }
                        className={styles.slicePath}
                        style={{ transition: "fill 0.2s ease, filter 0.2s ease" }}
                      />
                      <text
                        x={labelPos.x}
                        y={labelPos.y + 5}
                        textAnchor="middle"
                        fontSize={isActive ? "16" : "13.5"}
                        fontWeight={isActive ? "850" : "750"}
                        fill={textFill}
                        className={styles.sliceLabel}
                        pointerEvents="none"
                      >
                        {seg.num}
                      </text>
                    </g>
                  );
                })}

                {/* Hub Center Circle */}
                <circle
                  cx={CX}
                  cy={CY}
                  r={INNER_R - 4}
                  fill="#FFFFFF"
                  stroke={isCurrentSci ? "#A7F3D0" : "#BAE6FD"}
                  strokeWidth="2.5"
                  filter="drop-shadow(0 6px 16px rgba(15, 23, 42, 0.06))"
                />

                {/* Concentric Dashed Ring */}
                <circle
                  cx={CX}
                  cy={CY}
                  r={INNER_R - 16}
                  fill="none"
                  stroke={isCurrentSci ? "#D1FAE5" : "#E0F2FE"}
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />

                {/* Hub Info */}
                <g className={styles.hubContent}>
                  <text
                    x={CX}
                    y={CY - 24}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="800"
                    fill={isCurrentSci ? "#059669" : "#0284C7"}
                    letterSpacing="2.5"
                  >
                    HEALTHEAZY
                  </text>
                  <text
                    x={CX}
                    y={CY - 6}
                    textAnchor="middle"
                    fontSize="16"
                    fontWeight="900"
                    fill="#0F172A"
                    letterSpacing="0.6"
                  >
                    METHOD
                  </text>
                  <text
                    x={CX}
                    y={CY + 20}
                    textAnchor="middle"
                    fontSize="22"
                    fontWeight="900"
                    fill={isCurrentSci ? "#059669" : "#0284C7"}
                  >
                    {current.num}
                  </text>
                  <text
                    x={CX}
                    y={CY + 37}
                    textAnchor="middle"
                    fontSize="9"
                    fontWeight="750"
                    fill="#64748B"
                    letterSpacing="0.8"
                  >
                    {isTa ? "9 சிறப்பு பிரிவுகள்" : "OF 9 DISCIPLINES"}
                  </text>
                </g>
              </svg>
            </div>

            {/* Quick Switcher Buttons */}
            <div className={styles.pillarSwitchRow}>
              <button
                type="button"
                onClick={() => setActiveIndex(0)}
                className={`${styles.switchBtn} ${isCurrentSci ? styles.switchBtnActiveSci : ""}`}
              >
                <span className={`${styles.switchDot} ${styles.switchDotSci}`} />
                <span>{isTa ? "அறிவியல் அணுகுமுறை (01–04)" : "Science Protocol (01–04)"}</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveIndex(4)}
                className={`${styles.switchBtn} ${!isCurrentSci ? styles.switchBtnActiveMind : ""}`}
              >
                <span className={`${styles.switchDot} ${styles.switchDotMind}`} />
                <span>{isTa ? "பராமரிப்பு & பழக்கம் (05–09)" : "Care & Mindset (05–09)"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
