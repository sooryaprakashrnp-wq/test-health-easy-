"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Check, Stethoscope, MessageCircle, ArrowUpRight } from "lucide-react";
import styles from "./FAQ.module.css";
import { useLanguage } from "../../context/LanguageContext";

interface FAQProps {
  onRegisterClick?: () => void;
}

export default function FAQ({ onRegisterClick }: FAQProps) {
  const { t, language, isPaid, isConsultation } = useLanguage();
  const faqData = t.faq;

  const replaceMasterclassCopy = (text: string) => {
    if (!isConsultation) return text;
    if (language === "ta") {
      return text
        .replace(/நேரலை வெபினாரில்/g, "நேரடி நிபுணர் ஆலோசனையில்")
        .replace(/இந்த வெபினார்/g, "இந்த நிபுணர் ஆலோசனை")
        .replace(/வெபினார்/g, "நிபுணர் ஆலோசனை")
        .replace(/நேரலை மாஸ்டர்கிளாஸ்/g, "நேரடி நிபுணர் ஆலோசனை")
        .replace(/மாஸ்டர்கிளாஸ்/g, "நிபுணர் ஆலோசனை");
    }
    return text
      .replace(/\bLive Masterclass\b/gi, "Expert Consultation")
      .replace(/\bthis masterclass\b/gi, "this expert consultation")
      .replace(/\bthe Masterclass\b/gi, "the Expert Consultation")
      .replace(/\bMasterclass\b/g, "Expert Consultation")
      .replace(/\bmasterclass\b/g, "expert consultation");
  };

  const baseItems = isConsultation
    ? faqData.items.filter((item) => item.id !== "faq-6")
    : isPaid
      ? faqData.items
      : faqData.items.filter((item) => item.id !== "faq-2");

  const filteredItems = isConsultation
    ? baseItems.map((item) => {
        if (item.id === "faq-2") {
          return language === "ta"
            ? {
                ...item,
                question: "இந்த நிபுணர் ஆலோசனை கட்டணம் உண்மையிலேயே ₹99 மட்டுமேதானா?",
                answer:
                  "ஆம், இந்த நேரடி 1-on-1 HealthEazy நிபுணர் ஆலோசனை கட்டணம் ₹99 மட்டுமே (வழக்கமான மதிப்பு ₹499). இன்றே முன்பதிவு செய்து எங்கள் HealthEazy நிபுணர் குழுவின் தனிப்பயனாக்கப்பட்ட வழிகாட்டுதலைப் பெறுங்கள்.",
                highlightPoints: [
                  "₹499 மதிப்புள்ள 1-on-1 HealthEazy நிபுணர் ஆலோசனை வெறும் ₹99 மட்டுமே",
                  "உங்கள் உடல்நிலைக்கு ஏற்ப தனிப்பயனாக்கப்பட்ட HealthEazy நிபுணர் வழிகாட்டல்",
                  "முன்பதிவு செய்தவுடன் WhatsApp மூலம் அடுத்தகட்ட விவரங்கள் அனுப்பப்படும்",
                ],
              }
            : {
                ...item,
                question: "Is this expert consultation really only ₹99?",
                answer:
                  "Yes, this 1-on-1 HealthEazy expert consultation is priced at just ₹99 (regularly ₹499). Book your direct consultation today and get personalized guidance from our HealthEazy expert team.",
                highlightPoints: [
                  "₹499 worth 1-on-1 HealthEazy expert consultation for just ₹99",
                  "Personalized HealthEazy expert guidance tailored to your readings",
                  "Consultation scheduling & updates sent directly to your WhatsApp",
                ],
              };
        }
        return {
          ...item,
          question: replaceMasterclassCopy(item.question),
          answer: replaceMasterclassCopy(item.answer),
          highlightPoints: item.highlightPoints?.map(replaceMasterclassCopy),
        };
      })
    : baseItems;

  const displaySubtitle = isConsultation
    ? (language === "ta"
        ? "சர்க்கரை நோய் மீட்பு, எங்களின் மருத்துவ முறை மற்றும் ₹99 நேரடி நிபுணர் ஆலோசனை பற்றிய உங்கள் அனைத்து சந்தேகங்களுக்கும் மருத்துவர்களின் நேரடி அறிவியல் விளக்கம்."
        : "Got questions about diabetes remission, our clinical framework, or the ₹99 Direct Expert Consultation? Find clear, evidence-based answers below.")
    : isPaid
      ? faqData.subtitle
      : faqData.subtitle
          .replace(/₹99\s*/g, "")
          .replace(/the\s+Live Masterclass/i, "the FREE Live Masterclass")
          .replace(/நேரலை மாஸ்டர்கிளாஸ்/, "இலவச நேரலை மாஸ்டர்கிளாஸ்");

  // ── Open / Active FAQ Accordion State (First item open by default) ──
  const [openIds, setOpenIds] = useState<Set<string>>(new Set(["faq-1"]));
  const containerRef = useRef<HTMLDivElement | null>(null);

  const toggleFAQ = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const openWhatsApp = () => {
    const defaultMsg = isConsultation
      ? language === "ta"
        ? "வணக்கம், HealthEazy நிபுணர் ஆலோசனை பற்றி மேலும் விவரங்கள் அறிய விரும்புகிறேன்."
        : "Hello, I would like to know more details regarding the HealthEazy Expert Consultation."
      : language === "ta"
        ? "வணக்கம், HealthEazy சர்க்கரை நோய் மாஸ்டர்கிளாஸ் பற்றி மேலும் விவரங்கள் அறிய விரும்புகிறேன்."
        : "Hello, I would like to know more details regarding the HealthEazy Diabetes Remission Masterclass.";
    window.open(
      `https://wa.me/918056653254?text=${encodeURIComponent(defaultMsg)}`,
      "_blank"
    );
  };

  return (
    <section className={styles.faqSection} id="faq" ref={containerRef}>
      {/* ── Minimal Soft Ambient Glow ── */}
      <div className={styles.ambientGlowLeft} />
      <div className={styles.ambientGlowRight} />

      <div className={styles.faqContainer}>
        {/* ══════════════════════════════════════════════════════
           LEFT COLUMN — Sticky Header & Context
           ══════════════════════════════════════════════════════ */}
        <aside className={styles.leftRail}>
          <div className={styles.stickyContent}>
            {/* Tagline Badge */}
            <div className={styles.taglineBadge}>
              <span className={styles.taglineDot} />
              <span>{faqData.badge}</span>
            </div>

            {/* Main Headline */}
            <h2 className={styles.mainTitle}>
              <span>{faqData.title}</span>{" "}
              <span className={styles.titleHighlight}>
                {faqData.titleHighlight}
                <span className={styles.titleUnderline} />
              </span>
            </h2>

            {/* Subtitle */}
            <p className={styles.subtitle}>{displaySubtitle}</p>

            {/* Subtle WhatsApp Direct Query Link */}
            <button
              type="button"
              onClick={openWhatsApp}
              className={styles.directQueryLink}
              aria-label="Ask questions on WhatsApp"
            >
              <div className={styles.queryLinkIcon}>
                <MessageCircle size={15} />
              </div>
              <div className={styles.queryLinkTextGroup}>
                <span className={styles.queryLinkTitle}>
                  {language === "ta"
                    ? "வேறு சந்தேகங்கள் உள்ளதா?"
                    : "Have more specific questions?"}
                </span>
                <span className={styles.queryLinkSub}>
                  {language === "ta"
                    ? "மருத்துவக் குழுவிடம் கேட்கவும்"
                    : "Chat directly with our Clinical Team"}
                </span>
              </div>
              <ArrowUpRight size={16} className={styles.queryArrow} />
            </button>
          </div>
        </aside>

        {/* ══════════════════════════════════════════════════════
           RIGHT COLUMN — Accordion Questions & Answers
           ══════════════════════════════════════════════════════ */}
        <main className={styles.rightRail}>
          <div className={styles.accordionList}>
            {filteredItems.map((item, index) => {
              const isOpen = openIds.has(item.id);
              const itemNumber = (index + 1).toString().padStart(2, "0");

              return (
                <motion.div
                  key={item.id}
                  className={`${styles.accordionCard} ${
                    isOpen ? styles.cardOpen : ""
                  }`}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.28, delay: index * 0.03 }}
                >
                  {/* Accordion Header Button */}
                  <button
                    type="button"
                    onClick={() => toggleFAQ(item.id)}
                    className={styles.accordionHeader}
                    aria-expanded={isOpen}
                  >
                    <div className={styles.headerLeft}>
                      <span className={styles.indexNumber}>{itemNumber}</span>
                      <div className={styles.headerTextGroup}>
                        <h3 className={styles.questionText}>
                          {item.question}
                        </h3>
                      </div>
                    </div>

                    <div
                      className={`${styles.chevronWrapper} ${
                        isOpen ? styles.chevronOpen : ""
                      }`}
                    >
                      <ChevronDown size={18} />
                    </div>
                  </button>

                  {/* Expandable Accordion Body */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key={`content-${item.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          height: {
                            duration: 0.3,
                            ease: [0.16, 1, 0.3, 1],
                          },
                          opacity: { duration: 0.2 },
                        }}
                        className={styles.accordionContentWrapper}
                      >
                        <div className={styles.accordionBody}>
                          {/* Answer Text */}
                          <p className={styles.answerText}>{item.answer}</p>

                          {/* Highlight Points Checklist */}
                          {item.highlightPoints &&
                            item.highlightPoints.length > 0 && (
                              <div className={styles.pointsContainer}>
                                {item.highlightPoints.map((point, pIdx) => (
                                  <div
                                    key={pIdx}
                                    className={styles.pointRow}
                                  >
                                    <span className={styles.checkCircle}>
                                      <Check size={11} strokeWidth={3.5} />
                                    </span>
                                    <span className={styles.pointText}>
                                      {point}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            )}

                          {/* Clinical Advisory / Doctor Note */}
                          {item.doctorNote && (
                            <div className={styles.doctorNoteCard}>
                              <div className={styles.doctorNoteHeader}>
                                <Stethoscope
                                  size={14}
                                  className={styles.doctorNoteIcon}
                                />
                                <span>Clinical Advisory</span>
                              </div>
                              <p className={styles.doctorNoteText}>
                                {item.doctorNote}
                              </p>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </main>
      </div>
    </section>
  );
}
