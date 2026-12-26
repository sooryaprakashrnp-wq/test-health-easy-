"use client";

import React, { useEffect, useState } from "react";
import { Calendar, Clock } from "lucide-react";
import { WEBINAR_CONFIG } from "../../webinar.config";
import type { MasterclassCopy } from "../../lib/masterclassContent";
import styles from "./masterclass.module.css";

interface AnnouncementBarProps {
  copy: MasterclassCopy["announcement"];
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

export default function AnnouncementBar({ copy }: AnnouncementBarProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(getTimeLeft());
    const id = window.setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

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
                {pad(timeLeft.days)}
                {copy.days}
              </span>
              <span className={styles.timeBox}>
                {pad(timeLeft.hours)}
                {copy.hrs}
              </span>
              <span className={styles.timeBox}>
                {pad(timeLeft.minutes)}
                {copy.min}
              </span>
              <span className={styles.timeBox}>
                {pad(timeLeft.seconds)}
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
