"use client";

import React from "react";
import type { MasterclassLang } from "../../config/masterclassContent";
import { DIFFERENTIATORS_DATA } from "../data/sectionsData";
import SectionHeader from "../sectionheader/SectionHeader";
import TextCard from "../textcard/TextCard";
import styles from "../styles/MasterclassSections.module.css";

interface WhatMakesDifferentSectionProps {
  lang: MasterclassLang;
}

export default function WhatMakesDifferentSection({
  lang,
}: WhatMakesDifferentSectionProps) {
  const data = DIFFERENTIATORS_DATA[lang];

  return (
    <section className={styles.sectionMint} id="different">
      <div className={styles.container}>
        <SectionHeader eyebrow={data.eyebrow} heading={data.heading} />
        <div className={styles.diffGrid}>
          {data.items.map((item) => (
            <TextCard
              key={item.title}
              title={item.title}
              text={item.text}
              variant="diff"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
