"use client";

import React from "react";
import Image from "next/image";
import type { MasterclassCopy, MasterclassLang } from "../../lib/masterclassContent";
import styles from "./ExpertTeamMarquee.module.css";

interface ExpertTeamSectionProps {
  copy: MasterclassCopy["experts"];
  lang?: MasterclassLang;
}

export default function ExpertTeamSection({
  copy,
  lang = "en",
}: ExpertTeamSectionProps) {
  const isTa = lang === "ta";

  // Duplicate expert list for seamless infinite looping
  const loopItems = [...copy.items, ...copy.items];

  return (
    <section
      className={styles.section}
      id="experts"
      aria-label={isTa ? "சர்க்கரை நோய் மீட்பு நிபுணர்கள்" : "Meet Your Diabetes Remission Experts"}
    >
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.badge}>
            {isTa ? "முழுமையான மருத்துவ சூழல்" : "A COMPLETE MEDICAL ECOSYSTEM"}
          </span>

          <h2 className={styles.heading}>
            {isTa ? (
              <>
                உங்கள் சர்க்கரை நோய்{" "}
                <span className={styles.highlightGreen}>மீட்பு நிபுணர்களை</span>{" "}
                சந்தியுங்கள்
              </>
            ) : (
              <>
                Meet Your Diabetes{" "}
                <span className={styles.highlightGreen}>Remission Experts</span>
              </>
            )}
          </h2>

          <p className={styles.subtitle}>{copy.subheading}</p>
        </div>
      </div>

      {/* Seamless Infinite Horizontal Marquee Carousel (pause on hover) */}
      <div className={styles.marqueeViewport}>
        <div className={styles.marqueeTrack}>
          {loopItems.map((expert, idx) => (
            <article
              key={`${expert.id}-${idx}`}
              className={styles.expertItem}
              aria-hidden={idx >= copy.items.length ? true : undefined}
            >
              <div className={styles.portraitWrap}>
                <Image
                  src={expert.photo}
                  alt={expert.name}
                  fill
                  sizes="(max-width: 640px) 180px, 230px"
                  className={styles.portraitImg}
                />
              </div>

              <h3 className={styles.name}>{expert.name}</h3>
              <p className={styles.role}>{expert.role}</p>
              <p className={styles.credentials}>{expert.qualification}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
