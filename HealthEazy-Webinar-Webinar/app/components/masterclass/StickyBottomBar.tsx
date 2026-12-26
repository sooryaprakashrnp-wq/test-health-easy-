"use client";

import React from "react";
import Image from "next/image";
import { Phone } from "lucide-react";
import type { MasterclassLang } from "../../lib/masterclassContent";
import styles from "./masterclass.module.css";

interface StickyBottomBarProps {
  lang: MasterclassLang;
  onRegisterClick: () => void;
}

export default function StickyBottomBar({
  lang,
  onRegisterClick,
}: StickyBottomBarProps) {
  const isTamil = lang === "ta";
  const connectLabel = isTamil ? "தொடர்பு கொள்ள" : "Connect with us";

  return (
    <aside
      className={styles.floatingBar}
      role="region"
      aria-label={connectLabel}
    >
      {/* 3D Pop-Out Doctor Cutout rising above the card */}
      <button
        type="button"
        onClick={onRegisterClick}
        className={styles.floatingDoctorCutoutBtn}
        aria-label={isTamil ? "இலவசப் பதிவு" : "Register for Free"}
        title="Dr. Praveen Raj"
      >
        <Image
          src="/experts/praveen.webp"
          alt="Dr. Praveen Raj"
          width={110}
          height={130}
          className={styles.floatingDoctorCutout}
          priority
        />
      </button>

      {/* Merged Connect With section (no Join Now button) */}
      <div className={styles.floatingConnectMerged}>
        <span className={styles.connectLabel}>{connectLabel}</span>
        <div className={styles.connectIcons}>
          <a
            href="https://www.instagram.com/healtheazy_official/"
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.connectBtn} ${styles.connectIg}`}
            aria-label="Instagram"
            title="Instagram"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
          </a>

          <a
            href="tel:+919043776890"
            className={`${styles.connectBtn} ${styles.connectPhone}`}
            aria-label="Phone +91 90437 76890"
            title="+91 90437 76890"
          >
            <Phone size={15} aria-hidden="true" />
          </a>

          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.connectBtn} ${styles.connectFb}`}
            aria-label="Facebook"
            title="Facebook"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
            </svg>
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.connectBtn} ${styles.connectLi}`}
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
            </svg>
          </a>
        </div>
      </div>
    </aside>
  );
}
