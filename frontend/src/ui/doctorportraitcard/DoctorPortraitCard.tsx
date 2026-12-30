"use client";

import React from "react";
import Image from "next/image";
import styles from "../styles/MasterclassHero.module.css";

interface DoctorPortraitCardProps {
  doctorName: string;
  doctorImage?: string;
  isTa: boolean;
}

export default function DoctorPortraitCard({
  doctorName,
  doctorImage,
  isTa,
}: DoctorPortraitCardProps) {
  return (
    <div className={styles.heroRight}>
      <div className={styles.ringsWrap} aria-hidden="true">
        <div className={styles.ringOuter} />
        <div className={styles.ringMid} />
        <div className={styles.ringInner} />
      </div>

      <div className={styles.doctorStage}>
        <Image
          src={doctorImage || "/dr praveen_2.webp"}
          alt={doctorName}
          fill
          priority
          fetchPriority="high"
          loading="eager"
          quality={70}
          sizes="(max-width: 639px) 260px, (max-width: 979px) 340px, 390px"
          className={styles.doctorImg}
        />
      </div>

      <div className={styles.doctorNameCard}>
        <h2 className={styles.doctorName}>{doctorName}</h2>
        <p className={styles.doctorRole}>
          {isTa
            ? "சர்க்கரை நோய் சிறப்பு மருத்துவர் & நிறுவனர், HealthEazy"
            : "Diabetologist & Founder, HealthEazy"}
        </p>
      </div>
    </div>
  );
}
