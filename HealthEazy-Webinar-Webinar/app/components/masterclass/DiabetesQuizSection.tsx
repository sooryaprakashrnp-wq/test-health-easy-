"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import type { MasterclassLang } from "../../lib/masterclassContent";
import styles from "./HealthEazySections.module.css";

interface DiabetesQuizSectionProps {
  lang: MasterclassLang;
  onRegisterClick: () => void;
}

interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export default function DiabetesQuizSection({
  lang,
  onRegisterClick,
}: DiabetesQuizSectionProps) {
  const isTa = lang === "ta";

  const questions: QuizQuestion[] = isTa
    ? [
        {
          question: "1. இரத்த சர்க்கரையைக் கண்காணிக்க 3 மாத சராசரி அளவாகக் கருதப்படும் பரிசோதனை எது?",
          options: ["HbA1c பரிசோதனை", "கொலஸ்ட்ரால் பரிசோதனை", "இரத்த அழுத்த அளவு", "வைட்டமின் D"],
          correctIndex: 0,
          explanation: "HbA1c பரிசோதனை கடந்த 2–3 மாதங்களின் சராசரி இரத்த சர்க்கரை அளவைக் காட்டுகிறது.",
        },
        {
          question: "2. இட்லி அல்லது தோசை சாப்பிடும்போது சர்க்கரை ஏற்றத்தைக் குறைக்க எது உதவும்?",
          options: ["வெறும் சட்னியுடன் அதிக இட்லி", "புரதம் & நார்ச்சத்து சேர்த்து அளவான இட்லி", "இனிப்பு காபியுடன் சாப்பிடுவது", "காலை உணவைத் தவிர்ப்பது"],
          correctIndex: 1,
          explanation: "பருப்பு சாம்பார், முட்டை, தயிர் அல்லது காய்கறிகளுடன் அளவான கார்போஹைட்ரேட் சேர்ப்பது சர்க்கரை அளவு சீராக இருக்க உதவுகிறது.",
        },
        {
          question: "3. உணவுக்குப் பிறகு 10–15 நிமிடங்கள் மெதுவாக நடப்பது எவ்வாறு உதவுகிறது?",
          options: ["எந்தப் பலனும் இல்லை", "உணவுக்குப் பிந்தைய சர்க்கரை உயர்வைக் குறைக்க உதவும்", "சர்க்கரையை உடனே ஆபத்தாகக் குறைக்கும்", "செரிமானத்தை நிறுத்தும்"],
          correctIndex: 1,
          explanation: "உணவுக்குப் பிந்தைய லேசான நடைப்பயிற்சி, தசைகள் குளுக்கோஸைப் பயன்படுத்த உதவுகிறது.",
        },
        {
          question: "4. தூக்கக் குறைவு மற்றும் மன அழுத்தம் இரத்த சர்க்கரையை பாதிக்குமா?",
          options: ["இல்லை, உணவு மட்டுமே காரணம்", "ஆம், ஹார்மோன்கள் மூலம் சர்க்கரையை உயர்த்தலாம்", "காலை நேரத்தில் மட்டுமே", "தூக்கம் அவசியமில்லை"],
          correctIndex: 1,
          explanation: "மன அழுத்தம் மற்றும் தூக்கக் குறைவு கார்டிசோல் ஹார்மோனை அதிகரித்து, இரத்த சர்க்கரையை உயர்த்தக் கூடும்.",
        },
        {
          question: "5. ஆரோக்கியமான பழக்கங்களைத் தொடங்கும்போது மருத்துவர் பரிந்துரைத்த மருந்துகளை என்ன செய்ய வேண்டும்?",
          options: ["உடனே நிறுத்த வேண்டும்", "பாதியாகக் குறைக்க வேண்டும்", "மருத்துவர் ஆலோசனையின்றி மாற்றக் கூடாது", "வாரத்திற்கு ஒருமுறை மட்டும்"],
          correctIndex: 2,
          explanation: "மருத்துவரின் நேரடி மதிப்பீடு மற்றும் ஆலோசனையின்றி எந்த மருந்தையும் நிறுத்தவோ மாற்றவோ கூடாது.",
        },
      ]
    : [
        {
          question: "1. Which lab test reflects your average blood sugar level over the past 2–3 months?",
          options: ["HbA1c test", "Cholesterol panel", "Blood pressure reading", "Vitamin D test"],
          correctIndex: 0,
          explanation: "The HbA1c test measures average blood glucose levels over roughly the previous 2–3 months.",
        },
        {
          question: "2. What helps reduce a sharp glucose spike when eating idli or dosa?",
          options: [
            "Eating more idlis with plain chutney",
            "Pairing modest portions with protein & fibre",
            "Having sweet coffee alongside",
            "Skipping breakfast entirely",
          ],
          correctIndex: 1,
          explanation: "Pairing moderate portions with dal-rich sambar, vegetables, eggs, or curd helps slow carbohydrate absorption.",
        },
        {
          question: "3. How can a gentle 10–15 minute walk after a meal help?",
          options: [
            "It has no effect on glucose",
            "It helps lower post-meal blood sugar rises",
            "It immediately causes dangerous lows",
            "It stops digestion completely",
          ],
          correctIndex: 1,
          explanation: "Light post-meal movement helps working muscles use circulating glucose more efficiently.",
        },
        {
          question: "4. Can poor sleep and chronic stress affect blood sugar levels?",
          options: [
            "No, only food affects glucose",
            "Yes, stress hormones can raise blood sugar",
            "Only during childhood",
            "Sleep has zero impact on metabolism",
          ],
          correctIndex: 1,
          explanation: "Stress hormones like cortisol and poor sleep can reduce insulin sensitivity and elevate readings.",
        },
        {
          question: "5. What should you do with prescribed diabetes medication when adopting healthier habits?",
          options: [
            "Stop taking it immediately",
            "Cut the dose in half on your own",
            "Never change it without your doctor's guidance",
            "Take it only once a week",
          ],
          correctIndex: 2,
          explanation: "Always continue prescribed medications as directed and consult your doctor before making any changes.",
        },
      ];

  const [started, setStarted] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = questions[currentIdx];

  const handleSelect = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === current.correctIndex) {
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

  const progressPct = ((currentIdx + (selected !== null ? 1 : 0)) / questions.length) * 100;

  return (
    <section className={styles.sectionLight} id="quiz">
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.eyebrow}>
            {isTa ? "ஊடாடும் விழிப்புணர்வு வினாடி வினா" : "Interactive Quiz"}
          </span>
          <h2 className={styles.heading}>
            {isTa
              ? "சர்க்கரை நோய் பற்றி உங்களுக்கு எவ்வளவு தெரியும்?"
              : "How Much Do You Know About Diabetes?"}
          </h2>
          <p className={styles.subheading}>
            {isTa
              ? "5 எளிய விழிப்புணர்வு கேள்விகளுக்குப் பதிலளியுங்கள்."
              : "Answer 5 quick awareness questions."}
          </p>
        </div>

        <div className={styles.quizShell}>
          {!started ? (
            <div className={styles.quizIntro}>
              <h3 className={styles.quizResultTitle}>
                {isTa
                  ? "60 விநாடிகளில் உங்கள் அறிவைச் சோதிக்கவும்"
                  : "Test Your Everyday Diabetes Awareness in 60 Seconds"}
              </h3>
              <p className={styles.subheading}>
                {isTa
                  ? "இது கல்வி விழிப்புணர்வுக்கானது மட்டுமே; மருத்துவப் பரிசோதனைக்கு மாற்றானது அல்ல."
                  : "For educational awareness only — not a medical diagnosis."}
              </p>
              <div className={styles.quizActions}>
                <button
                  type="button"
                  onClick={() => setStarted(true)}
                  className={styles.quizPrimaryBtn}
                >
                  <span>{isTa ? "உங்கள் அறிவைச் சோதிக்கவும்" : "Test Your Knowledge"}</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : finished ? (
            <div className={styles.quizIntro}>
              <span className={styles.quizScoreBadge}>
                {isTa
                  ? `மதிப்பெண்: ${score} / ${questions.length}`
                  : `Your Score: ${score} / ${questions.length}`}
              </span>
              <h3 className={styles.quizResultTitle}>
                {score >= 4
                  ? isTa
                    ? "சிறப்பான விழிப்புணர்வு! மேலும் ஆழமாகக் கற்றுக்கொள்ளுங்கள்."
                    : "Great awareness! Take it even further live."
                  : isTa
                    ? "நல்ல தொடக்கம்! நேரலை மாஸ்டர்கிளாஸில் தெளிவாகக் கற்றுக்கொள்ளுங்கள்."
                    : "Great start! Join the live masterclass for full clarity."}
              </h3>
              <p className={styles.subheading}>
                {isTa
                  ? "இலவச நேரலை மாஸ்டர்கிளாஸில் தென்னிந்திய உணவு, பழக்கவழக்கம் மற்றும் கண்காணிப்பு பற்றி விரிவாக அறிந்து கொள்ளுங்கள்."
                  : "Join Dr. Praveen Raj live for practical South Indian meal guidance, habits, and interactive Q&A."}
              </p>
              <div className={styles.quizActions}>
                <button
                  type="button"
                  onClick={onRegisterClick}
                  className={styles.quizPrimaryBtn}
                >
                  <span>{isTa ? "இலவசமாகப் பதிவு செய்க" : "Register for FREE"}</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleRestart}
                  className={styles.quizSecondaryBtn}
                >
                  <RotateCcw size={16} aria-hidden="true" />
                  <span>{isTa ? "மீண்டும் முயற்சிக்க" : "Retake Quiz"}</span>
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div className={styles.quizMetaRow}>
                <span className={styles.quizProgressText}>
                  {isTa
                    ? `கேள்வி ${currentIdx + 1} / ${questions.length}`
                    : `Question ${currentIdx + 1} of ${questions.length}`}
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

              <h3 className={styles.quizQuestion}>{current.question}</h3>

              <div className={styles.quizOptions}>
                {current.options.map((opt, idx) => {
                  const isAnswered = selected !== null;
                  const isCorrect = idx === current.correctIndex;
                  const isChosen = idx === selected;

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
                      onClick={() => handleSelect(idx)}
                    >
                      <span>{opt}</span>
                      {isAnswered && isCorrect && (
                        <CheckCircle2 size={18} color="#1e40af" aria-hidden="true" />
                      )}
                      {isAnswered && isChosen && !isCorrect && (
                        <XCircle size={18} color="#DC2626" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>

              {selected !== null && (
                <>
                  <div className={styles.quizFeedback} role="status">
                    <strong>
                      {selected === current.correctIndex
                        ? isTa
                          ? "சரியான பதில்! "
                          : "Correct! "
                        : isTa
                          ? "கவனிக்க வேண்டிய தகவல்: "
                          : "Good to know: "}
                    </strong>
                    {current.explanation}
                  </div>
                  <div className={styles.quizActions}>
                    <button
                      type="button"
                      onClick={handleNext}
                      className={styles.quizPrimaryBtn}
                    >
                      <span>
                        {currentIdx + 1 < questions.length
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
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
