"use client";

import React, { useState } from "react";
import type { MasterclassLang } from "../../config/masterclassContent";
import SectionHeader from "../sectionheader/SectionHeader";
import { QUIZ_DATA } from "../data/quizData";
import QuizIntro from "../quizintro/QuizIntro";
import QuizQuestionCard from "../quizquestioncard/QuizQuestionCard";
import QuizResult from "../quizresult/QuizResult";
import styles from "../styles/MasterclassSections.module.css";

interface DiabetesQuizSectionProps {
  lang: MasterclassLang;
  onRegisterClick: () => void;
}

export default function DiabetesQuizSection({
  lang,
  onRegisterClick,
}: DiabetesQuizSectionProps) {
  const isTa = lang === "ta";
  const questions = QUIZ_DATA[lang];

  const [started, setStarted] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const handleSelect = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === questions[currentIdx].correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setStarted(true);
    setCurrentIdx(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <section className={styles.sectionLight} id="quiz">
      <div className={styles.container}>
        <SectionHeader
          eyebrow={
            isTa ? "ஊடாடும் விழிப்புணர்வு வினாடி வினா" : "Interactive Quiz"
          }
          heading={
            isTa
              ? "சர்க்கரை நோய் பற்றி உங்களுக்கு எவ்வளவு தெரியும்?"
              : "How Much Do You Know About Diabetes?"
          }
          subheading={
            isTa
              ? "5 எளிய விழிப்புணர்வு கேள்விகளுக்குப் பதிலளியுங்கள்."
              : "Answer 5 quick awareness questions."
          }
        />

        <div className={styles.quizShell}>
          {!started ? (
            <QuizIntro isTa={isTa} onStart={() => setStarted(true)} />
          ) : finished ? (
            <QuizResult
              isTa={isTa}
              score={score}
              totalQuestions={questions.length}
              onRegisterClick={onRegisterClick}
              onRestart={handleRestart}
            />
          ) : (
            <QuizQuestionCard
              isTa={isTa}
              question={questions[currentIdx]}
              currentIndex={currentIdx}
              totalQuestions={questions.length}
              score={score}
              selectedIndex={selected}
              onSelect={handleSelect}
              onNext={handleNext}
            />
          )}
        </div>
      </div>
    </section>
  );
}
