"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Clock,
  Video,
  Globe,
  Play,
  Volume2,
  VolumeX,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  Flame,
  Zap,
} from "lucide-react";
import styles from "./NextMasterclass.module.css";
import { useLanguage, getConsultationCtaText } from "../../context/LanguageContext";
import { trackEvent } from "../MetaPixel";
import { trackCTAClick, trackDoctorVideoPlay, CTASource } from "../../lib/analytics";
import { usePaidMode } from "../../hooks/usePaidMode";
import { WEBINAR_CONFIG } from "../../webinar.config";
import { generateGoogleCalendarUrl } from "../../lib/calendar";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface NextMasterclassProps {
  targetDate?: string | Date;
  onRegisterClick?: (source?: CTASource) => void;
}

function calculateTimeLeft(targetDateInput?: string | Date | null): TimeLeft {
  if (!targetDateInput) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const target = new Date(targetDateInput).getTime();
  const now = Date.now();
  const diff = target - now;

  if (isNaN(target) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function NextMasterclass({
  targetDate: propTargetDate,
  onRegisterClick,
}: NextMasterclassProps = {}) {
  const { t, language, isConsultation } = useLanguage();
  const IS_PAID = usePaidMode();
  const mc = t.masterclass;
  const ctaButtonText = isConsultation ? getConsultationCtaText(language) : mc.cta.buttonText;

  const targetDateStr: string | Date =
    propTargetDate ||
    mc.meta?.targetDate ||
    WEBINAR_CONFIG.eventStartIST ||
    WEBINAR_CONFIG.eventDateISO;

  // ── 1. Live Countdown Timer State (Auto-calculated from targetDate) ──
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calculateTimeLeft(targetDateStr)
  );

  useEffect(() => {
    const updateTimer = () => {
      setTimeLeft(calculateTimeLeft(targetDateStr));
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [targetDateStr]);

  // ── 2. Video / Reel Playback State ──
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const videoCardRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [videoProgress, setVideoProgress] = useState<number>(0);
  const lastVideoPlayTrackedRef = useRef<number>(0);

  // Tracks if video has already autoplayed on first view
  const hasAutoPlayedRef = useRef<boolean>(false);
  // Tracks if user has explicitly paused the video (prevent re-autoplay)
  const hasUserPausedRef = useRef<boolean>(false);
  const hasTrackedView = useRef<boolean>(false);

  // Global listener: instantly unmute audio on any user interaction across the page
  useEffect(() => {
    const handleGlobalInteraction = () => {
      const video = videoRef.current;
      if (video && !hasUserPausedRef.current) {
        video.muted = false;
        video.volume = 1.0;
        setIsMuted(false);
      }
    };

    window.addEventListener("pointerdown", handleGlobalInteraction, { passive: true });
    window.addEventListener("touchstart", handleGlobalInteraction, { passive: true });
    window.addEventListener("click", handleGlobalInteraction, { passive: true });
    window.addEventListener("wheel", handleGlobalInteraction, { passive: true });
    window.addEventListener("scroll", handleGlobalInteraction, { passive: true });
    window.addEventListener("keydown", handleGlobalInteraction, { passive: true });

    return () => {
      window.removeEventListener("pointerdown", handleGlobalInteraction);
      window.removeEventListener("touchstart", handleGlobalInteraction);
      window.removeEventListener("click", handleGlobalInteraction);
      window.removeEventListener("wheel", handleGlobalInteraction);
      window.removeEventListener("scroll", handleGlobalInteraction);
      window.removeEventListener("keydown", handleGlobalInteraction);
    };
  }, []);

  const togglePlayPause = () => {
    const video = videoRef.current;
    if (!video) return;
    if (isPlaying) {
      // User explicitly paused the video -> Never autoplay again on scroll!
      video.pause();
      setIsPlaying(false);
      hasUserPausedRef.current = true;
    } else {
      // User explicitly clicked play -> Clear user paused state
      hasUserPausedRef.current = false;
      setHasStarted(true);
      video.muted = false;
      video.volume = 1.0;
      setIsMuted(false);
      video.play().catch(() => {
        // Fallback to muted only if browser strictly blocks unmuted playback
        video.muted = true;
        setIsMuted(true);
        video.play().catch(() => { });
      });
    }
  };

  const handleCardClick = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.muted || isMuted) {
      // Force unmuting with full audio on direct card tap!
      video.muted = false;
      video.volume = 1.0;
      setIsMuted(false);
      if (video.paused) {
        video.play().catch(() => { });
      }
    } else {
      togglePlayPause();
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    if (!nextMuted) {
      video.volume = 1.0;
    }
    setIsMuted(nextMuted);
  };

  // ── 2b. Auto-play doctor video with Audio ON when masterclass section enters view ──
  useEffect(() => {
    let isSubscribed = true;

    const startPlaying = async () => {
      const video = videoRef.current;
      if (!video || !isSubscribed) return;
      if (hasUserPausedRef.current) return;
      if (hasAutoPlayedRef.current) return;

      hasAutoPlayedRef.current = true;

      // 1. Enforce unmuted audio playback
      video.muted = false;
      video.volume = 1.0;
      setIsMuted(false);

      try {
        await video.play();
        if (isSubscribed) {
          setIsPlaying(true);
          setHasStarted(true);
          setIsMuted(false);
        }
        return;
      } catch {
        // If browser Autoplay policy blocks unmuted play before direct click, start muted
        // and immediately attempt to turn audio on as user scrolls/touches!
      }

      // 2. Guaranteed fallback: Start playing and unmute immediately on user touch
      try {
        if (!isSubscribed) return;
        video.muted = true;
        await video.play();
        if (isSubscribed) {
          setIsPlaying(true);
          setHasStarted(true);
        }

        // Attempt instant unmute after tiny tick in case user activation exists
        setTimeout(() => {
          if (videoRef.current && !hasUserPausedRef.current) {
            try {
              videoRef.current.muted = false;
              videoRef.current.volume = 1.0;
              setIsMuted(false);
            } catch { }
          }
        }, 250);
      } catch (err) {
        console.warn("[NextMasterclass] Autoplay failed:", err);
        hasAutoPlayedRef.current = false;
      }
    };

    const target = sectionRef.current || videoCardRef.current || document.getElementById("masterclass");
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (!isSubscribed || !videoRef.current) return;

        if (entry.isIntersecting) {
          // Track ViewContent event
          if (!hasTrackedView.current) {
            hasTrackedView.current = true;
            trackEvent("ViewContent", {
              content_name: "Masterclass Registration Section",
              content_category: "Health & Wellness",
            });
          }

          // Trigger autoplay on first view (never if user manually paused)
          if (!hasUserPausedRef.current && !hasAutoPlayedRef.current) {
            startPlaying();
          }
        } else {
          // Masterclass section left view: Pause video to save resources
          if (!videoRef.current.paused) {
            videoRef.current.pause();
            setIsPlaying(false);
          }
        }
      },
      {
        threshold: 0.05, // Trigger as soon as 5% of masterclass section is in view
        rootMargin: "80px 0px 0px 0px", // Trigger 80px early for instant playback on scroll
      }
    );

    observer.observe(target);

    // Immediate check on mount: If section is already visible, play immediately
    const rect = target.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      if (!hasUserPausedRef.current && !hasAutoPlayedRef.current) {
        startPlaying();
      }
    }

    return () => {
      isSubscribed = false;
      observer.disconnect();
    };
  }, []);

  const handleCtaClick = () => {
    trackCTAClick("masterclass cta", ctaButtonText || "Register Now", language);
    if (onRegisterClick) {
      onRegisterClick("masterclass cta");
    } else if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-register-modal", { detail: { source: "masterclass cta" } }));
    }
  };

  const handleAddToCalendar = () => {
    window.open("/api/add-to-calendar", "_blank", "noopener,noreferrer");
  };




  return (
    <section ref={sectionRef} className={styles.masterclassSection} id="masterclass">
      {/* Subtle Minimal Ambient Glow (Clipped within wrapper) */}
      <div className={styles.ambientGlowContainer}>
        <div className={styles.ambientGlowLeft} />
        <div className={styles.ambientGlowRight} />
      </div>

      <div className={styles.container}>
        {/* ── 1. EXPANSIVE MINIMAL HEADER (Synced Across All Components) ── */}
        <motion.div
          className={styles.headerWrapper}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className={styles.badgePill}>
            <Flame size={14} className={styles.sparkleIcon} />
            <span>
              {isConsultation
                ? (language === "ta" ? "🔴 நேரடி நிபுணர் ஆலோசனை" : "🔴 DIRECT EXPERT CONSULTATION")
                : mc.badge}
            </span>
          </div>

          <h2 className={styles.mainTitle}>
            {isConsultation
              ? (language === "ta" ? "நேரடி நிபுணர்" : "Direct Expert")
              : mc.title}{" "}
            <span className={styles.titleHighlight}>
              {isConsultation
                ? (language === "ta" ? "ஆலோசனை" : "Consultation")
                : mc.titleHighlight}
              <span className={styles.titleUnderline} />
            </span>
            {/* {mc.titleSuffix ? ` ${mc.titleSuffix}` : ""} */}
          </h2>

          <p className={styles.subtitleText}>
            {isConsultation
              ? (language === "ta"
                  ? "HealthEazy நிபுணர்களுடன் நேரடி 1-on-1 ஆலோசனை. உங்கள் வாழ்க்கைமுறையை மேம்படுத்தி, HbA1c அளவை சீராக்கி, மாத்திரை தேவையை குறைப்பதற்கான தனிப்பயனாக்கப்பட்ட வழிகாட்டுதல்."
                  : "Direct 1-on-1 HealthEazy expert consultation for diabetes remission. Get a personalized roadmap to improve your lifestyle, normalize HbA1c, and reduce medication dependency.")
              : mc.subtitle}
          </p>
        </motion.div>

        {/* ══════════════ MASTER TWO COLUMN SPLIT ══════════════ */}
        <div className={styles.splitLayout}>

          {/* ───────────────── LEFT: STICKY LARGE DOCTOR VIDEO ───────────────── */}
          <div className={styles.stickyVideoColumn}>
            <motion.div
              ref={videoCardRef}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={styles.videoPlayerCard}
              onClick={handleCardClick}
            >
              <div className={styles.videoInnerCanvas}>
                {/* Real HTML5 Video Explainer Element */}
                <video
                  ref={videoRef}
                  src="/doctor-explainer.mp4"
                  poster="/doctor-reel-poster.webp"
                  preload="auto"
                  playsInline
                  muted={isMuted}
                  loop
                  onTimeUpdate={(e) => {
                    const v = e.currentTarget;
                    if (v.duration) {
                      setVideoProgress((v.currentTime / v.duration) * 100);
                    }
                  }}
                  onPlay={() => {
                    setIsPlaying(true);
                    setHasStarted(true);
                    const now = Date.now();
                    if (now - lastVideoPlayTrackedRef.current > 4000) {
                      lastVideoPlayTrackedRef.current = now;
                      trackDoctorVideoPlay(language);
                    }
                  }}
                  onPlaying={() => {
                    setIsPlaying(true);
                    setHasStarted(true);
                  }}
                  onPause={() => setIsPlaying(false)}
                  className={styles.videoElement}
                />

                {/* Explicit Video Thumbnail Poster Image */}
                {!hasStarted && (
                  <div className={styles.videoPosterWrapper}>
                    <Image
                      src="/doctor-reel-poster.webp"
                      alt="Dr. Praveen Raj MD - Live Masterclass Video"
                      fill
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, 440px"
                      className={styles.videoPosterImg}
                    />
                  </div>
                )}

                {/* Vignettes for Top & Bottom Contrast */}
                <div className={styles.videoVignetteTop} />
                <div className={styles.videoVignetteBottom} />

                {/* Top Video Header: Badge & Audio Mute/Unmute */}
                <div className={styles.videoHeaderBar}>
                  {/* <div className={styles.videoLiveBadge}>
                    <span className={styles.livePulseDot} />
                    <span>{mc.doctor.badge}</span>
                  </div> */}

                  <button
                    type="button"
                    className={`${styles.videoAudioBtn} ${isMuted && isPlaying ? styles.videoAudioBtnPulsing : ""}`}
                    onClick={toggleMute}
                    aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                  >
                    {isMuted ? <VolumeX className="w-4 h-4 text-amber-300" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
                  </button>
                </div>

                {/* Floating "Tap for Sound" pill when autoplaying muted */}
                <AnimatePresence>
                  {isPlaying && isMuted && (
                    <motion.button
                      type="button"
                      className={styles.unmuteFloatingBadge}
                      initial={{ opacity: 0, scale: 0.85, y: -5 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.85, y: -5 }}
                      transition={{ duration: 0.2 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (videoRef.current) {
                          videoRef.current.muted = false;
                          videoRef.current.volume = 1.0;
                          setIsMuted(false);
                        }
                      }}
                    >
                      <Volume2 className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                      <span>{language === "ta" ? "🔊 ஆடியோவை இயக்க தட்டவும்" : "🔊 Tap for Sound"}</span>
                    </motion.button>
                  )}
                </AnimatePresence>

                {/* Bottom Individual Play Button (Visible when paused) */}
                <AnimatePresence>
                  {!isPlaying && (
                    <motion.div
                      className={styles.bottomActionOverlay}
                      initial={{ opacity: 0, y: 15, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 15, scale: 0.9 }}
                      transition={{ duration: 0.25 }}
                    >
                      <motion.button
                        type="button"
                        className={styles.bottomIndividualPlayBtn}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.94 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          togglePlayPause();
                        }}
                        aria-label="Play video"
                      >
                        <Play className="w-7 h-7 fill-current translate-x-0.5" />
                      </motion.button>

                      {/* <span className={styles.bottomPlayHintLabel}>
                        {mc.doctor.videoHint}
                      </span> */}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Bottom Edge Scrubber Progress Bar */}
                <div className={styles.bottomEdgeScrubber}>
                  <div
                    className={styles.bottomEdgeProgress}
                    style={{ width: `${videoProgress}%` }}
                  />
                </div>
              </div>
            </motion.div>

            {/* Floating Doctor Trust HUD Pill below Video */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className={styles.stickyDoctorHUD}
            >
              <div className={styles.hudProfile}>
                <Image
                  src="/doctor-reel-poster.webp"
                  alt="Doctor avatar"
                  width={42}
                  height={42}
                  className={styles.hudAvatarImg}
                />
                <div className={styles.hudTexts}>
                  <span className={styles.hudName}>{mc.doctor.name}</span>
                  <span className={styles.hudRole}>{mc.doctor.role}</span>
                  <span className={styles.hudExp}>{mc.doctor.experience}</span>
                </div>
              </div>
              <span className={styles.hudVerifiedBadge}>100% Verified</span>
            </motion.div>
          </div>

          {/* ───────────────── RIGHT: SCROLLING CLEAN CONTENT STREAM ───────────────── */}
          <div className={styles.scrollingContentColumn}>

            {/* 1. Unified Clean Scarcity & Countdown Hub (Hidden in Consultation Mode) */}
            {!isConsultation && (
            <>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className={styles.executiveCountdownHub}
            >
              {/* Top Row: Live Countdown Digits */}
              <div className={styles.hubTopRow}>
                <div className={styles.hubTimerHeader}>
                  <Clock className="w-4 h-4 text-amber-300" />
                  <span>{mc.countdown.heading}</span>
                </div>

                <div className={styles.timerDigitsRow}>
                  <div className={styles.digitUnitPill}>
                    <span className={styles.digitVal} suppressHydrationWarning>
                      {String(timeLeft.days).padStart(2, "0")}
                    </span>
                    <span className={styles.digitLabel}>{mc.countdown.days}</span>
                  </div>
                  <span className={styles.digitDivider}>:</span>
                  <div className={styles.digitUnitPill}>
                    <span className={styles.digitVal} suppressHydrationWarning>
                      {String(timeLeft.hours).padStart(2, "0")}
                    </span>
                    <span className={styles.digitLabel}>{mc.countdown.hours}</span>
                  </div>
                  <span className={styles.digitDivider}>:</span>
                  <div className={styles.digitUnitPill}>
                    <span className={styles.digitVal} suppressHydrationWarning>
                      {String(timeLeft.minutes).padStart(2, "0")}
                    </span>
                    <span className={styles.digitLabel}>{mc.countdown.minutes}</span>
                  </div>
                  <span className={styles.digitDivider}>:</span>
                  <div className={styles.digitUnitPill}>
                    <span className={styles.digitVal} style={{ color: "#FDE047" }} suppressHydrationWarning>
                      {String(timeLeft.seconds).padStart(2, "0")}
                    </span>
                    <span className={styles.digitLabel}>{mc.countdown.seconds}</span>
                  </div>
                </div>
              </div>

              {/* Bottom Row: Scarcity Urgency Line & Progress Bar */}
              <div className={styles.hubScarcityRow}>
                <div className={styles.scarcityLabels}>
                  <div className={styles.scarcityLeft}>
                    <Zap className="w-4 h-4 text-amber-400 fill-amber-400 flex-shrink-0" />
                    <span>{mc.scarcity.seatsText}</span>
                  </div>
                  <div className={styles.scarcityRight}>
                    <span className={styles.scarcityPulseDot} />
                    <span>{mc.scarcity.bookedPercent}</span>
                  </div>
                </div>

                <div className={styles.slimProgressBar}>
                  <div
                    className={styles.slimProgressFill}
                    style={{ width: `${100 - (mc.scarcity.seatsLeft / mc.scarcity.totalSeats) * 100}%` }}
                  />
                </div>
              </div>
            </motion.div>

            {/* 3. Event Logistics Meta Strip (Date, Time, Mode, Language) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 }}
              className={styles.metaStripGrid}
            >
              {/* Date */}
              <div className={styles.metaStripItem}>
                <div className={styles.metaStripIconWrap}>
                  <Calendar className="w-5 h-5" />
                </div>
                <div className={styles.metaStripText}>
                  <span className={styles.metaStripLabel}>{mc.meta.date.label}</span>
                  <span className={styles.metaStripVal}>{mc.meta.date.value}</span>
                  {/* <span className={styles.metaSub}>{mc.meta.date.sub}</span> */}
                </div>
              </div>

              {/* Time */}
              <div className={styles.metaStripItem}>
                <div className={styles.metaStripIconWrap}>
                  <Clock className="w-5 h-5" />
                </div>
                <div className={styles.metaStripText}>
                  <span className={styles.metaStripLabel}>{mc.meta.time.label}</span>
                  <span className={styles.metaStripVal}>{mc.meta.time.value}</span>
                  {/* <span className={styles.metaSub}>{mc.meta.time.sub}</span> */}
                </div>
              </div>

              {/* Platform */}
              <div className={styles.metaStripItem}>
                <div className={styles.metaStripIconWrap}>
                  <Video className="w-5 h-5" />
                </div>
                <div className={styles.metaStripText}>
                  <span className={styles.metaStripLabel}>{mc.meta.platform.label}</span>
                  <span className={styles.metaStripVal}>{mc.meta.platform.value}</span>
                  {/* <span className={styles.metaSub}>{mc.meta.platform.sub}</span> */}
                </div>
              </div>

              {/* Language */}
              <div className={styles.metaStripItem}>
                <div className={styles.metaStripIconWrap}>
                  <Globe className="w-5 h-5" />
                </div>
                <div className={styles.metaStripText}>
                  <span className={styles.metaStripLabel}>{mc.meta.language.label}</span>
                  <span className={styles.metaStripVal}>{mc.meta.language.value}</span>
                  {/* <span className={styles.metaSub}>{mc.meta.language.sub}</span> */}
                </div>
              </div>
            </motion.div>
            </>
            )}

            {/* 4. Key Takeaways Checklist */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className={styles.curriculumCard}
            >
              <h3 className={styles.curriculumHeading}>
                <Sparkles className="w-5 h-5 text-amber-500" />
                <span>
                  {isConsultation
                    ? (language === "ta"
                        ? "இந்த நேரடி நிபுணர் ஆலோசனையில் நீங்கள் பெறுவது:"
                        : "What You Will Get in This Direct Expert Consultation:")
                    : mc.takeawaysTitle}
                </span>
              </h3>

              <div className={styles.curriculumList}>
                {mc.takeaways.map((item, idx) => (
                  <div key={idx} className={styles.curriculumItem}>
                    <div className={styles.curriculumCheckIcon}>✓</div>
                    <div className={styles.curriculumTexts}>
                      <span className={styles.curriculumItemTitle}>{item.title}</span>
                      <span className={styles.curriculumItemDesc}>{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* 5. Simplified Clean ₹99 Pricing Card (Left: Price | Right: CTA Button | Bottom: Trust) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35 }}
              className={styles.simplePricingCard}
            >
              <div className={styles.simplePricingRow}>
                {/* Left: Price Details */}
                <div className={styles.simplePriceLeft}>
                  <div className={styles.priceWithBadge}>
                    {IS_PAID ? (
                      <>
                        <span className={styles.originalStrikethrough}>
                          {isConsultation ? "₹499" : mc.pricing.originalPrice}
                        </span>
                        <span className={styles.currentLivePrice}>{mc.pricing.currentPrice}</span>
                        <span className={styles.discountPillTag}>
                          {isConsultation
                            ? (language === "ta" ? "80% பிரத்யேக தள்ளுபடி" : "80% OFF SPECIAL OFFER")
                            : mc.pricing.discountBadge}
                        </span>
                      </>
                    ) : (
                      <>
                        <span className={styles.currentLivePrice}>
                          {language === "ta" ? "இலவசம்" : "FREE"}
                        </span>
                        <span className={styles.discountPillTag}>
                          {language === "ta" ? "கட்டணம் இல்லை" : "No Fee"}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                {/* Right: Master CTA Button */}
                <div className={styles.simpleBtnRight}>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={styles.masterCtaBtn}
                    onClick={handleCtaClick}
                  >
                    <span>{ctaButtonText}</span>
                    <ArrowRight className="w-5 h-5 flex-shrink-0" />
                  </motion.button>
                  {(isConsultation || mc.cta.buttonSubtext) && (
                    <span className={styles.ctaButtonSubtext}>
                      {isConsultation
                        ? (language === "ta"
                            ? "நேரடி நிபுணர் ஆலோசனை • தனிப்பயனாக்கப்பட்ட மீட்பு திட்டம்"
                            : "Direct Expert Consultation • Personalized Remission Plan")
                        : mc.cta.buttonSubtext}
                    </span>
                  )}
                </div>
              </div>

              {/* Bottom: Trust & Instant Link Notice */}
              <div className={styles.simpleTrustBottom}>
                <span className={styles.trustGuaranteePill}>
                  <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>{mc.cta.guaranteeText}</span>
                </span>
                <span className={styles.instantNoticeText}>{mc.cta.instantLinkNotice}</span>
              </div>
            </motion.div>

          </div>
        </div>
      </div>



    </section>
  );
}
