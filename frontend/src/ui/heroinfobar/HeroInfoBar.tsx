"use client";

import React from "react";
import { Calendar, ChevronDown, Clock } from "lucide-react";
import { WEBINAR_CONFIG } from "../../../../backend/src/config/webinar.config";
import styles from "../styles/MasterclassHero.module.css";

interface HeroInfoBarProps {
  isTa: boolean;
  onScrollClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
}

export default function HeroInfoBar({ isTa, onScrollClick }: HeroInfoBarProps) {
  return (
    <>
      <div className={styles.infoBarWrap}>
        <div className={styles.infoBar}>
          <div className={styles.infoSegment}>
            <Calendar
              size={22}
              className={styles.infoIconGreen}
              aria-hidden="true"
            />
            <div>
              <span className={styles.infoLabel}>
                {isTa ? "அடுத்த மாஸ்டர்கிளாஸ்" : "Next Masterclass"}
              </span>
              <span className={styles.infoValue}>
                {isTa ? WEBINAR_CONFIG.eventDateTa : WEBINAR_CONFIG.eventDate}
              </span>
            </div>
          </div>

          <div className={`${styles.infoSegment} ${styles.infoSegmentLast}`}>
            <Clock
              size={22}
              className={styles.infoIconGreen}
              aria-hidden="true"
            />
            <div>
              <span className={styles.infoValue}>
                {isTa ? WEBINAR_CONFIG.eventTimeTa : WEBINAR_CONFIG.eventTime}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.scrollIndicator}>
        <a
          href="#outcomes"
          className={styles.scrollIndicatorLink}
          onClick={(e) => onScrollClick(e, "#outcomes")}
          aria-label="Scroll to explore the masterclass"
        >
          <ChevronDown size={18} aria-hidden="true" />
        </a>
      </div>
    </>
  );
}
