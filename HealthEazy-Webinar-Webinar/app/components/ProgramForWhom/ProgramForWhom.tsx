"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, CheckCircle2, ArrowRight } from "lucide-react";
import styles from "./ProgramForWhom.module.css";
import { useLanguage } from "../../context/LanguageContext";
import { trackCTAClick, CTASource } from "../../lib/client/analytics";

const profileImages = [
  "/for-whom/medication.webp",
  "/for-whom/bloodsugar.webp",
  "/for-whom/diet.webp",
  "/for-whom/fatigue.webp",
  "/for-whom/complications.webp",
  "/for-whom/newlydiagnosed.webp",
];

export default function ProgramForWhom({
  onRegisterClick,
}: {
  onRegisterClick?: (source?: CTASource) => void;
}) {
  const { t, language } = useLanguage();
  const data = t.programForWhom;

  const [activeIdx, setActiveIdx] = useState<number>(0);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  const totalCards = data.cards.length;
  const currentCard = data.cards[activeIdx] || data.cards[0];
  const currentImg = profileImages[activeIdx] || profileImages[0];

  // Continuous Auto-advance: Runs automatically, and when user selects/clicks,
  // resets the countdown so they can view the selected card, then continues auto-running!
  const startAutoPlay = useCallback(() => {
    if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    autoPlayRef.current = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % totalCards);
    }, 4500);
  }, [totalCards]);

  useEffect(() => {
    startAutoPlay();
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [startAutoPlay]);

  const handleSelectNode = (idx: number) => {
    setActiveIdx(idx);
    startAutoPlay(); // Reset timer on user selection so it stays for 4.5s then resumes auto-running!
  };

  const handleCta = () => {
    trackCTAClick("masterclass cta", data.ctaText || "Register Now", language);
    if (onRegisterClick) {
      onRegisterClick("masterclass cta");
    } else {
      const el = document.getElementById("masterclass");
      if (el) el.scrollIntoView({ behavior: "smooth" });
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("open-register-modal", { detail: { source: "masterclass cta" } }));
      }
    }
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % totalCards);
    startAutoPlay();
  };

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + totalCards) % totalCards);
    startAutoPlay();
  };

  // Responsive screen detection for adaptive orbital geometry
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 640);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Responsive Orbital Math:
  // Desktop: 760x760 canvas, Center (380, 380), Radius 310
  // Mobile: 420x490 canvas, Center (210, 245), Ellipse Rx 176, Ry 196 (Balanced for 62px nodes with zero clipping)
  // Both provide 100% clearance with center card and zero overlap
  const DESKTOP_SIZE = 760;
  const DESKTOP_CENTER = 380;
  const DESKTOP_RADIUS = 310;

  const MOBILE_WIDTH = 420;
  const MOBILE_HEIGHT = 490;
  const MOBILE_CENTER_X = 210;
  const MOBILE_CENTER_Y = 245;
  const MOBILE_RX = 176;
  const MOBILE_RY = 196;

  // Harmonious angles providing expansive side width and vertical clearance
  const mobileAngles = [-90, -35, 35, 90, 145, 215];

  const desktopPositions = data.cards.map((_, idx) => {
    const angleDeg = (idx * 360) / totalCards - 90; // Start at top
    const angleRad = (angleDeg * Math.PI) / 180;
    const x = Math.round(DESKTOP_CENTER + DESKTOP_RADIUS * Math.cos(angleRad));
    const y = Math.round(DESKTOP_CENTER + DESKTOP_RADIUS * Math.sin(angleRad));
    return {
      x,
      y,
      xPercent: ((x / DESKTOP_SIZE) * 100).toFixed(2),
      yPercent: ((y / DESKTOP_SIZE) * 100).toFixed(2),
    };
  });

  const mobilePositions = data.cards.map((_, idx) => {
    const angleDeg = mobileAngles[idx] ?? (idx * 360) / totalCards - 90;
    const angleRad = (angleDeg * Math.PI) / 180;
    const x = Math.round(MOBILE_CENTER_X + MOBILE_RX * Math.cos(angleRad));
    const y = Math.round(MOBILE_CENTER_Y + MOBILE_RY * Math.sin(angleRad));
    return {
      x,
      y,
      xPercent: ((x / MOBILE_WIDTH) * 100).toFixed(2),
      yPercent: ((y / MOBILE_HEIGHT) * 100).toFixed(2),
    };
  });

  const currentPositions = isMobile ? mobilePositions : desktopPositions;
  const currentCenter = isMobile
    ? { x: MOBILE_CENTER_X, y: MOBILE_CENTER_Y }
    : { x: DESKTOP_CENTER, y: DESKTOP_CENTER };
  const currentViewBox = isMobile
    ? `0 0 ${MOBILE_WIDTH} ${MOBILE_HEIGHT}`
    : `0 0 ${DESKTOP_SIZE} ${DESKTOP_SIZE}`;

  const activePos = currentPositions[activeIdx] || currentPositions[0];

  // Mobile Touch Swipe Handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (diff > 45) {
      handleNext();
    } else if (diff < -45) {
      handlePrev();
    }
    setTouchStartX(null);
  };

  return (
    <section className={styles.section} id="program-for-whom">
      {/* Soft Neutral & Mint Ambient Light */}
      <div className={styles.ambientTop} />
      <div className={styles.ambientBottom} />

      <div className={styles.container}>
        {/* ── 1. CLEAN MODERN HEADER ── */}
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className={styles.taglineBadge}>
            <span className={styles.taglineDot} />
            <span>{data.badge}</span>
          </div>

          <h2 className={styles.title}>
            <span className={styles.titleMainText}>{data.title}</span>{" "}
            <span className={styles.titleHighlight}>
              {data.titleHighlight}
              <span className={styles.titleUnderline} />
            </span>
            {data.titleSuffix ? ` ${data.titleSuffix}` : ""}
          </h2>

          <p className={styles.subtitle}>{data.subtitle}</p>
        </motion.div>

        {/* ── 2. SPACIOUS INTERACTIVE ORBITAL SYSTEM ── */}
        <div className={styles.orbitWrapper}>
          {/* RESPONSIVE ORBITAL STAGE (Desktop Circular & Mobile Elliptical) */}
          <div className={styles.orbitStage}>
            {/* SVG Orbit Tracks & Active Laser Ray */}
            <svg
              className={styles.orbitSvg}
              viewBox={currentViewBox}
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                <linearGradient
                  id="activeRayLine"
                  x1={currentCenter.x}
                  y1={currentCenter.y}
                  x2={activePos.x}
                  y2={activePos.y}
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="rgba(16, 185, 129, 0.4)" />
                  <stop offset="100%" stopColor="rgba(16, 185, 129, 0.9)" />
                </linearGradient>
              </defs>

              {/* Main Orbital Track */}
              {isMobile ? (
                <ellipse
                  cx={MOBILE_CENTER_X}
                  cy={MOBILE_CENTER_Y}
                  rx={MOBILE_RX}
                  ry={MOBILE_RY}
                  className={styles.orbitTrackMain}
                />
              ) : (
                <circle
                  cx={DESKTOP_CENTER}
                  cy={DESKTOP_CENTER}
                  r={DESKTOP_RADIUS}
                  className={styles.orbitTrackMain}
                />
              )}

              {/* Subtle Inner Guide Track */}
              {isMobile ? (
                <ellipse
                  cx={MOBILE_CENTER_X}
                  cy={MOBILE_CENTER_Y}
                  rx={Math.round(MOBILE_RX * 0.66)}
                  ry={Math.round(MOBILE_RY * 0.66)}
                  className={styles.orbitTrackInner}
                />
              ) : (
                <circle
                  cx={DESKTOP_CENTER}
                  cy={DESKTOP_CENTER}
                  r={220}
                  className={styles.orbitTrackInner}
                />
              )}

              {/* Active Connecting Beam */}
              <line
                x1={currentCenter.x}
                y1={currentCenter.y}
                x2={activePos.x}
                y2={activePos.y}
                stroke="url(#activeRayLine)"
                strokeWidth={isMobile ? "2" : "2"}
                strokeDasharray="4 4"
                className={styles.activeRay}
              />
            </svg>

            {/* 6 CIRCULAR PHOTO NODES (Percentages guarantee exact SVG beam alignment) */}
            {data.cards.map((card, idx) => {
              const pos = currentPositions[idx];
              const isActive = idx === activeIdx;
              const imgUrl = profileImages[idx];
              // Profiles 02 (idx 1) and 06 (idx 5) display title on top in mobile
              const isLabelTop = idx === 1 || idx === 5;

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectNode(idx)}
                  className={`${styles.orbitNode} ${
                    isActive ? styles.orbitNodeActive : ""
                  } ${isLabelTop ? styles.labelOnTop : ""}`}
                  style={{
                    left: `${pos.xPercent}%`,
                    top: `${pos.yPercent}%`,
                  }}
                  aria-label={card.title}
                >
                  <div className={styles.nodeImageFrame}>
                    <Image
                      src={imgUrl}
                      alt={card.title}
                      width={86}
                      height={86}
                      className={styles.nodePhoto}
                      priority={idx === 0}
                    />
                    <div className={styles.nodeOverlay} />
                    <span className={styles.nodeNumber}>0{idx + 1}</span>
                  </div>

                  <span className={styles.nodeLabel}>{card.title}</span>
                </button>
              );
            })}

            {/* CENTRAL FOCAL CARD (Clearance on both Desktop & Mobile with Touch Gestures) */}
            <div
              className={styles.centerCard}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIdx}
                  className={styles.centerContent}
                  initial={{ opacity: 0, scale: 0.94, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: -10 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                >
                  {/* Card Header Status */}
                  <div className={styles.centerHeaderRow}>
                    <span className={styles.centerCategoryBadge}>
                      PROFILE 0{activeIdx + 1} / 0{totalCards}
                    </span>
                    <span className={styles.centerFitBadge}>
                      <CheckCircle2 size={12} />
                      Clinically Addressed
                    </span>
                  </div>

                  {/* Photo Preview in Central Card */}
                  <div className={styles.centerThumbWrap}>
                    <Image
                      src={currentImg}
                      alt={currentCard.title}
                      width={64}
                      height={64}
                      className={styles.centerThumb}
                      priority
                    />
                    <div className={styles.centerTitleCol}>
                      <h3 className={styles.centerTitle}>{currentCard.title}</h3>
                      <span className={styles.centerSubTag}>Clinical Focus</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className={styles.centerDesc}>{currentCard.description}</p>

                  {/* Navigation Controls */}
                  <div className={styles.centerNav}>
                    <button
                      type="button"
                      className={styles.navArrow}
                      onClick={handlePrev}
                      aria-label="Previous profile"
                    >
                      <ChevronLeft size={16} />
                    </button>

                    <div className={styles.dots}>
                      {data.cards.map((_, dIdx) => (
                        <button
                          key={dIdx}
                          type="button"
                          className={`${styles.dot} ${
                            dIdx === activeIdx ? styles.dotActive : ""
                          }`}
                          onClick={() => handleSelectNode(dIdx)}
                          aria-label={`Profile ${dIdx + 1}`}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      className={styles.navArrow}
                      onClick={handleNext}
                      aria-label="Next profile"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* ── 3. CLEAN HIGH-CONVERTING RED CTA ── */}
        {/* <motion.div
          className={styles.ctaWrapper}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
        >
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            className={styles.ctaBtn}
            onClick={handleCta}
          >
            <span>{data.ctaText}</span>
            <span className={styles.ctaHandIcon}>👆</span>
          </motion.button>
          <p className={styles.ctaSubtext}>{data.ctaSubtext}</p>
        </motion.div> */}
      </div>
    </section>
  );
}
