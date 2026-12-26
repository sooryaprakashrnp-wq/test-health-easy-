"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { WEBINAR_CONFIG } from "../../webinar.config";
import type { MasterclassLang } from "../../lib/masterclassContent";
import styles from "./HealthEazySections.module.css";

interface FloatingCountdownBarProps {
  lang: MasterclassLang;
  onRegisterClick: () => void;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}

function getTimeLeft(): TimeLeft {
  const target = new Date(WEBINAR_CONFIG.eventDateISO).getTime();
  const diff = target - Date.now();
  if (Number.isNaN(target) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    expired: false,
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

export default function FloatingCountdownBar({
  lang,
  onRegisterClick,
}: FloatingCountdownBarProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
  const isTa = lang === "ta";

  useEffect(() => {
    setTimeLeft(getTimeLeft());
    const id = window.setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div
      className={styles.stickyCountdownWrap}
      role="region"
      aria-label={isTa ? "அடுத்த மாஸ்டர்கிளாஸ் நேரம்" : "Next Masterclass Countdown"}
    >
      <div className={styles.stickyCountdownBar}>
        <div className={styles.stickyMetaGroup}>
          <span className={styles.stickyItem}>
            <Calendar size={16} className={styles.stickyIconGreen} aria-hidden="true" />
            <span>{isTa ? WEBINAR_CONFIG.eventDateTa : WEBINAR_CONFIG.eventDate}</span>
          </span>

          <span className={`${styles.stickyItem} ${styles.stickyHideMobile}`}>
            <Clock size={16} className={styles.stickyIconGreen} aria-hidden="true" />
            <span>{isTa ? WEBINAR_CONFIG.eventTimeTa : WEBINAR_CONFIG.eventTime}</span>
          </span>

          <span className={`${styles.stickyItem} ${styles.stickyHideMobile}`}>
            <span className={styles.stickyLiveDot} aria-hidden="true" />
            <span className={styles.stickyZoomText}>
              {isTa ? "Zoom நேரலை" : "Live on Zoom"}
            </span>
          </span>
        </div>

        <div className={styles.stickyTimerGroup} aria-live="polite">
          {timeLeft && !timeLeft.expired ? (
            <>
              <span className={`${styles.stickyTimerLabel} ${styles.stickyHideMobile}`}>
                {isTa ? "தொடங்க:" : "Starts in:"}
              </span>
              <div className={styles.stickyTimerBoxes}>
                <span className={styles.stickyBox}>
                  <span className={styles.stickyNum}>{pad(timeLeft.days)}</span>
                  <span className={styles.stickyUnit}>{isTa ? "நாள்" : "d"}</span>
                </span>
                <span className={styles.stickyBox}>
                  <span className={styles.stickyNum}>{pad(timeLeft.hours)}</span>
                  <span className={styles.stickyUnit}>{isTa ? "மணி" : "h"}</span>
                </span>
                <span className={styles.stickyBox}>
                  <span className={styles.stickyNum}>{pad(timeLeft.minutes)}</span>
                  <span className={styles.stickyUnit}>{isTa ? "நிமி" : "m"}</span>
                </span>
                <span className={styles.stickyBox}>
                  <span className={styles.stickyNum}>{pad(timeLeft.seconds)}</span>
                  <span className={styles.stickyUnit}>{isTa ? "விநா" : "s"}</span>
                </span>
              </div>
            </>
          ) : timeLeft?.expired ? (
            <span className={styles.stickyZoomText}>
              {isTa ? "இப்போது நேரலையில்!" : "Live Now!"}
            </span>
          ) : null}

          <button
            type="button"
            onClick={onRegisterClick}
            className={styles.stickyRegisterBtn}
          >
            <span>{isTa ? "இலவசப் பதிவு" : "Register FREE"}</span>
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
