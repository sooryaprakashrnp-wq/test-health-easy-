"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, Calendar, CheckCircle2, Clock, MessageCircle, Video } from "lucide-react";
import { MASTERCLASS_CONTENT, type MasterclassLang } from "../../frontend/src/config/masterclassContent";
import { WEBINAR_CONFIG } from "../../backend/src/config/webinar.config";
import styles from "../../frontend/src/ui/styles/Masterclass.module.css";

function ThankYouInner() {
  const searchParams = useSearchParams();
  const [lang, setLang] = useState<MasterclassLang>("ta");

  useEffect(() => {
    const q = (searchParams.get("lang") || "").toLowerCase();
    const resolved: MasterclassLang = q === "eng" || q === "en" ? "en" : "ta";
    setLang(resolved);
    document.documentElement.lang = resolved;
    document.documentElement.setAttribute("data-lang", resolved);
  }, [searchParams]);

  const copy = MASTERCLASS_CONTENT[lang].thankYou;
  const bookingId = searchParams.get("bookingId");
  const backHref = lang === "en" ? "/?lang=eng" : "/?lang=tam";

  return (
    <div className={`hero-band--teal ${styles.subpageWrap}`}>
      <main className={styles.thankYouMain}>
        <div className={styles.thankYouCard}>
          <div className={styles.thankYouIcon}>
            <CheckCircle2 size={32} aria-hidden="true" />
          </div>

          <span className={styles.heroBadge} style={{ marginBottom: "0.75rem" }}>
            {copy.eyebrow}
          </span>
          <h1 className={styles.thankYouTitle}>{copy.title}</h1>
          <p className={styles.thankYouSub}>{copy.subtitle}</p>

          {bookingId ? (
            <div className={styles.bookingChip}>
              <span>{copy.bookingLabel}:</span>
              <span>{bookingId}</span>
            </div>
          ) : null}

          <div className={styles.heroDetailsGrid} style={{ gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", marginBottom: "0.5rem" }}>
            <div className={styles.detailChip}>
              <span className={styles.detailLabel}>
                <Calendar size={12} aria-hidden="true" />
                {copy.dateLabel}
              </span>
              <span className={styles.detailValue}>{copy.dateValue}</span>
            </div>
            <div className={styles.detailChip}>
              <span className={styles.detailLabel}>
                <Clock size={12} aria-hidden="true" />
                {copy.timeLabel}
              </span>
              <span className={styles.detailValue}>{copy.timeValue}</span>
            </div>
            <div className={styles.detailChip}>
              <span className={styles.detailLabel}>
                <Video size={12} aria-hidden="true" />
                {copy.platformLabel}
              </span>
              <span className={styles.detailValue}>{copy.platformValue}</span>
            </div>
          </div>

          <div className={styles.whatsappBox}>
            <h2 className={styles.whatsappHeading}>{copy.whatsappHeading}</h2>
            <p className={styles.whatsappDesc}>{copy.whatsappDesc}</p>
            <a
              href={WEBINAR_CONFIG.whatsappCommunityUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.whatsappBtn}
            >
              <MessageCircle size={20} aria-hidden="true" />
              <span>{copy.whatsappButton}</span>
            </a>
          </div>

          <p className={styles.finalNote} style={{ marginTop: "1rem" }}>
            {copy.note}
          </p>

          <Link href={backHref} className={styles.backLink}>
            <ArrowLeft size={14} aria-hidden="true" />
            <span>{copy.backHome}</span>
          </Link>
        </div>
      </main>
    </div>
  );
}

export default function ThankYouPage() {
  return (
    <Suspense fallback={<div className={`hero-band--teal ${styles.subpageWrap}`} />}>
      <ThankYouInner />
    </Suspense>
  );
}
