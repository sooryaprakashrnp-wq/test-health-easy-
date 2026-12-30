"use client";

import React from "react";
import type { MasterclassLang } from "../lib/config/masterclassContent";
import { WHY_JOIN_DATA } from "./sectionsData";
import SectionHeader from "./SectionHeader";
import TextCard from "./TextCard";
import styles from "./MasterclassSections.module.css";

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
