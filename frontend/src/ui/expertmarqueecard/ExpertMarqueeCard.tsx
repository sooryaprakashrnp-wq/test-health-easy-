"use client";

import React from "react";
import Image from "next/image";
import type { ExpertCard } from "../../config/masterclassContent";
import styles from "../expertteamsection/ExpertTeamSection.module.css";

interface ExpertMarqueeCardProps {
  expert: ExpertCard;
  isDuplicate?: boolean;
}

export default function ExpertMarqueeCard({
  expert,
  isDuplicate = false,
}: ExpertMarqueeCardProps) {
  return (
    <article
      className={styles.expertItem}
      aria-hidden={isDuplicate ? true : undefined}
    >
      <div className={styles.portraitWrap}>
        <Image
          src={expert.photo}
          alt={expert.name}
          fill
          loading="lazy"
          sizes="(max-width: 640px) 180px, 230px"
          className={styles.portraitImg}
        />
      </div>

      <h3 className={styles.name}>{expert.name}</h3>
      <p className={styles.role}>{expert.role}</p>
      <p className={styles.credentials}>{expert.qualification}</p>
    </article>
  );
}
