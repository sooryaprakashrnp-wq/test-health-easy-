"use client";

import React from "react";
import styles from "./DiabetesStatsTicker.module.css";
import { useLanguage } from "../../context/LanguageContext";
import { TickerItem } from "../../services/contentService";

export interface DiabetesStatsTickerProps {
  /** Optional custom items or raw strings to display */
  items?: (TickerItem | string)[];
  /** Optional badge text override (e.g. "CRITICAL STATS", "DIABETES ALERT") */
  badgeText?: string;
  /** Whether to show the static pulsating alert badge on the left. Default: true */
  showBadge?: boolean;
  /** Duration in seconds for one full loop on desktop (higher = slower, more readable). Default: 50 */
  speedSeconds?: number;
  /** Duration in seconds for mobile screens (higher = slower). Default: 110 */
  mobileSpeedSeconds?: number;
  /** Direction of marquee movement. Default: "left" */
  direction?: "left" | "right";
  /** Whether scrolling pauses when hovered. Default: true */
  pauseOnHover?: boolean;
  /** Theme visual variant. Default: "alertCrimson" */
  variant?: "alertCrimson" | "midnight" | "amber" | "emerald" | "card";
  /** Custom separator between marquee items. Default: "✦" */
  separator?: string;
  /** Custom extra CSS className */
  className?: string;
  /** Inline style overrides */
  style?: React.CSSProperties;
}

/** Fallback default stats if used outside LanguageContext or as a standalone component */
const DEFAULT_FALLBACK_ITEMS: TickerItem[] = [
  {
    prefix: "🚨 India has over ",
    highlight: "101 Million Diagnosed Diabetes Cases",
    suffix: " and 136 Million people with prediabetes.",
  },
  {
    prefix: "⚠️ Without timely lifestyle changes, ",
    highlight: "millions could develop Type 2 diabetes",
    suffix: " within five years.",
  },
  {
    prefix: "📊 Adult diabetes rates in cities like ",
    highlight: "Chennai and Delhi have already reached 22–24%.",
    suffix: "",
  },
];

const DiabetesStatsTicker: React.FC<DiabetesStatsTickerProps> = ({
  items: customItems,
  badgeText,
  showBadge = true,
  speedSeconds = 50,
  mobileSpeedSeconds = 110,
  direction = "left",
  pauseOnHover = true,
  variant = "alertCrimson",
  separator = "✦",
  className = "",
  style,
}) => {
  let tData: { badge?: string; items?: TickerItem[] } | undefined;
  
  try {
    const { t } = useLanguage();
    tData = t?.diabetesStatsTicker;
  } catch {
    // If used outside LanguageContext provider, safely fallback
    tData = undefined;
  }

  // Pick items from custom props or context or fallback
  const rawItems = customItems || tData?.items || DEFAULT_FALLBACK_ITEMS;
  const activeBadgeText = badgeText || tData?.badge || "CRITICAL STATS";

  // Normalize items
  const normalizedItems: TickerItem[] = rawItems.map((item) => {
    if (typeof item === "string") {
      return { text: item };
    }
    return item;
  });

  // Duplicate items 4 times to ensure a seamless infinite marquee on any viewport width
  const duplicatedItems = [
    ...normalizedItems,
    ...normalizedItems,
    ...normalizedItems,
    ...normalizedItems,
  ];

  const animationClass = direction === "right" ? styles.scrollRight : styles.scrollLeft;

  const variantClass =
    variant === "midnight"
      ? styles.midnight
      : variant === "amber"
      ? styles.amber
      : variant === "emerald"
      ? styles.emerald
      : variant === "card"
      ? styles.card
      : styles.alertCrimson;

  return (
    <div
      className={`${styles.tickerWrapper} ${variantClass} ${className}`}
      style={style}
      role="region"
      aria-label="India Diabetes Statistics Ticker"
    >
      {/* Optional Leading Pulsing Alert Badge */}
      {showBadge && (
        <div className={styles.badgeContainer}>
          <span className={styles.pulseDot} />
          <span className={styles.badgeText}>{activeBadgeText}</span>
        </div>
      )}

      {/* Side Fade Gradient Masks */}
      <div className={styles.fadeMaskLeft} />
      <div className={styles.fadeMaskRight} />

      {/* Marquee Viewport */}
      <div
        className={`${styles.marqueeViewport} ${
          pauseOnHover ? styles.pauseOnHover : ""
        }`}
      >
        <div
          className={`${styles.marqueeTrack} ${animationClass}`}
          style={
            {
              "--ticker-duration": `${speedSeconds}s`,
              "--ticker-duration-mobile": `${mobileSpeedSeconds}s`,
            } as React.CSSProperties
          }
        >
          {duplicatedItems.map((item, idx) => (
            <div key={`diabetes-stat-${idx}`} className={styles.textItem}>
              <span className={styles.textContent}>
                {item.prefix && <span>{item.prefix}</span>}
                {item.highlight ? (
                  <span className={styles.highlightAlert}>{item.highlight}</span>
                ) : null}
                {item.suffix && <span>{item.suffix}</span>}
                {!item.highlight && item.text && <span>{item.text}</span>}
              </span>
              <span className={styles.separator}>{separator}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DiabetesStatsTicker;
