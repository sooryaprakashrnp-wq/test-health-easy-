"use client";

import React from "react";
import styles from "./TextTicker.module.css";
import { useLanguage } from "../../context/LanguageContext";
import { TickerItem } from "../../services/contentService";

export interface TextTickerProps {
  /** Optional custom items / strings to display */
  items?: (TickerItem | string)[];
  /** Duration in seconds for one full continuous loop on desktop (higher = slower). Default: 80 */
  speedSeconds?: number;
  /** Duration in seconds for one full continuous loop on mobile (higher = slower). Default: 150 */
  mobileSpeedSeconds?: number;
  /** Direction of movement. Default: "left" */
  direction?: "left" | "right";
  /** Whether to pause scrolling when hovering. Default: true */
  pauseOnHover?: boolean;
  /** Visual theme variant */
  variant?: "midnight" | "emerald" | "light";
  /** Custom separator symbol between text items. Default: "✦" */
  separator?: string;
  /** Custom extra CSS class */
  className?: string;
}

const TextTicker: React.FC<TextTickerProps> = ({
  items: customItems,
  speedSeconds = 80, // Very slow, graceful, readable pace
  mobileSpeedSeconds = 150, // Even slower pace on mobile for effortless reading
  direction = "left",
  pauseOnHover = true,
  variant = "midnight",
  separator = "✦",
  className = "",
}) => {
  const { t } = useLanguage();

  // Pick items from props or context dictionary
  const rawItems = customItems || t.ticker?.items || [];

  // Normalize items to standard structure
  const normalizedItems: TickerItem[] = rawItems.map((item) => {
    if (typeof item === "string") {
      return { text: item };
    }
    return item;
  });

  // Duplicate items 4 times to guarantee seamless infinite loop on all screen sizes
  const duplicatedItems = [
    ...normalizedItems,
    ...normalizedItems,
    ...normalizedItems,
    ...normalizedItems,
  ];

  const animationClass = direction === "right" ? styles.scrollRight : styles.scrollLeft;
  const containerVariantClass =
    variant === "emerald"
      ? styles.emerald
      : variant === "light"
      ? styles.light
      : "";

  return (
    <div
      className={`${styles.tickerContainer} ${containerVariantClass} ${className}`}
      role="region"
      aria-label="Continuous Text Ticker"
    >
      {/* Left & Right Edge Fade Gradient Masks */}
      <div className={styles.fadeMaskLeft} />
      <div className={styles.fadeMaskRight} />

      {/* Marquee Viewport */}
      <div
        className={`${styles.marqueeViewport} ${pauseOnHover ? styles.pauseOnHover : ""}`}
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
            <div key={`ticker-txt-${idx}`} className={styles.textItem}>
              <span className={styles.textContent}>
                {item.prefix && <span>{item.prefix}</span>}
                {item.highlight ? (
                  <span className={styles.highlightYellow}>{item.highlight}</span>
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

export default TextTicker;
