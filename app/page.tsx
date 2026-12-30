"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { useLanguage } from "../frontend/src/context/LanguageContext";
import { MASTERCLASS_CONTENT } from "../frontend/src/config/masterclassContent";
import { FEATURE_FLAGS } from "../frontend/src/config/features";
import MasterclassHero from "../frontend/src/ui/masterclasshero/MasterclassHero";
import styles from "../frontend/src/ui/styles/Masterclass.module.css";

const WhyJoinSection = dynamic(
  () => import("../frontend/src/ui/whyjoinsection/WhyJoinSection")
);
const WhatMakesDifferentSection = dynamic(
  () => import("../frontend/src/ui/whatmakesdifferentsection/WhatMakesDifferentSection")
);
const DiabetesQuizSection = dynamic(
  () => import("../frontend/src/ui/diabetesquizsection/DiabetesQuizSection")
);
const SouthIndianFoodSection = dynamic(
  () => import("../frontend/src/ui/southindianfoodsection/SouthIndianFoodSection")
);
const OutcomesSection = dynamic(
  () => import("../frontend/src/ui/outcomessection/OutcomesSection")
);
const SyllabusSection = dynamic(
  () => import("../frontend/src/ui/syllabussection/SyllabusSection")
);
const BonusAssetsSection = dynamic(
  () => import("../frontend/src/ui/bonusassetssection/BonusAssetsSection")
);
const ExpertTeamSection = dynamic(
  () => import("../frontend/src/ui/expertteamsection/ExpertTeamSection")
);
const TestimonialsSection = dynamic(
  () => import("../frontend/src/ui/testimonialssection/TestimonialsSection")
);
const BeforeYouJoinSection = dynamic(
  () => import("../frontend/src/ui/beforeyoujoinsection/BeforeYouJoinSection")
);
const FinalCtaSection = dynamic(
  () => import("../frontend/src/ui/finalctasection/FinalCtaSection")
);
const MasterclassFooter = dynamic(
  () => import("../frontend/src/ui/masterclassfooter/MasterclassFooter")
);
const FloatingCountdownBar = dynamic(
  () => import("../frontend/src/ui/floatingcountdownbar/FloatingCountdownBar")
);
const MasterclassModal = dynamic(
  () => import("../frontend/src/ui/masterclassmodal/MasterclassModal"),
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
