"use client";

import React from "react";
import type { MasterclassLang } from "../../config/masterclassContent";
import { WHY_JOIN_DATA } from "../data/sectionsData";
import SectionHeader from "../sectionheader/SectionHeader";
import TextCard from "../textcard/TextCard";
import styles from "../styles/MasterclassSections.module.css";

interface WhyJoinSectionProps {
  lang: MasterclassLang;
}

export default function WhyJoinSection({ lang }: WhyJoinSectionProps) {
  const data = WHY_JOIN_DATA[lang];

  return (
    <section className={styles.sectionLight} id="why-join">
      <div className={styles.container}>
        <SectionHeader eyebrow={data.eyebrow} heading={data.heading} />
        <div className={styles.whyGrid}>
          {data.cards.map((card) => (
            <TextCard
              key={card.title}
              title={card.title}
              text={card.text}
              variant="why"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
