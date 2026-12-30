"use client";

import React from "react";
import type { MasterclassLang } from "../../lib/config/masterclassContent";
import { SOUTH_INDIAN_FOOD_DATA } from "./data/sectionsData";
import { SectionHeader, TextCard } from "./shared";
import styles from "./HealthEazySections.module.css";

interface SouthIndianFoodSectionProps {
  lang: MasterclassLang;
}

export default function SouthIndianFoodSection({
  lang,
}: SouthIndianFoodSectionProps) {
  const data = SOUTH_INDIAN_FOOD_DATA[lang];

  return (
    <section className={styles.sectionMint} id="food-education">
      <div className={styles.container}>
        <SectionHeader eyebrow={data.eyebrow} heading={data.heading} />
        <div className={styles.foodGrid}>
          {data.cards.map((card) => (
            <TextCard
              key={card.title}
              tag={card.tag}
              title={card.title}
              text={card.text}
              variant="food"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
