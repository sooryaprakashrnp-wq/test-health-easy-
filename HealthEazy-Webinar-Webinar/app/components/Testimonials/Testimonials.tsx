"use client";


import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import {
  Sparkles,
  Play,
  Pause,
  ShieldCheck,
  Star,
  ArrowRight,
  TrendingDown,
} from "lucide-react";
import styles from "./Testimonials.module.css";
import { useLanguage } from "../../context/LanguageContext";
import { trackCTAClick, CTASource } from "../../lib/client/analytics";
import { usePaidMode } from "../../hooks/usePaidMode";

interface TestimonialsProps {
  onRegisterClick?: (source?: CTASource) => void;
}

/* ─────────────────────────────────────────────
   Animated Stat Card — count-up on scroll-in
───────────────────────────────────────────── */
function AnimStatCard({
  value,
  label,
  icon,
  color,
  bg,
}: {
  value: string;
  label: string;
  icon: React.ReactNode;
  color: string;
  bg: string;
}) {
  const [displayed, setDisplayed] = useState("0");
  const [triggered, setTriggered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setTriggered(true); obs.disconnect(); } },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!triggered) return;
    // Parse numeric part and suffix
    const match = value.match(/^([\d.]+)(.*)/);
    if (!match) { setDisplayed(value); return; }
    const target = parseFloat(match[1]);
    const suffix = match[2];
    const duration = 1400;
    const steps = 40;
    const stepTime = duration / steps;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      // Format: keep decimals if target has them
      const formatted = Number.isInteger(target)
        ? Math.round(current).toLocaleString()
        : current.toFixed(1);
      setDisplayed(formatted + suffix);
      if (step >= steps) { setDisplayed(value); clearInterval(timer); }
    }, stepTime);
    return () => clearInterval(timer);
  }, [triggered, value]);

  return (
    <div ref={ref} className={styles.statCard} style={{ "--stat-color": color, "--stat-bg": bg } as React.CSSProperties}>
      <div className={styles.statIconWrap} style={{ background: bg, color }}>
        <div className={styles.statIconPulse} style={{ background: color }} />
        {icon}
      </div>
      <div className={styles.statValue} style={{ color }}>{displayed}</div>
      <div className={styles.statLabel}>{label}</div>
      <div className={styles.statAccentLine} style={{ background: color }} />
    </div>
  );
}

/* ─────────────────────────────────────────────
   Audio Card Component (self-contained player)
───────────────────────────────────────────── */
function AudioCard({ audio, isTa }: { audio: any; isTa: boolean }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [curSec, setCurSec] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const waveHeights = [10, 20, 14, 26, 12, 22, 16, 28, 14, 24, 18, 12, 22, 28, 16, 20, 12, 18];


  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => {
      if (prev) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        return false;
      } else {
        setCurSec(0);
        intervalRef.current = setInterval(() => {
          setCurSec((s) => (s >= audio.totalSecs ? 0 : s + 1));
        }, 1000);
        return true;
      }
    });
  }, [audio.totalSecs]);

  useEffect(() => {
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, []);

  const formatSecs = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec < 10 ? "0" : ""}${sec}`;
  };

  return (
    <div className={`${styles.audioCard} ${isPlaying ? styles.audioCardPlaying : ""}`}>
      {/* Profile Row */}
      <div className={styles.cardProfileRow}>
        <div className={`${styles.cardAvatar} ${styles.cardAvatarAudio}`}>{audio.name.charAt(0)}</div>
        <div className={styles.cardMeta}>
          <h4 className={styles.cardName}>{audio.name}</h4>
          <span className={styles.cardLoc}>{audio.location}</span>
        </div>
        <span className={styles.audioVerifiedBadge}>
          <ShieldCheck size={11} />
          {isTa ? "சான்று" : "Verified"}
        </span>
      </div>

      {/* Outcome Badge */}
      <span className={styles.outcomeTag}>{audio.badge}</span>

      {/* Waveform Player */}
      <div className={`${styles.wavePlayerBox} ${isPlaying ? styles.wavePlayerActive : ""}`}>
        <button
          type="button"
          className={`${styles.wavePlayBtn} ${isPlaying ? styles.wavePlayBtnActive : ""}`}
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? <Pause size={14} /> : <Play size={14} fill="#fff" style={{ marginLeft: 2 }} />}
        </button>

        <div className={styles.waveTrack}>
          {waveHeights.map((h, i) => {
            const progress = curSec / audio.totalSecs;
            const played = isPlaying && (i / waveHeights.length) <= progress;
            return (
              <div
                key={i}
                className={`${styles.waveBar} ${played ? styles.waveBarPlayed : ""} ${isPlaying ? styles.waveBarAnimating : ""}`}
                style={{
                  "--bar-h": `${Math.round(h * 0.65)}px`,
                  "--bar-peak": `${h}px`,
                  "--anim-delay": `${i * 55}ms`,
                } as React.CSSProperties}
              />
            );
          })}
        </div>

        <span className={styles.waveTime}>
          {isPlaying ? formatSecs(curSec) : audio.duration}
        </span>
      </div>

      {/* Quote */}
      <p className={styles.cardQuote}>{audio.quote}</p>

      {/* Footer */}
      <div className={styles.cardFooter}>
        <span className={styles.cardDate}>{audio.verifiedDate}</span>
        <div className={styles.starRow}>
          {[...Array(5)].map((_, i) => <Star key={i} size={11} fill="#f59e0b" color="#f59e0b" />)}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Video Card Component (inline hover auto-play)
───────────────────────────────────────────── */
function VideoCard({ item, isTa }: { item: any; isTa: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleEnter = () => {
    setIsHovered(true);
    videoRef.current?.play().catch(() => {});
  };

  const handleLeave = () => {
    setIsHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <div
      className={`${styles.videoCard} ${isHovered ? styles.videoCardHovered : ""}`}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      {/* Thumbnail / Video */}
      <div className={styles.videoThumb}>
        <Image
          src={item.poster}
          alt={item.name}
          fill
          sizes="300px"
          className={`${styles.videoPoster} ${isHovered ? styles.videoPosterHidden : ""}`}
        />
        <video
          ref={videoRef}
          src={item.videoSrc}
          muted
          loop
          playsInline
          className={`${styles.videoEl} ${isHovered ? styles.videoElVisible : ""}`}
        />
        <div className={`${styles.videoOverlay} ${isHovered ? styles.videoOverlayPlaying : ""}`} />

        {/* Outcome badge */}
        <span className={styles.videoOutcomeBadge}>{item.badge}</span>

        {/* Duration */}
        <span className={styles.videoDuration}>
          <Play size={9} fill="currentColor" /> {item.duration}
        </span>

        {/* Center play icon (only when not playing) */}
        {!isHovered && (
          <div className={styles.videoCenterPlay}>
            <Play size={20} fill="#fff" style={{ marginLeft: 3 }} />
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className={styles.videoBody}>
        <div className={styles.cardProfileRow}>
          <div className={`${styles.cardAvatar} ${styles.cardAvatarVideo}`}>{item.name.charAt(0)}</div>
          <div className={styles.cardMeta}>
            <h4 className={styles.cardName}>{item.name}</h4>
            <span className={styles.cardLoc}>{item.location}</span>
          </div>
        </div>

        <p className={styles.cardQuote}>{item.quote}</p>

        <div className={styles.metricRow}>
          <div className={styles.metricCol}>
            <span className={styles.metricLabel}>{isTa ? "முன்" : "Before"}</span>
            <span className={styles.metricValRed}>{item.before}</span>
          </div>
          <span className={styles.metricArrow}>➔</span>
          <div className={`${styles.metricCol} ${styles.metricColRight}`}>
            <span className={styles.metricLabel}>{isTa ? "பின்" : "After"}</span>
            <span className={styles.metricValGreen}>{item.after}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Infinite Marquee Row
───────────────────────────────────────────── */
function MarqueeRow({
  children,
  reverse = false,
  speed = 40,
}: {
  children: React.ReactNode;
  reverse?: boolean;
  speed?: number;
}) {
  return (
    <div className={styles.marqueeOuter}>
      <div
        className={`${styles.marqueeTrack} ${reverse ? styles.marqueeReverse : ""}`}
        style={{ "--marquee-speed": `${speed}s` } as React.CSSProperties}
      >
        <div className={styles.marqueeSet}>{children}</div>
        <div className={styles.marqueeSet} aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Main Testimonials Section
───────────────────────────────────────────── */
export default function Testimonials({ onRegisterClick }: TestimonialsProps) {
  const { language, t } = useLanguage();
  const isTa = language === "ta";
  const IS_PAID = usePaidMode();

  const videoItems = [
    {
      id: "v-1",
      name: isTa ? "கார்த்திக் ராகவன்" : "Karthik Raghavan",
      location: isTa ? "48 வயது • சென்னை" : "48 Yrs • Chennai",
      badge: isTa ? "🎉 35 யூனிட் இன்சுலின் நிறுத்தம்" : "🎉 Stopped 35 Units Insulin",
      quote: isTa
        ? "\u201890 நாட்களில் இன்சுலின் முற்றிலும் நின்றது. Fasting Sugar 96 mg/dL!\u2019"
        : "\u2018Went completely insulin-free in 90 days. Fasting sugar is 96 mg/dL!\u2019",
      before: "35 Units • HbA1c 10.4%",
      after: "0 Units • HbA1c 5.9%",
      duration: "0:45",
      poster: "/doctor-reel-poster.webp",
      videoSrc: "/doctor-explainer.mp4",
    },
    {
      id: "v-2",
      name: isTa ? "முனைவர் பாலசுப்பிரமணியன்" : "Dr. Balasubramanian",
      location: isTa ? "62 வயது • மதுரை" : "62 Yrs • Madurai",
      badge: isTa ? "⚡ 11 கிலோ எடை குறைப்பு" : "⚡ 11kg Visceral Fat Loss",
      quote: isTa
        ? "\u2018மதிய சோர்வு நீங்கியது. சர்க்கரை அளவு 130-க்கு மேல் ஏறுவதே இல்லை!\u2019"
        : "\u2018No more 4 PM exhaustion. Sugar never spikes above 130 mg/dL!\u2019",
      before: "86 kg • PPBS 260",
      after: "75 kg • PPBS 124",
      duration: "0:58",
      poster: "/thinking-person.webp",
      videoSrc: "/doctor-explainer.mp4",
    },
    {
      id: "v-3",
      name: isTa ? "சரவணன் கே." : "Saravanan K.",
      location: isTa ? "56 வயது • ஈரோடு" : "56 Yrs • Erode",
      badge: isTa ? "📉 14 வருட சர்க்கரை நோயில் மீட்பு" : "📉 14 Yrs Diabetes In Remission",
      quote: isTa
        ? "\u20184 மாத்திரைகளில் இருந்து 100 நாட்களில் மாத்திரை இல்லா நல்வாழ்வு!\u2019"
        : "\u2018From 4 tablets daily down to zero medicines in 100 days!\u2019",
      before: isTa ? "4 மாத்திரைகள் • 9.2%" : "4 Tablets • HbA1c 9.2%",
      after: isTa ? "0 மாத்திரைகள் • 5.7%" : "Zero Meds • HbA1c 5.7%",
      duration: "0:50",
      poster: "/doctor-reel-poster.webp",
      videoSrc: "/doctor-explainer.mp4",
    },
    {
      id: "v-4",
      name: isTa ? "அனிதா ஜோசப்" : "Anitha Joseph",
      location: isTa ? "52 வயது • திருநெல்வேலி" : "52 Yrs • Tirunelveli",
      badge: isTa ? "🌟 HbA1c 11.2% → 5.5%" : "🌟 HbA1c 11.2% → 5.5%",
      quote: isTa
        ? "\u2018ஒரு வருட சிகிச்சையில் HbA1c 5.5%! குடும்பமே ஆச்சரியப்பட்டது.\u2019"
        : "\u2018HbA1c 5.5% in under a year. My whole family was stunned!\u2019",
      before: "HbA1c 11.2% • Metformin 2g",
      after: "HbA1c 5.5% • Zero meds",
      duration: "0:52",
      poster: "/doctor-reel-poster.webp",
      videoSrc: "/doctor-explainer.mp4",
    },
  ];

  const audioItems = [
    {
      id: "a-1",
      name: isTa ? "மீனாட்சி சுந்தரம்" : "Meenakshi Sundaram",
      location: isTa ? "54 வயது • கோயம்புத்தூர்" : "54 Yrs • Coimbatore",
      badge: isTa ? "📉 HbA1c 9.6% ➔ 5.8%" : "📉 HbA1c 9.6% ➔ 5.8%",
      quote: isTa
        ? "\u2018பிடித்த உணவுகளை தவிர்க்காமல், 75 நாட்களில் சர்க்கரை அளவு சீரானது.\u2019"
        : "\u2018Without starvation, my 8-year high sugar dropped to normal in 75 days.\u2019",
      duration: "0:48",
      totalSecs: 48,
      verifiedDate: isTa ? "ஜூலை 2026" : "July 2026",
    },
    {
      id: "a-2",
      name: isTa ? "செந்தில் நாதன்" : "Senthil Nathan",
      location: isTa ? "51 வயது • திருச்சி" : "51 Yrs • Trichy",
      badge: isTa ? "🎉 3 மாத்திரைகள் நிறுத்தம்" : "🎉 Stopped 3 Daily Tablets",
      quote: isTa
        ? "\u2018டாக்டர் ஆலோசனையுடன் மாத்திரைகள் படிப்படியாக நிறுத்தப்பட்டது.\u2019"
        : "\u2018Doctor systematically de-escalated my medicines down to zero.\u2019",
      duration: "0:54",
      totalSecs: 54,
      verifiedDate: isTa ? "ஆகஸ்ட் 2026" : "August 2026",
    },
    {
      id: "a-3",
      name: isTa ? "கவிதா மோகன்" : "Kavitha Mohan",
      location: isTa ? "43 வயது • சேலம்" : "43 Yrs • Salem",
      badge: isTa ? "🌟 உயர் சுறுசுறுப்பு & ஆற்றல்" : "🌟 Chronic Fatigue Reversed",
      quote: isTa
        ? "\u2018மாலை நேர அசதி மறைந்தது. தினமும் காலையில் 5 கி.மீ எளிதாக நடக்கிறேன்.\u2019"
        : "\u2018No more afternoon exhaustion. Walking 5 km every morning with full energy.\u2019",
      duration: "0:42",
      totalSecs: 42,
      verifiedDate: isTa ? "ஆகஸ்ட் 2026" : "August 2026",
    },
    {
      id: "a-4",
      name: isTa ? "ராஜேஷ் குமார்" : "Rajesh Kumar",
      location: isTa ? "47 வயது • விழுப்புரம்" : "47 Yrs • Villupuram",
      badge: isTa ? "⚡ PPBS 280 ➔ 118" : "⚡ PPBS 280 ➔ 118",
      quote: isTa
        ? "\u2018சாப்பிட்ட பிறகும் சர்க்கரை அளவு கட்டுப்பட்டது. அருமையான அனுபவம்!\u2019"
        : "\u2018Post-meal sugar is now perfectly controlled. Incredible experience!\u2019",
      duration: "0:39",
      totalSecs: 39,
      verifiedDate: isTa ? "செப்டம்பர் 2026" : "September 2026",
    },
  ];

  return (
    <section className={styles.testimonialsSection} id="testimonials">
      <div className={styles.ambientGlowTop} />

      {/* ─── HEADER ─── */}
      <div className={styles.container}>
        <div className={styles.headerWrapper}>
          <div className={styles.eyebrowBadge}>
            <Sparkles size={14} className={styles.badgeIcon} />
            <span>{isTa ? "🌟 10,000+ உண்மை மருத்துவ சான்றுகள்" : "🌟 10,000+ Diabetic Lives Impacted"}</span>
          </div>

          <h2 className={styles.mainTitle}>
            {isTa ? "உண்மையான அனுபவங்கள். " : "Real Stories. "}
            <span className={styles.titleHighlight}>
              {isTa ? "சாத்தியமான விடுதலை." : "Measurable Freedom."}
            </span>
          </h2>

          <p className={styles.subtitle}>
            {isTa
              ? "வீடியோ பதிவுகள் மற்றும் குரல் பதிவுகள் மூலம் நோயாளிகளின் மாற்றத்தை நேரில் பாருங்கள்."
              : "Authentic Video Stories & Voice Notes from patients who reversed diabetes."}
          </p>

          <div className={styles.statCardsRow}>
            <AnimStatCard
              value="10,000+"
              label={isTa ? "நலம்பெற்றவர்கள்" : "Diabetic Lives Impacted"}
              icon={<TrendingDown size={18} />}
              color="#059669"
              bg="#ecfdf5"
            />
            <AnimStatCard
              value="4.9/5"
              label={isTa ? "சரிபார்க்கப்பட்ட மதிப்பீடு" : "Verified Rating"}
              icon={
                <div style={{ display: "flex", gap: 2 }}>
                  {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="#f59e0b" color="#f59e0b" />)}
                </div>
              }
              color="#d97706"
              bg="#fffbeb"
            />
            <AnimStatCard
              value="94.2%"
              label={isTa ? "மாத்திரை குறைப்பு" : "Med Reduction"}
              icon={<Sparkles size={18} />}
              color="#7c3aed"
              bg="#f5f3ff"
            />
          </div>
        </div>
      </div>

      {/* ─── VIDEO MARQUEE ROW ─── */}
      <MarqueeRow speed={55}>
        {videoItems.map((item) => (
          <VideoCard key={item.id} item={item} isTa={isTa} />
        ))}
      </MarqueeRow>

      {/* ─── AUDIO MARQUEE ROW ─── */}
      <div style={{ marginTop: "2rem" }}>
      <MarqueeRow reverse speed={50}>
        {audioItems.map((audio) => (
          <AudioCard key={audio.id} audio={audio} isTa={isTa} />
        ))}
      </MarqueeRow>
      </div>

      {/* ─── BOTTOM CTA ─── */}
      <div className={styles.container}>
        <div className={styles.bottomCtaBanner}>
          <div className={styles.ctaContent}>
            <span className={styles.ctaEyebrow}>
              {IS_PAID
                ? (isTa ? "⚡ ₹99 நேரடி மாஸ்டர்கிளாஸ்" : "⚡ ₹99 LIVE INTERACTIVE MASTERCLASS")
                : (isTa ? "⚡ இலவச நேரடி மாஸ்டர்கிளாஸ்" : "⚡ FREE LIVE INTERACTIVE MASTERCLASS")}
            </span>
            <h3 className={styles.ctaTitle}>
              {isTa
                ? "உங்கள் சர்க்கரை அளவையும் இயல்பு நிலைக்கு மாற்ற தயாரா?"
                : "Ready to start your own blood sugar remission journey?"}
            </h3>
            <p className={styles.ctaSub}>
              {isTa
                ? "டாக்டர் பிரவீன் ராஜ் MD அவர்களின் 2 மணி நேர நேரடி மாஸ்டர்கிளாஸில் இணையுங்கள்."
                : "Join Dr. Praveen Raj MD in a 2-hour clinical breakthrough session."}
            </p>
          </div>

          <button
            type="button"
            className={styles.ctaButton}
            onClick={() => {
              const label = IS_PAID
                ? (isTa ? "இப்போதே புக் செய்யுங்கள் — ₹99" : "Join Masterclass — ₹99")
                : (isTa ? "இப்போதே இலவசமாக இணையுங்கள்" : "Join Masterclass — FREE");
              trackCTAClick("testimonial cta", label, language);
              if (onRegisterClick) {
                onRegisterClick("testimonial cta");
              } else if (typeof window !== "undefined") {
                window.dispatchEvent(
                  new CustomEvent("open-register-modal", { detail: { source: "testimonial cta" } })
                );
              }
            }}
          >
            <span>{IS_PAID
              ? (isTa ? "இப்போதே புக் செய்யுங்கள் — ₹99" : "Join Masterclass — ₹99")
              : (isTa ? "இப்போதே இலவசமாக இணையுங்கள்" : "Join Masterclass — FREE")}
            </span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}


