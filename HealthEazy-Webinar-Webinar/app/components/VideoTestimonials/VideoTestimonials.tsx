"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  User,
  RotateCcw,
} from "lucide-react";
import styles from "./VideoTestimonials.module.css";
import { useLanguage, getConsultationCtaText } from "../../context/LanguageContext";
import { trackCTAClick, CTASource } from "../../lib/client/analytics";
import { usePaidMode } from "../../hooks/usePaidMode";

interface VideoTestimonialsProps {
  onRegisterClick?: (source?: CTASource) => void;
}

export default function VideoTestimonials({ onRegisterClick }: VideoTestimonialsProps) {
  const { language, t, isConsultation } = useLanguage();
  const isTa = language === "ta";
  const IS_PAID = usePaidMode();
  const ctaLabel = isConsultation
    ? getConsultationCtaText(language)
    : IS_PAID
      ? isTa
        ? "இப்போதே புக் செய்யுங்கள் — ₹99"
        : "Join Masterclass — ₹99"
      : isTa
        ? "இலவச மாஸ்டர்கிளாஸ் புக் செய்க"
        : "Book Free Masterclass";

  const videoSection = t?.patientStories?.videoSection;
  const videos = videoSection?.videos || [];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  // Delayed flag: hides poster overlay only after the video frame is painted
  const [posterHidden, setPosterHidden] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const currentVideo = videos[activeIndex] || videos[0];

  // Keep muted state in sync when video element remounts
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted, activeIndex]);

  // Pause video cleanly
  const pauseVideo = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setIsPlaying(false);
  }, []);

  // Reset video back to initial showcase card
  const resetVideo = useCallback(() => {
    pauseVideo();
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
    }
    setProgress(0);
    setHasStarted(false);
    setPosterHidden(false);
  }, [pauseVideo]);

  // Play active video
  const playVideo = useCallback(() => {
    if (videoRef.current) {
      videoRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
          setHasStarted(true);
          // Delay poster hide so the video's actual frame is painted first
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              setPosterHidden(true);
            });
          });
        })
        .catch(() => {
          if (videoRef.current) {
            videoRef.current.muted = true;
            setIsMuted(true);
            videoRef.current
              .play()
              .then(() => {
                setIsPlaying(true);
                setHasStarted(true);
                requestAnimationFrame(() => {
                  requestAnimationFrame(() => {
                    setPosterHidden(true);
                  });
                });
              })
              .catch(() => { });
          }
        });
    }
  }, []);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pauseVideo();
    } else {
      playVideo();
    }
  }, [isPlaying, pauseVideo, playVideo]);

  const toggleMute = useCallback(() => {
    if (videoRef.current) {
      const nextMute = !videoRef.current.muted;
      videoRef.current.muted = nextMute;
      setIsMuted(nextMute);
    }
  }, []);

  // Slide navigation
  const goToSlide = useCallback(
    (newIndex: number) => {
      pauseVideo();
      setHasStarted(false);
      setPosterHidden(false);
      setProgress(0);
      setActiveIndex((newIndex + videos.length) % videos.length);
    },
    [pauseVideo, videos.length]
  );

  const handlePrev = useCallback(() => {
    goToSlide(activeIndex - 1);
  }, [goToSlide, activeIndex]);

  const handleNext = useCallback(() => {
    goToSlide(activeIndex + 1);
  }, [goToSlide, activeIndex]);

  // Video timeline update
  const handleTimeUpdate = () => {
    if (videoRef.current && videoRef.current.duration) {
      const pct = (videoRef.current.currentTime / videoRef.current.duration) * 100;
      setProgress(pct);
    }
  };

  const handleVideoEnded = () => {
    setIsPlaying(false);
    setHasStarted(false);
    setPosterHidden(false);
    setProgress(100);
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (!videoRef.current || !videoRef.current.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newPct = Math.max(0, Math.min(1, clickX / rect.width));
    videoRef.current.currentTime = newPct * videoRef.current.duration;
    setProgress(newPct * 100);
  };

  // Keyboard arrow navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handlePrev, handleNext]);

  // Pause video if section leaves viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          pauseVideo();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [pauseVideo]);

  // Touch swipe support
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    touchStartX.current = null;
  };

  const handleCtaClick = () => {
    trackCTAClick("testimonial cta", ctaLabel, language);

    if (onRegisterClick) {
      onRegisterClick("testimonial cta");
    } else {
      const masterclassEl = document.getElementById("masterclass");
      if (masterclassEl) {
        masterclassEl.scrollIntoView({ behavior: "smooth" });
      }
      if (typeof window !== "undefined") {
        window.dispatchEvent(
          new CustomEvent("open-register-modal", {
            detail: { source: "testimonial cta" },
          })
        );
      }
    }
  };

  if (!currentVideo) return null;

  // Determine poster directly from video data
  const posterSrc = currentVideo.videoPoster || "/videos/feedback-poster.webp";

  const badgeRaw =
    videoSection?.badge ||
    (isTa ? "நேரடி நோயாளி பகிர்வு • உண்மை அனுபவம்" : "Real Patient Story • Clinical Evidence");
  const badgeText = badgeRaw.replace(/^[✨🌟🎉\s]+/, "");

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      id="video-testimonials"
      aria-label="Patient Feedback Video Showcase"
    >
      {/* Background subtle light ambient glows */}
      <div className={styles.ambientGlowTop} />
      <div className={styles.ambientGlowBottom} />

      <div className={styles.container}>
        {/* ════════════════ 1. EXPANSIVE FULL-WIDTH HEADER ════════════════ */}
        <motion.div
          className={styles.headerWrapper}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {/* Top Pill Badge */}
          <div className={styles.badgePill}>
            <Sparkles size={14} className={styles.sparkleIcon} />
            <span>{badgeText}</span>
          </div>

          {/* Main Title with Gradient Highlight & Underline */}
          <h2 className={styles.mainTitle}>
            {videoSection?.title || (isTa ? "சர்க்கரை நோயை வென்றவரின்" : "True Healing Journeys.")}{" "}
            <span className={styles.titleHighlight}>
              {videoSection?.titleHighlight || (isTa ? "உண்மை நேரடிப் பகிர்வு" : "Enduring Recovery.")}
              <span className={styles.titleUnderline} aria-hidden="true" />
            </span>
          </h2>
        </motion.div>

        {/* ════════════════ 2. SHOWCASE CARD (Restored to Reference UI Image) ════════════════ */}
        <div className={styles.cardWrapper}>
          {/* Floating Left Prev Button */}
          {videos.length > 1 && (
            <button
              type="button"
              className={`${styles.cardArrowBtn} ${styles.cardArrowBtnLeft} ${isPlaying ? styles.cardArrowBtnPlaying : ""}`}
              onClick={handlePrev}
              aria-label="Previous story"
            >
              <ChevronLeft size={22} />
            </button>
          )}

          <div
            className={styles.cardFrame}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {/* ── Background Video Container (Wide 16:9, Fills Entire Card) ── */}
            <div className={styles.videoContainer}>
              {/* HTML5 Native Video — poster only before first play to avoid browser re-flash glitch */}
              <video
                key={currentVideo.videoSrc}
                ref={videoRef}
                src={currentVideo.videoSrc}
                {...(!hasStarted ? { poster: posterSrc } : {})}
                preload="metadata"
                playsInline
                muted={isMuted}
                onPlay={() => {
                  setIsPlaying(true);
                  setHasStarted(true);
                }}
                onPause={() => setIsPlaying(false)}
                onTimeUpdate={handleTimeUpdate}
                onEnded={handleVideoEnded}
                className={styles.videoElement}
                onClick={togglePlay}
              />

              {/* Poster Thumbnail — hidden via CSS transition after video frame is painted */}
              <div
                className={`${styles.videoPosterImg} ${posterHidden ? styles.videoPosterHidden : ""}`}
                onClick={togglePlay}
              >
                <Image
                  key={currentVideo.id}
                  src={posterSrc}
                  alt={currentVideo.name}
                  fill
                  priority
                  sizes="(max-width: 960px) 100vw, 1240px"
                  style={{ objectFit: "cover", objectPosition: "center center" }}
                />
              </div>

              {/* Subtle dark vignette */}
              <div className={`${styles.videoVignette} ${hasStarted ? styles.videoVignettePlaying : ""}`} />

              {/* Central Frosted Glass Play Button (when paused or before start) */}
              {!isPlaying && (
                <button
                  type="button"
                  className={`${styles.centerPlayBtn} ${hasStarted ? styles.centerPlayBtnMid : styles.centerPlayBtnInitial}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    playVideo();
                  }}
                  aria-label="Play video"
                >
                  <div className={styles.playPulseRing} />
                  <Play size={26} fill="#ffffff" style={{ marginLeft: 3 }} />
                </button>
              )}

              {/* Top-Right Sound & Video Controls */}
              <div className={styles.videoTopControls}>
                {hasStarted && (
                  <button
                    type="button"
                    className={styles.iconControlBtn}
                    onClick={(e) => {
                      e.stopPropagation();
                      resetVideo();
                    }}
                    title={isTa ? "மீண்டும் முகப்பு அட்டைக்கு செல்ல" : "Back to Story Card"}
                    aria-label={isTa ? "மீண்டும் முகப்பு அட்டைக்கு செல்ல" : "Back to Story Card"}
                  >
                    <RotateCcw size={16} />
                  </button>
                )}
                {isPlaying ? (
                  <button
                    type="button"
                    className={styles.iconControlBtn}
                    onClick={(e) => {
                      e.stopPropagation();
                      pauseVideo();
                    }}
                    title="Pause video"
                    aria-label="Pause video"
                  >
                    <Pause size={18} />
                  </button>
                ) : hasStarted ? (
                  <button
                    type="button"
                    className={styles.iconControlBtn}
                    onClick={(e) => {
                      e.stopPropagation();
                      playVideo();
                    }}
                    title="Play video"
                    aria-label="Play video"
                  >
                    <Play size={18} fill="#ffffff" />
                  </button>
                ) : null}
                <button
                  type="button"
                  className={styles.iconControlBtn}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleMute();
                  }}
                  title={isMuted ? "Unmute" : "Mute"}
                  aria-label={isMuted ? "Unmute sound" : "Mute sound"}
                >
                  {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                </button>
              </div>

              {/* Bottom Scrubber Progress Bar */}
              <div
                className={styles.videoProgressBarTrack}
                onClick={handleProgressClick}
                title="Seek video"
              >
                <div
                  className={styles.videoProgressBarFill}
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* ── Left Organic Wavy Green Overlay (Signature Element from Reference UI) ── */}
            {/* Fades out once video has started so video is 100% full-screen during watching */}
            <div className={`${styles.organicWaveOverlay} ${hasStarted ? styles.organicWaveOverlayPlaying : ""}`}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentVideo.id}
                  className={styles.waveContent}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                >
                  {/* Pill Badge */}
                  <div className={styles.pillBadge}>
                    <ShieldCheck size={14} />
                    <span>{currentVideo.badge}</span>
                  </div>

                  {/* Bold 2-Line Heading (Matches "Strategic Clarity Sustainable Growth." from image) */}
                  <h3 className={styles.slideHeading}>
                    {currentVideo.title}
                  </h3>

                  {/* Short, Authentic Story Quote */}
                  <p className={styles.slideQuote}>
                    {currentVideo.quote}
                  </p>

                  {/* White Pill Action Button (Matches "Book a Call →" in reference image) */}
                  <button
                    type="button"
                    className={styles.ctaWhitePill}
                    onClick={handleCtaClick}
                  >
                    <span>{ctaLabel}</span>
                    <ArrowRight size={18} className={styles.ctaArrowIcon} />
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* ── Floating Frosted Glass Social Badge (Bottom-Right, from image) ── */}
            {/* Fades out smoothly once video has started so video is clear */}
            <div className={`${styles.floatingGlassBadge} ${hasStarted ? styles.floatingGlassBadgePlaying : ""}`}>
              <div className={styles.avatarStackRow}>
                <div
                  className={`${styles.avatarCircle} ${styles.avatarProfileCircle} ${styles.avatarUser1}`}
                  title="Verified Patient"
                >
                  <User size={15} />
                </div>
                <div
                  className={`${styles.avatarCircle} ${styles.avatarProfileCircle} ${styles.avatarUser2}`}
                  title="Verified Patient"
                >
                  <User size={15} />
                </div>
                <div
                  className={`${styles.avatarCircle} ${styles.avatarProfileCircle} ${styles.avatarUser3}`}
                  title="Verified Patient"
                >
                  <User size={15} />
                </div>
                <div className={styles.avatarPlusCircle}>+</div>
              </div>

              <div className={styles.glassStatNumber}>10,000+</div>
              <p className={styles.glassStatLabel}>
                {isTa ? "நலம்பெற்ற உண்மை நோயாளிகள்" : "Happy patients in remission."}
              </p>
            </div>
          </div>

          {/* Floating Right Next Button */}
          {videos.length > 1 && (
            <button
              type="button"
              className={`${styles.cardArrowBtn} ${styles.cardArrowBtnRight} ${isPlaying ? styles.cardArrowBtnPlaying : ""}`}
              onClick={handleNext}
              aria-label="Next story"
            >
              <ChevronRight size={22} />
            </button>
          )}
        </div>

        {/* ════════════════ 3. MINIMAL SLIDE DOTS ════════════════ */}
        {videos.length > 1 && (
          <div className={styles.dotsNavigation} role="tablist" aria-label="Slides navigation">
            {videos.map((_, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Go to slide ${idx + 1}`}
                className={`${styles.dotBtn} ${idx === activeIndex ? styles.dotBtnActive : ""}`}
                onClick={() => goToSlide(idx)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
