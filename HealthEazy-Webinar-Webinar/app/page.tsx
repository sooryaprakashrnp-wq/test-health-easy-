"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { useLanguage } from "./context/LanguageContext";
import { MASTERCLASS_CONTENT } from "./lib/masterclassContent";
import MasterclassHero from "./components/masterclass/MasterclassHero";
import styles from "./components/masterclass/masterclass.module.css";

const WhyJoinSection = dynamic(
  () => import("./components/masterclass/WhyJoinSection")
);
const WhatMakesDifferentSection = dynamic(
  () => import("./components/masterclass/WhatMakesDifferentSection")
);
const DiabetesQuizSection = dynamic(
  () => import("./components/masterclass/DiabetesQuizSection")
);
const SouthIndianFoodSection = dynamic(
  () => import("./components/masterclass/SouthIndianFoodSection")
);
const OutcomesSection = dynamic(
  () => import("./components/masterclass/OutcomesSection")
);
const SyllabusSection = dynamic(
  () => import("./components/masterclass/SyllabusSection")
);
const BonusAssetsSection = dynamic(
  () => import("./components/masterclass/BonusAssetsSection")
);
const ExpertTeamSection = dynamic(
  () => import("./components/masterclass/ExpertTeamSection")
);
const TestimonialsSection = dynamic(
  () => import("./components/masterclass/TestimonialsSection")
);
const BeforeYouJoinSection = dynamic(
  () => import("./components/masterclass/BeforeYouJoinSection")
);
const FinalCtaSection = dynamic(
  () => import("./components/masterclass/FinalCtaSection")
);
const MasterclassFooter = dynamic(
  () => import("./components/masterclass/MasterclassFooter")
);
const FloatingCountdownBar = dynamic(
  () => import("./components/masterclass/FloatingCountdownBar")
);
const MasterclassModal = dynamic(
  () => import("./components/masterclass/MasterclassModal"),
  { ssr: false }
);

export default function Home() {
  const { language, toggleLanguage } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const lang = language === "en" ? "en" : "ta";
  const copy = MASTERCLASS_CONTENT[lang];

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <main className={styles.page} data-lang={lang}>
      <MasterclassHero
        nav={copy.nav}
        hero={copy.hero}
        lang={lang}
        onToggleLanguage={toggleLanguage}
        onRegisterClick={openModal}
      />

      <WhyJoinSection lang={lang} />
      <WhatMakesDifferentSection lang={lang} />
      <DiabetesQuizSection lang={lang} onRegisterClick={openModal} />
      <SouthIndianFoodSection lang={lang} />
      <OutcomesSection copy={copy.outcomes} onRegisterClick={openModal} />
      <SyllabusSection copy={copy.syllabus} />
      <BonusAssetsSection copy={copy.bonuses} />
      <ExpertTeamSection copy={copy.experts} lang={lang} />
      <TestimonialsSection copy={copy.testimonials} />
      <BeforeYouJoinSection copy={copy.beforeJoin} />
      <FinalCtaSection copy={copy.finalCta} onRegisterClick={openModal} />
      <MasterclassFooter copy={copy.footer} />

      <FloatingCountdownBar lang={lang} onRegisterClick={openModal} />

      {isModalOpen ? (
        <MasterclassModal
          isOpen={isModalOpen}
          onClose={closeModal}
          copy={copy.modal}
          lang={lang}
        />
      ) : null}
    </main>
  );
}
