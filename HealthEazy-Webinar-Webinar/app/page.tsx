"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { useLanguage } from "./context/LanguageContext";
import { MASTERCLASS_CONTENT } from "./lib/config/masterclassContent";
import { FEATURE_FLAGS } from "./lib/config/features";
import MasterclassHero from "./ui/MasterclassHero";
import styles from "./ui/Masterclass.module.css";

const WhyJoinSection = dynamic(
  () => import("./ui/WhyJoinSection")
);
const WhatMakesDifferentSection = dynamic(
  () => import("./ui/WhatMakesDifferentSection")
);
const DiabetesQuizSection = dynamic(
  () => import("./ui/DiabetesQuizSection")
);
const SouthIndianFoodSection = dynamic(
  () => import("./ui/SouthIndianFoodSection")
);
const OutcomesSection = dynamic(
  () => import("./ui/OutcomesSection")
);
const SyllabusSection = dynamic(
  () => import("./ui/SyllabusSection")
);
const BonusAssetsSection = dynamic(
  () => import("./ui/BonusAssetsSection")
);
const ExpertTeamSection = dynamic(
  () => import("./ui/ExpertTeamSection")
);
const TestimonialsSection = dynamic(
  () => import("./ui/TestimonialsSection")
);
const BeforeYouJoinSection = dynamic(
  () => import("./ui/BeforeYouJoinSection")
);
const FinalCtaSection = dynamic(
  () => import("./ui/FinalCtaSection")
);
const MasterclassFooter = dynamic(
  () => import("./ui/MasterclassFooter")
);
const FloatingCountdownBar = dynamic(
  () => import("./ui/FloatingCountdownBar")
);
const MasterclassModal = dynamic(
  () => import("./ui/MasterclassModal"),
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

      {FEATURE_FLAGS.showWhyJoin ? <WhyJoinSection lang={lang} /> : null}
      {FEATURE_FLAGS.showDifferent ? (
        <WhatMakesDifferentSection lang={lang} />
      ) : null}
      {FEATURE_FLAGS.showQuiz ? (
        <DiabetesQuizSection lang={lang} onRegisterClick={openModal} />
      ) : null}
      {FEATURE_FLAGS.showFoodEducation ? (
        <SouthIndianFoodSection lang={lang} />
      ) : null}
      {FEATURE_FLAGS.showOutcomes ? (
        <OutcomesSection copy={copy.outcomes} onRegisterClick={openModal} />
      ) : null}
      {FEATURE_FLAGS.showSyllabus ? (
        <SyllabusSection copy={copy.syllabus} />
      ) : null}
      {FEATURE_FLAGS.showBonuses ? (
        <BonusAssetsSection copy={copy.bonuses} />
      ) : null}
      {FEATURE_FLAGS.showExperts ? (
        <ExpertTeamSection copy={copy.experts} lang={lang} />
      ) : null}
      {FEATURE_FLAGS.showTestimonials ? (
        <TestimonialsSection copy={copy.testimonials} />
      ) : null}
      {FEATURE_FLAGS.showBeforeJoin ? (
        <BeforeYouJoinSection copy={copy.beforeJoin} />
      ) : null}
      <FinalCtaSection copy={copy.finalCta} onRegisterClick={openModal} />
      <MasterclassFooter copy={copy.footer} />

      {FEATURE_FLAGS.showCountdownBar ? (
        <FloatingCountdownBar lang={lang} onRegisterClick={openModal} />
      ) : null}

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
