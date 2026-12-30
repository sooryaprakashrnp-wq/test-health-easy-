"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./Hero.module.css";
import { useLanguage, getConsultationCtaText } from "../../context/LanguageContext";
import { trackCTAClick, CTASource } from "../../lib/client/analytics";

interface HeroProps {
    enableSeesawAnimation?: boolean;
    onRegisterClick?: (source?: CTASource) => void;
}



const Hero: React.FC<HeroProps> = ({ enableSeesawAnimation = true, onRegisterClick }) => {
    const { t, language, isConsultation } = useLanguage();
    const ctaButtonLabel = isConsultation ? getConsultationCtaText(language) : t.hero.ctaBtn;
    const containerRef = useRef<HTMLDivElement | null>(null);

    const [cardsRevealed, setCardsRevealed] = useState(false);

    useEffect(() => {
        setCardsRevealed(false);
        const timer = setTimeout(() => {
            setCardsRevealed(true);
        }, 250);
        return () => clearTimeout(timer);
    }, [language]);

    const glucoseConfig = {
        originOffset: { x: -90, y: 70 },
        transformOrigin: "bottom left",
        floatY: [3, -3, 3] as number[],
        floatDuration: 4.6,
        delay: 0.46,
    };

    const worryConfigs = [
        {
            pos: styles.worryCard1,
            accent: "#f59e0b",
            accentBg: "rgba(245,158,11,0.08)",
            originOffset: { x: 90, y: 70 },
            transformOrigin: "bottom right",
            floatY: [-4, 4, -4] as number[],
            floatDuration: 4.8,
            delay: 0.35,
        },
        {
            pos: styles.worryCard2,
            accent: "#3b82f6",
            accentBg: "rgba(59,130,246,0.08)",
            originOffset: { x: 95, y: -35 },
            transformOrigin: "right center",
            floatY: [4, -4, 4] as number[],
            floatDuration: 5.2,
            delay: 0.58,
        },
        {
            pos: styles.worryCard3,
            accent: "#e11d48",
            accentBg: "rgba(225,29,72,0.08)",
            originOffset: { x: -90, y: -70 },
            transformOrigin: "top left",
            floatY: [-3, 3, -3] as number[],
            floatDuration: 4.5,
            delay: 0.72,
        },
    ];

    const worryLabels = language === "ta"
        ? ["சர்க்கரை ஏற்ற இறக்கம்", "சோர்வு & எனர்ஜி குறைவு", "எதிர்கால பாதிப்புகள்"]
        : ["Blood Sugar Spikes", "Fatigue & Energy Slump", "Long-term Complications"];

    const handleCtaClick = () => {
        trackCTAClick("hero cta", ctaButtonLabel || "Register Now", language);
        if (onRegisterClick) {
            onRegisterClick("hero cta");
        } else {
            const targetEl = document.getElementById("masterclass") || document.getElementById("features");
            if (targetEl) {
                const totalOffset = 50;
                const offsetPosition = targetEl.getBoundingClientRect().top + window.pageYOffset - totalOffset;
                window.scrollTo({ top: Math.max(0, offsetPosition), behavior: "smooth" });
            }
            if (typeof window !== "undefined") {
                window.dispatchEvent(new CustomEvent("open-register-modal", { detail: { source: "hero cta" } }));
            }
        }
    };

    return (
        <section className={styles.heroSection} ref={containerRef} id="home">
            {/* Ambient Lighting Orbs — static on mobile via CSS for max GPU speed */}
            <div className={styles.orb1} />
            <div className={styles.orb2} />
            <div className={styles.orb3} />

            <div className={styles.contentWrapper}>

                {/* ═══════════ LEFT CONTENT ═══════════ */}
                <div className={styles.leftContent}>

                    {/* Tagline Badge with Line Break before 'Led' / 'வழிநடத்தும்' */}
                    <div className={styles.taglineBadge}>
                        <span className={styles.taglineDot} />
                        <span className={styles.taglineText}>
                            {language === "ta" ? (
                                <>
                                    <span className={styles.taglineLine}>🇮🇳 இந்தியாவின் முதல் பல்துறை மருத்துவர்கள்</span>
                                    <span className={styles.taglineLine}>வழிநடத்தும் வாழ்க்கைமுறை சர்க்கரை நோய் மீட்பு தளம்</span>
                                </>
                            ) : (
                                <>
                                    <span className={styles.taglineLine}>India&apos;s 1st Leading Multi-Specialist</span>
                                    <span className={styles.taglineLine}>Doctor-Led Lifestyle Remission Platform</span>
                                </>
                            )}
                        </span>
                    </div>

                    {/* Main Headline (Uniform Clean Sizing) */}
                    <h1 className={styles.title}>
                        <span className={styles.titleLine}>
                            {t.hero.seesawTitlePrefix && <span>{t.hero.seesawTitlePrefix} </span>}
                            <motion.span
                                className={styles.seesawWordHighlight}
                                animate={enableSeesawAnimation ? { rotate: [-2.5, 2.5, -2.5] } : { rotate: 0 }}
                                transition={{ duration: 3, repeat: enableSeesawAnimation ? Infinity : 0, ease: "easeInOut" }}
                            >
                                <span className={styles.seesawWordText}>{t.hero.seesawWord}</span>
                                <span className={styles.seesawWordUnderline}>
                                    <span className={styles.seesawUnderlineBar} />
                                    <span className={styles.seesawUnderlineFulcrum} />
                                </span>
                            </motion.span>
                            {t.hero.seesawLine1Suffix && <span> {t.hero.seesawLine1Suffix}</span>}
                        </span>
                        {t.hero.titleRemainingLines?.map((line, idx) => (
                            <span key={`${language}-${idx}`} className={styles.titleLine}>
                                {typeof line === "string" && line.includes("<br") ? (
                                    line.split(/<br\s*\/?>/i).map((chunk, cIdx, arr) => (
                                        <React.Fragment key={cIdx}>
                                            {chunk}
                                            {cIdx < arr.length - 1 && (
                                                <>
                                                    <br className={styles.desktopBr} />
                                                    <span className={styles.mobileSpace}> </span>
                                                </>
                                            )}
                                        </React.Fragment>
                                    ))
                                ) : (
                                    line
                                )}
                            </span>
                        ))}
                    </h1>

                    {/* Description Paragraph (Optimized Compact Size) */}
                    <p className={styles.heroDescription}>
                        {t.hero.description}
                    </p>

                    {/* Key Highlights (Continuous Pill Marquee Loop) */}
                    <div className={styles.highlightsMarqueeContainer}>
                        <div className={styles.marqueeTrack}>
                            {[...t.hero.highlights, ...t.hero.highlights, ...t.hero.highlights, ...t.hero.highlights].map((h, i) => (
                                <div key={i} className={styles.highlightPill}>
                                    <span className={styles.highlightPillCheck}>✓</span>
                                    <span className={styles.highlightPillText}>{h}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* CTA Area & Trust Urgency */}
                    <div className={styles.ctaArea}>
                        <div className={styles.ctaRow}>
                            <motion.button
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.96 }}
                                className={styles.ctaBtn}
                                onClick={handleCtaClick}
                            >
                                <span>{ctaButtonLabel}</span>
                                <span className={styles.ctaHandIcon}>👆</span>
                            </motion.button>
                        </div>

                        {/* Trust & Seats Urgency */}
                        <div className={styles.trustSection}>
                            <div className={styles.ratingRow}>
                                <span className={styles.ratingBadge}>⭐ {t.hero.ratingText}</span>
                            </div>
                            <div className={styles.seatsRow}>
                                <span className={styles.seatsPulseDot} />
                                <span>{t.hero.seatsInfo}</span>
                            </div>
                        </div>
                    </div>

                </div>

                {/* ═══════════ RIGHT VISUAL & CARDS ═══════════ */}
                <div className={styles.rightThoughtSection}>

                    {/* Live Glucose HUD Card */}
                    <motion.div
                        key={`${language}-glucose-hud`}
                        className={styles.glucoseAlertCard}
                        style={{ transformOrigin: glucoseConfig.transformOrigin }}
                        initial={{
                            opacity: 0,
                            scale: 0.8,
                            x: glucoseConfig.originOffset.x,
                            y: glucoseConfig.originOffset.y,
                        }}
                        animate={
                            cardsRevealed
                                ? {
                                    opacity: 1,
                                    scale: 1,
                                    x: 0,
                                    y: glucoseConfig.floatY,
                                    transition: {
                                        y: {
                                            duration: glucoseConfig.floatDuration,
                                            repeat: Infinity,
                                            repeatType: "reverse",
                                            ease: "easeInOut",
                                        },
                                    },
                                }
                                : {
                                    opacity: 1,
                                    scale: 1,
                                    x: 0,
                                    y: 0,
                                    transition: {
                                        duration: 0.5,
                                        delay: glucoseConfig.delay,
                                        ease: [0.16, 1, 0.3, 1],
                                    },
                                }
                        }
                        whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
                    >
                        <div className={styles.glucoseTop}>
                            <span className={styles.liveDot} />
                            <span className={styles.glucoseLabel}>{t.hero.glucoseStatus || "High Spike Alert"}</span>
                        </div>
                        <div className={styles.glucoseBody}>
                            <div className={styles.glucoseMain}>
                                <span className={styles.glucoseEmoji}>🩸</span>
                                <div>
                                    <div className={styles.glucoseNum}>{t.hero.glucoseReading || "248 mg/dL"}</div>
                                    <div className={styles.glucoseSub}>
                                        HbA1c <strong>{t.hero.hba1cReading || "9.2%"}</strong> — <span className={styles.criticalTag}>{t.hero.hba1cStatus || "Critical"}</span>
                                    </div>
                                </div>
                            </div>
                            <div className={styles.ecgWrap}>
                                <svg viewBox="0 0 120 24" className={styles.ecgSvg}>
                                    <path
                                        d="M0 12 L28 12 L34 4 L39 20 L44 2 L49 19 L54 12 L120 12"
                                        stroke="#ef4444"
                                        strokeWidth="2.2"
                                        fill="none"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className={styles.ecgPath}
                                    />
                                </svg>
                            </div>
                        </div>
                    </motion.div>

                    {/* Central Person Visual */}
                    <div className={styles.personColumn}>
                        <div className={styles.personAura} />
                        <div className={styles.personWrapper}>
                            <Image
                                src="/thinking-person.webp"
                                alt="Person struggling with diabetes and high blood sugar"
                                width={580}
                                height={580}
                                sizes="(max-width: 768px) 280px, 580px"
                                className={styles.personImg}
                                priority
                            />
                            <div className={styles.personShadow} />
                        </div>
                    </div>

                    {/* Worry Cards Container */}
                    <div className={styles.worryCardsContainer}>
                        <AnimatePresence>
                            {t.hero.painPoints.map((item, index) => {
                                const cfg = worryConfigs[index] || worryConfigs[0];
                                return (
                                    <motion.div
                                        key={`${language}-wc-${index}`}
                                        className={`${styles.worryCard} ${cfg.pos}`}
                                        style={{ transformOrigin: cfg.transformOrigin }}
                                        initial={{
                                            opacity: 0,
                                            scale: 0.8,
                                            x: cfg.originOffset.x,
                                            y: cfg.originOffset.y,
                                        }}
                                        animate={
                                            cardsRevealed
                                                ? {
                                                    opacity: 1,
                                                    scale: 1,
                                                    x: 0,
                                                    y: cfg.floatY,
                                                    transition: {
                                                        y: {
                                                            duration: cfg.floatDuration,
                                                            repeat: Infinity,
                                                            repeatType: "reverse",
                                                            ease: "easeInOut",
                                                        },
                                                    },
                                                }
                                                : {
                                                    opacity: 1,
                                                    scale: 1,
                                                    x: 0,
                                                    y: 0,
                                                    transition: {
                                                        duration: 0.5,
                                                        delay: cfg.delay,
                                                        ease: [0.16, 1, 0.3, 1],
                                                    },
                                                }
                                        }
                                        exit={{ opacity: 0, scale: 0.8 }}
                                        whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
                                    >
                                        <div className={styles.worryPulse} style={{ background: cfg.accent }} />
                                        <div className={styles.worryIconWrap} style={{ background: cfg.accentBg, borderColor: `${cfg.accent}30` }}>
                                            <span>{item.icon}</span>
                                        </div>
                                        <div className={styles.worryText}>
                                            <span className={styles.worryTag} style={{ color: cfg.accent }}>
                                                ⚠ {worryLabels[index]}
                                            </span>
                                            <p className={styles.worryQuestion}>{item.text}</p>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </AnimatePresence>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default Hero;
