"use client";

import React from "react";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { WEBINAR_CONFIG } from "../../../../backend/src/config/webinar.config";
import type { MasterclassLang } from "../../config/masterclassContent";
import { padTime, useCountdown } from "../hooks/useCountdown";
import styles from "../styles/MasterclassSections.module.css";

interface FloatingCountdownBarProps {
  lang: MasterclassLang;
  onRegisterClick: () => void;
}

export default function FloatingCountdownBar({
  lang,
  onRegisterClick,
}: FloatingCountdownBarProps) {
  const timeLeft = useCountdown(WEBINAR_CONFIG.eventDateISO);
  const isTa = lang === "ta";

  return (
    <div
      className={styles.stickyCountdownWrap}
      role="region"
      aria-label={
        isTa ? "அடுத்த மாஸ்டர்கிளாஸ் நேரம்" : "Next Masterclass Countdown"
      }
    >
      <div className={styles.stickyCountdownBar}>
        <div className={styles.stickyMetaGroup}>
          <span className={styles.stickyItem}>
            <Calendar
              size={16}
              className={styles.stickyIconGreen}
              aria-hidden="true"
            />
            <span>
              {isTa ? WEBINAR_CONFIG.eventDateTa : WEBINAR_CONFIG.eventDate}
            </span>
          </span>

          <span className={`${styles.stickyItem} ${styles.stickyHideMobile}`}>
            <Clock
              size={16}
              className={styles.stickyIconGreen}
              aria-hidden="true"
            />
            <span>
              {isTa ? WEBINAR_CONFIG.eventTimeTa : WEBINAR_CONFIG.eventTime}
            </span>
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
              <span
                className={`${styles.stickyTimerLabel} ${styles.stickyHideMobile}`}
              >
                {isTa ? "தொடங்க:" : "Starts in:"}
              </span>
              <div className={styles.stickyTimerBoxes}>
                <span className={styles.stickyBox}>
                  <span className={styles.stickyNum}>
                    {padTime(timeLeft.days)}
                  </span>
                  <span className={styles.stickyUnit}>
                    {isTa ? "நாள்" : "d"}
                  </span>
                </span>
                <span className={styles.stickyBox}>
                  <span className={styles.stickyNum}>
                    {padTime(timeLeft.hours)}
                  </span>
                  <span className={styles.stickyUnit}>
                    {isTa ? "மணி" : "h"}
                  </span>
                </span>
                <span className={styles.stickyBox}>
                  <span className={styles.stickyNum}>
                    {padTime(timeLeft.minutes)}
                  </span>
                  <span className={styles.stickyUnit}>
                    {isTa ? "நிமி" : "m"}
                  </span>
                </span>
                <span className={styles.stickyBox}>
                  <span className={styles.stickyNum}>
                    {padTime(timeLeft.seconds)}
                  </span>
                  <span className={styles.stickyUnit}>
                    {isTa ? "விநா" : "s"}
                  </span>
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
