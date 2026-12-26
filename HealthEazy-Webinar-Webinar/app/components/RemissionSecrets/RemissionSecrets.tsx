"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { Check, ShieldCheck } from "lucide-react";
import styles from "./RemissionSecrets.module.css";
import { useLanguage } from "../../context/LanguageContext";

export default function RemissionSecrets() {
  const { t, language } = useLanguage();
  const secretsData = t.remissionSecrets;
  const targetRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [slideDistance, setSlideDistance] = useState<number>(1744);
  const slideDistanceRef = useRef<number>(1744);

  // Measure dynamic slide distance from Card 0 to Card (N-1)
  const calculateSlideDistance = useCallback(() => {
    const totalCards = secretsData.cards.length;
    const firstCard = cardRefs.current[0];
    const lastCard = cardRefs.current[totalCards - 1];
    if (firstCard && lastCard) {
      const dist = lastCard.offsetLeft - firstCard.offsetLeft;
      if (dist > 0) {
        setSlideDistance(dist);
        slideDistanceRef.current = dist;
        return;
      }
    }

    // Responsive mathematical fallback if DOM refs not yet ready
    if (typeof window !== "undefined") {
      const w = window.innerWidth;
      let cardW = 840;
      let gap = 32;

      if (w <= 420) {
        cardW = w - 24;
        gap = 12;
      } else if (w <= 600) {
        cardW = w - 32;
        gap = 16;
      } else if (w <= 768) {
        cardW = Math.min(600, w - 40);
        gap = 20;
      } else if (w <= 1024) {
        cardW = Math.min(740, w - 48);
        gap = 24;
      }

      const dist = (cardW + gap) * (totalCards - 1);
      setSlideDistance(dist);
      slideDistanceRef.current = dist;
    }
  }, [secretsData.cards.length]);

  useEffect(() => {
    // Initial measurement after paint
    const timer = setTimeout(() => {
      calculateSlideDistance();
    }, 60);

    const handleResize = () => {
      calculateSlideDistance();
    };

    window.addEventListener("resize", handleResize);

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && targetRef.current) {
      resizeObserver = new ResizeObserver(() => {
        calculateSlideDistance();
      });
      resizeObserver.observe(targetRef.current);
    }

    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", handleResize);
      if (resizeObserver) resizeObserver.disconnect();
    };
  }, [calculateSlideDistance, language]);

  // Framer Motion Scroll Progress for Right-to-Left Slide
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  // Dynamic right-to-left translation driven by vertical page scroll
  // Smoothly reveals cards horizontally:
  // - 0.00 to 0.08: Card 0 is resting in center
  // - 0.08 to 0.44: Card 1 reveals horizontally into center
  // - 0.44 to 0.52: Card 1 resting in center (reading pause)
  // - 0.52 to 0.84: Card 2 reveals horizontally into center
  // - 0.84 to 1.00: Card 2 FULLY REVEALED in center (generous reading buffer)
  // - > 1.00: Section unpins and scrolls past
  const x = useTransform(scrollYProgress, (progress) => {
    const dist = slideDistanceRef.current;
    if (progress <= 0.08) return "0px";
    if (progress <= 0.44) {
      const p = (progress - 0.08) / (0.44 - 0.08);
      return `-${p * 0.5 * dist}px`;
    }
    if (progress <= 0.52) {
      return `-${0.5 * dist}px`;
    }
    if (progress <= 0.84) {
      const p = (progress - 0.52) / (0.84 - 0.52);
      return `-${(0.5 + p * 0.5) * dist}px`;
    }
    return `-${dist}px`;
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.35) {
      setActiveIdx(0);
    } else if (latest < 0.70) {
      setActiveIdx(1);
    } else {
      setActiveIdx(2);
    }
  });

  // Scroll smoothly to exact card position
  const scrollToCard = (index: number) => {
    if (!targetRef.current) return;

    const sectionRect = targetRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + sectionRect.top;
    const sectionHeight = targetRef.current.offsetHeight;
    const totalScrollDistance = sectionHeight - window.innerHeight;

    let targetProgress = 0.04;
    if (index === 1) targetProgress = 0.48;
    if (index === 2) targetProgress = 0.88;

    const targetScrollY = sectionTop + totalScrollDistance * targetProgress;

    window.scrollTo({
      top: targetScrollY,
      behavior: "smooth",
    });
    setActiveIdx(index);
  };

  // Touch gesture support for mobile flick
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    const deltaY = e.changedTouches[0].clientY - touchStartYRef.current;

    // Detect horizontal swipe (>45px and predominantly horizontal)
    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY) * 1.3) {
      if (deltaX < 0) {
        // Swiped left -> next card
        if (activeIdx < secretsData.cards.length - 1) {
          scrollToCard(activeIdx + 1);
        }
      } else {
        // Swiped right -> prev card
        if (activeIdx > 0) {
          scrollToCard(activeIdx - 1);
        }
      }
    }
    touchStartXRef.current = null;
    touchStartYRef.current = null;
  };

  const getThemeClass = (idx: number) => {
    if (idx === 0) return styles.themeCoral;
    if (idx === 1) return styles.themeCyan;
    return styles.themeEmerald;
  };

  const navLabels = secretsData.navLabels || [
    { num: "01", label: language === "ta" ? "உண்மை புரிதல்" : "Root Cause" },
    { num: "02", label: language === "ta" ? "அறிவியல் விளக்கம்" : "Scientific Framework" },
    { num: "03", label: language === "ta" ? "செயல்முறை வழிகாட்டி" : "Actionable System" },
  ];

  return (
    <section className={styles.scrollSection} ref={targetRef} id="features">
      <div className={styles.stickyViewport}>
        {/* Subtle Ambient Glows */}
        <div className={styles.orb1} />
        <div className={styles.orb2} />

        {/* ══════════════════ 1. CORPORATE HEADER ══════════════════ */}
        <div className={styles.headerWrapper}>
          <div className={styles.topPillRow}>
            <div className={styles.taglineBadge}>
              <span className={styles.taglineDot} />
              <span>{secretsData.badge}</span>
            </div>

            <div className={styles.trueVerifiedBadge}>
              <ShieldCheck size={13} strokeWidth={3} />
              <span>{secretsData.trustBadge.tag}</span>
            </div>
          </div>

          <h2 className={styles.mainTitle}>
            <span>{secretsData.title}</span>{" "}
            <span className={styles.titleHighlight}>
              {secretsData.titleHighlight}
              <span className={styles.titleUnderline} />
            </span>
          </h2>

          <p className={styles.subtitle}>{secretsData.subtitle}</p>
        </div>

        {/* ══════════════════ 2. RIGHT-TO-LEFT HORIZONTAL SLIDE TRACK ══════════════════ */}
        <div
          className={styles.horizontalTrackWrapper}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <motion.div
            ref={trackRef}
            className={styles.horizontalMotionTrack}
            style={{ x }}
          >
            {secretsData.cards.map((card, idx) => {
              const themeClass = getThemeClass(idx);
              const fraction = `0${idx + 1} / 03`;

              return (
                <div
                  key={`${language}-corporate-card-${idx}`}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className={`${styles.wideCard} ${themeClass} ${activeIdx === idx ? styles.cardActive : styles.cardInactive}`}
                >
                  {/* Left Column: Text & 3 Points */}
                  <div className={styles.cardLeft}>
                    <div className={styles.cardTopRow}>
                      <span className={styles.sessionPill}>
                        <span className={styles.sessionDot} />
                        {card.sessionTag}
                      </span>
                      {/* <span className={styles.fractionCounter}>{fraction}</span> */}
                    </div>

                    <h3 className={styles.cardQuestionTitle}>{card.title}</h3>

                    {/* Exact 3 Points Checklist */}
                    <div className={styles.pointsList}>
                      {card.points.map((pt, pIdx) => (
                        <div key={pIdx} className={styles.pointItem}>
                          <span className={styles.pointCheckIcon}>
                            <Check size={12} strokeWidth={3.5} />
                          </span>
                          <span className={styles.pointText}>{pt}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Clean Professional Medical Illustration */}
                  <div className={styles.cardRight}>
                    <div className={styles.imgWrapper}>
                      <Image
                        src={card.image || `/secret-${idx + 1}-sugar.webp`}
                        alt={card.title}
                        width={400}
                        height={400}
                        className={styles.secretImg}
                        loading="lazy"
                        sizes="(max-width: 768px) 300px, 400px"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* ══════════════════ 3. BOTTOM NAV TILES ONLY (CLICKABLE) ══════════════════ */}
        <div className={styles.bottomNavTilesRow}>
          <div className={styles.navTilesContainer}>
            {navLabels.map((item, i) => (
              <button
                key={i}
                type="button"
                onClick={() => scrollToCard(i)}
                className={`${styles.navTileItem} ${activeIdx === i ? styles.navTileActive : ""}`}
                aria-label={`Go to ${item.num} ${item.label}`}
              >
                <span className={styles.navTileNumber}>{item.num}</span>
                <span className={styles.navTileLabel}>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
