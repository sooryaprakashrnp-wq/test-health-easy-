"use client";

import React from "react";
import Link from "next/link";
import type { MasterclassCopy } from "../../config/masterclassContent";
import styles from "../styles/Masterclass.module.css";

interface MasterclassFooterProps {
  copy: MasterclassCopy["footer"];
}

export default function MasterclassFooter({ copy }: MasterclassFooterProps) {
  return (
    <footer className={styles.footer} id="contact">
      <div className={styles.container}>
        <div className={styles.footerGrid}>
          <div>
            <div className={styles.brand} style={{ marginBottom: "0.65rem" }}>
              <span>
                HealthEazy<span className={styles.brandDot}>.</span>
              </span>
            </div>
            <p className={styles.footerText}>{copy.tagline}</p>
            <div className={styles.footerLinks}>
              <Link href="/privacy-policy" className={styles.footerLink}>
                {copy.privacyLabel}
              </Link>
              <Link href="/terms" className={styles.footerLink}>
                {copy.termsLabel}
              </Link>
            </div>
          </div>

          <div>
            <h3 className={styles.footerTitle}>{copy.medicalDisclaimerTitle}</h3>
            <p className={styles.footerText}>{copy.medicalDisclaimer}</p>
          </div>

          <div>
            <h3 className={styles.footerTitle}>{copy.contactTitle}</h3>
            <p className={styles.footerText}>
              <a
                href="https://wa.me/919043776890"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.footerLink}
              >
                {copy.whatsappLabel}
              </a>
            </p>
            <p className={styles.footerText}>{copy.emailLabel}</p>
            <p className={styles.footerText}>
              {copy.hoursLabel}: {copy.hoursValue}
            </p>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p>{copy.copyright}</p>
          <p>HealthEazy Diabetes Masterclass</p>
        </div>
      </div>
    </footer>
  );
}
