"use client";

import React from "react";
import type { MasterclassCopy } from "../../config/masterclassContent";
import styles from "../styles/Masterclass.module.css";

interface TestimonialsSectionProps {
  copy: MasterclassCopy["testimonials"];
}

export default function TestimonialsSection({ copy }: TestimonialsSectionProps) {
  return (
    <section className={styles.section} id="testimonials">
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.eyebrow}>{copy.eyebrow}</span>
          <h2 className={styles.sectionTitle}>{copy.heading}</h2>
        </div>

        <div className={styles.testimonialsGrid}>
          {copy.items.map((item) => (
            <article key={item.id} className={styles.testimonialCard}>
              <div className={styles.videoFrame}>
                <video
                  src={item.videoSrc}
                  poster={item.poster}
                  controls
                  preload="none"
                  playsInline
                  className={styles.videoEl}
                  aria-label={`${item.name} - ${item.city}`}
                >
                  <track
                    kind="captions"
                    src="/captions/empty.vtt"
                    srcLang="en"
                    label="Captions"
                    default
                  />
                </video>
              </div>
              <div className={styles.testimonialBody}>
                <h3 className={styles.testimonialName}>{item.name}</h3>
                <p className={styles.testimonialQuote}>“{item.experience}”</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
