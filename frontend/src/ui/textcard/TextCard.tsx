"use client";

import React from "react";
import styles from "../styles/MasterclassSections.module.css";

interface TextCardProps {
  title: string;
  text: string;
  tag?: string;
  variant?: "why" | "diff" | "food" | "before";
  className?: string;
}

export default function TextCard({
  title,
  text,
  tag,
  variant = "why",
  className = "",
}: TextCardProps) {
  const variantClass =
    variant === "diff"
      ? styles.diffItem
      : variant === "food"
        ? styles.foodCard
        : variant === "before"
          ? styles.beforeCardClean
          : styles.whyCard;

  const titleClass = variant === "diff" ? styles.diffTitle : styles.whyCardTitle;
  const textClass = variant === "diff" ? styles.diffDesc : styles.whyCardText;

  return (
    <article className={`${variantClass} ${className}`.trim()}>
      {tag ? <span className={styles.foodTag}>{tag}</span> : null}
      <h3 className={titleClass}>{title}</h3>
      <p className={textClass}>{text}</p>
    </article>
  );
}
