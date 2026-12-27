"use client";

import React from "react";
import { Calendar, Clock } from "lucide-react";
import { WEBINAR_CONFIG } from "../../webinar.config";
import type { MasterclassCopy } from "../../lib/masterclassContent";
import { padTime, useCountdown } from "./hooks/useCountdown";
import styles from "./masterclass.module.css";

interface AnnouncementBarProps {
  copy: MasterclassCopy["announcement"];
}

export default function AnnouncementBar({ copy }: AnnouncementBarProps) {
  const timeLeft = useCountdown(WEBINAR_CONFIG.eventDateISO);

  return (
    <div className={styles.announcement} role="banner">
      <div className={`${styles.container} ${styles.announcementInner}`}>
        <span className={styles.livePill}>
          <span className={styles.liveDot} aria-hidden="true" />
          {copy.liveLabel}
        </span>

        <span className={styles.announcementMeta}>
          <Calendar size={14} aria-hidden="true" />
          <span>{copy.date}</span>
          <span aria-hidden="true">•</span>
          <Clock size={14} aria-hidden="true" />
          <span>{copy.time}</span>
        </span>

        {timeLeft && !timeLeft.expired ? (
          <div className={styles.countdownWrap} aria-live="polite">
            <span className={styles.countdownLabel}>{copy.countdownLabel}</span>
            <div className={styles.countdownBoxes}>
              <span className={styles.timeBox}>
                {padTime(timeLeft.days)}
                {copy.days}
              </span>
              <span className={styles.timeBox}>
                {padTime(timeLeft.hours)}
                {copy.hrs}
              </span>
              <span className={styles.timeBox}>
                {padTime(timeLeft.minutes)}
                {copy.min}
              </span>
              <span className={styles.timeBox}>
                {padTime(timeLeft.seconds)}
                {copy.sec}
              </span>
            </div>
          </div>
        ) : timeLeft?.expired ? (
          <span className={styles.countdownLabel}>{copy.liveNow}</span>
        ) : null}
      </div>
    </div>
  );
}
