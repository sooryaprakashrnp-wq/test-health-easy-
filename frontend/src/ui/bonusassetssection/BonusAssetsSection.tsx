"use client";

import React from "react";
import Image from "next/image";
import type { MasterclassCopy } from "../../config/masterclassContent";
import styles from "../styles/Masterclass.module.css";

interface BonusAssetsSectionProps {
  copy: MasterclassCopy["bonuses"];
}

export default function BonusAssetsSection({ copy }: BonusAssetsSectionProps) {
  return (
    <section className={styles.section} id="bonuses">
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.eyebrow}>{copy.eyebrow}</span>
          <h2 className={styles.sectionTitle}>{copy.heading}</h2>
        </div>

        <div className={styles.bonusGrid}>
          {copy.items.map((item) => (
            <article key={item.id} className={styles.bonusCard}>
              <div className={styles.bonusImgWrap}>
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className={styles.bonusImg}
                />
              </div>
              <div className={styles.bonusBody}>
                <h3 className={styles.bonusTitle}>{item.name}</h3>
                <p className={styles.bonusBenefit}>{item.benefit}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
