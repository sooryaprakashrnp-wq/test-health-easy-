"use client";

import React from "react";
import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import type { QuizQuestion } from "../data/quizData";
import styles from "../styles/MasterclassSections.module.css";

interface QuizQuestionCardProps {
  isTa: boolean;
  question: QuizQuestion;
  currentIndex: number;
  totalQuestions: number;
  score: number;
  selectedIndex: number | null;
  onSelect: (idx: number) => void;
  onNext: () => void;
}

export default function QuizQuestionCard({
  isTa,
  question,
  currentIndex,
  totalQuestions,
  score,
  selectedIndex,
  onSelect,
  onNext,
}: QuizQuestionCardProps) {
  const isAnswered = selectedIndex !== null;
  const progressPct = ((currentIndex + (isAnswered ? 1 : 0)) / totalQuestions) * 100;

  return (
    <div>
      <div className={styles.quizMetaRow}>
        <span className={styles.quizProgressText}>
          {isTa
            ? `கேள்வி ${currentIndex + 1} / ${totalQuestions}`
            : `Question ${currentIndex + 1} of ${totalQuestions}`}
        </span>
        <span className={styles.quizScoreBadge}>
          {isTa ? `மதிப்பெண்: ${score}` : `Score: ${score}`}
        </span>
      </div>

      <div className={styles.quizProgressBar} aria-hidden="true">
        <div
          className={styles.quizProgressFill}
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <h3 className={styles.quizQuestion}>{question.question}</h3>

      <div className={styles.quizOptions}>
        {question.options.map((opt, idx) => {
          const isCorrect = idx === question.correctIndex;
          const isChosen = idx === selectedIndex;

          let cls = styles.quizOption;
          if (isAnswered) {
            if (isCorrect) cls += ` ${styles.quizOptionCorrect}`;
            else if (isChosen) cls += ` ${styles.quizOptionWrong}`;
            else cls += ` ${styles.quizOptionDim}`;
          }

          return (
            <button
              key={opt}
              type="button"
              className={cls}
              disabled={isAnswered}
              onClick={() => onSelect(idx)}
            >
              <span>{opt}</span>
              {isAnswered && isCorrect ? (
                <CheckCircle2 size={18} color="#1e40af" aria-hidden="true" />
              ) : null}
              {isAnswered && isChosen && !isCorrect ? (
                <XCircle size={18} color="#DC2626" aria-hidden="true" />
              ) : null}
            </button>
          );
        })}
      </div>

      {isAnswered ? (
        <>
          <div className={styles.quizFeedback} role="status">
            <strong>
              {selectedIndex === question.correctIndex
                ? isTa
                  ? "சரியான பதில்! "
                  : "Correct! "
                : isTa
                  ? "கவனிக்க வேண்டிய தகவல்: "
                  : "Good to know: "}
            </strong>
            {question.explanation}
          </div>
          <div className={styles.quizActions}>
            <button
              type="button"
              onClick={onNext}
              className={styles.quizPrimaryBtn}
            >
              <span>
                {currentIndex + 1 < totalQuestions
                  ? isTa
                    ? "அடுத்த கேள்வி"
                    : "Next Question"
                  : isTa
                    ? "முடிவைப் பார்க்க"
                    : "See Results"}
              </span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </>
      ) : null}
    </div>
  );
}
