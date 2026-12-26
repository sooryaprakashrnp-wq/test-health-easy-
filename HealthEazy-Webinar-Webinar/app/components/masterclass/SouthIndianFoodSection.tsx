"use client";

import React from "react";
import type { MasterclassLang } from "../../lib/masterclassContent";
import styles from "./HealthEazySections.module.css";

interface SouthIndianFoodSectionProps {
  lang: MasterclassLang;
}

export default function SouthIndianFoodSection({
  lang,
}: SouthIndianFoodSectionProps) {
  const isTa = lang === "ta";

  const cards = isTa
    ? [
        {
          tag: "காலை உணவு",
          title: "இட்லி / தோசை சேர்க்கைகள்",
          text: "காய்கறி & பருப்பு நிறைந்த சாம்பார், புரதம் (முட்டை/தயிர்/சுண்டல்) ஆகியவற்றுடன் அளவான இட்லி அல்லது தோசை சேர்த்துச் சாப்பிடும் வழிகளைக் கற்றுக்கொள்ளுங்கள்.",
        },
        {
          tag: "மதிய உணவு",
          title: "சாதத்தின் அளவு மேலாண்மை",
          text: "சாதத்தை முற்றிலுமாகத் தவிர்க்காமல், தட்டின் ஒரு பகுதியில் மட்டும் சாதத்தை வைத்து காய்கறிகளுக்கும் புரதத்திற்கும் முன்னுரிமை அளிப்பது எப்படி என்பதை அறியுங்கள்.",
        },
        {
          tag: "புரதம்",
          title: "சைவ புரத ஆதாரங்கள்",
          text: "பருப்பு வகைகள், கொண்டைக்கடலை, பாசிப்பயறு, பன்னீர், தயிர் மற்றும் சோயா போன்ற எளிதாகக் கிடைக்கும் சைவ புரதங்களை உணவில் சேர்க்கும் முறைகள்.",
        },
        {
          tag: "நார்ச்சத்து",
          title: "நார்ச்சத்து நிறைந்த உணவுகள்",
          text: "கீரை வகைகள், பொரியல், வெள்ளரிக்காய், அவரைக்காய் மற்றும் முழுத் தானியங்கள் செரிமானத்தை மெதுவாக்கி சர்க்கரை அளவைச் சமநிலைப்படுத்த உதவும்.",
        },
        {
          tag: "நேர அட்டவணை",
          title: "சரியான உணவு நேரங்கள்",
          text: "தூங்குவதற்கு 2–3 மணி நேரத்திற்கு முன் இரவு உணவை முடிப்பதும், சீரான இடைவெளியில் சாப்பிடுவதும் இரத்த சர்க்கரையைப் பராமரிக்க உதவும்.",
        },
      ]
    : [
        {
          tag: "Breakfast",
          title: "Idli / Dosa Combinations",
          text: "Learn how pairing modest portions of idli or dosa with dal-rich sambar, vegetables, and protein helps soften post-meal glucose rises.",
        },
        {
          tag: "Portions",
          title: "Smart Rice Portions",
          text: "Understand practical plate balancing so you can enjoy familiar rice meals while prioritizing vegetables and protein first.",
        },
        {
          tag: "Protein",
          title: "Vegetarian Protein Options",
          text: "Simple everyday sources like dal, sundal, moong, chana, curd, paneer, and sprouts to keep meals more filling and balanced.",
        },
        {
          tag: "Fibre",
          title: "Fibre-Rich Local Foods",
          text: "Greens (keerai), poriyal, beans, cucumber, and whole grains help slow carbohydrate absorption and support steadier energy.",
        },
        {
          tag: "Timing",
          title: "Consistent Meal Timing",
          text: "Spacing meals thoughtfully and finishing dinner 2–3 hours before sleep supports steadier overnight and morning readings.",
        },
      ];

  return (
    <section className={styles.sectionMint} id="food-education">
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.eyebrow}>
            {isTa ? "தென்னிந்திய உணவுக் கல்வி" : "South Indian Food Education"}
          </span>
          <h2 className={styles.heading}>
            {isTa
              ? "உங்களுக்குப் பிடித்த உணவுகளைச் சரியான புரிதலுடன் அனுபவியுங்கள்."
              : "Enjoy Your Favourite Foods With Better Understanding."}
          </h2>
        </div>

        <div className={styles.foodGrid}>
          {cards.map((card) => (
            <article key={card.title} className={styles.foodCard}>
              <span className={styles.foodTag}>{card.tag}</span>
              <h3 className={styles.whyCardTitle}>{card.title}</h3>
              <p className={styles.whyCardText}>{card.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
