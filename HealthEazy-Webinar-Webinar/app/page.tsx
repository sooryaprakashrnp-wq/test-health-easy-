"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { useLanguage } from "./context/LanguageContext";
import { MASTERCLASS_CONTENT } from "./lib/config/masterclassContent";
import { FEATURE_FLAGS } from "./lib/config/features";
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
