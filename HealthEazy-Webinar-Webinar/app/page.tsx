"use client";

import React, { useState } from "react";
import { useLanguage } from "./context/LanguageContext";
import { MASTERCLASS_CONTENT } from "./lib/masterclassContent";
import MasterclassHero from "./components/masterclass/MasterclassHero";
import WhyJoinSection from "./components/masterclass/WhyJoinSection";
import WhatMakesDifferentSection from "./components/masterclass/WhatMakesDifferentSection";
import DiabetesQuizSection from "./components/masterclass/DiabetesQuizSection";
import SouthIndianFoodSection from "./components/masterclass/SouthIndianFoodSection";
import OutcomesSection from "./components/masterclass/OutcomesSection";
import SyllabusSection from "./components/masterclass/SyllabusSection";
import BonusAssetsSection from "./components/masterclass/BonusAssetsSection";
import ExpertTeamSection from "./components/masterclass/ExpertTeamSection";
import TestimonialsSection from "./components/masterclass/TestimonialsSection";
import BeforeYouJoinSection from "./components/masterclass/BeforeYouJoinSection";
import FinalCtaSection from "./components/masterclass/FinalCtaSection";
import MasterclassFooter from "./components/masterclass/MasterclassFooter";
import FloatingCountdownBar from "./components/masterclass/FloatingCountdownBar";
import MasterclassModal from "./components/masterclass/MasterclassModal";
import styles from "./components/masterclass/masterclass.module.css";

export default function Home() {
  const { language, toggleLanguage } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const lang = language === "en" ? "en" : "ta";
  const copy = MASTERCLASS_CONTENT[lang];

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <main className={styles.page} data-lang={lang}>
      {/* 1. HealthEazy Premium Sticky Navbar + Split-Screen Hero + Countdown Bar */}
      <MasterclassHero
        nav={copy.nav}
        hero={copy.hero}
        lang={lang}
        onToggleLanguage={toggleLanguage}
        onRegisterClick={openModal}
      />

      {/* 2. Why Join HealthEazy? */}
      <WhyJoinSection lang={lang} />

      {/* 3. What Makes HealthEazy Different? */}
      <WhatMakesDifferentSection lang={lang} />

      {/* 4. Interactive Diabetes Awareness Quiz */}
      <DiabetesQuizSection lang={lang} onRegisterClick={openModal} />

      {/* 5. South Indian Food Education */}
      <SouthIndianFoodSection lang={lang} />

      {/* 6. Webinar Outcomes */}
      <OutcomesSection copy={copy.outcomes} onRegisterClick={openModal} />

      {/* 4. Syllabus (5 steps) */}
      <SyllabusSection copy={copy.syllabus} />

      {/* 5. Bonus Assets */}
      <BonusAssetsSection copy={copy.bonuses} />

      {/* 9. Expert Team */}
      <ExpertTeamSection copy={copy.experts} lang={lang} />

      {/* 7. Testimonials & Proof */}
      <TestimonialsSection copy={copy.testimonials} />

      {/* 8. Before You Join */}
      <BeforeYouJoinSection copy={copy.beforeJoin} />

      {/* 9. Final CTA (.hero-band--teal) */}
      <FinalCtaSection copy={copy.finalCta} onRegisterClick={openModal} />

      {/* 10. Footer */}
      <MasterclassFooter copy={copy.footer} />

      {/* Floating / Sticky Countdown Timer Bar */}
      <FloatingCountdownBar lang={lang} onRegisterClick={openModal} />

      {/* Registration Popup */}
      <MasterclassModal
        isOpen={isModalOpen}
        onClose={closeModal}
        copy={copy.modal}
        lang={lang}
      />
    </main>
  );
}
