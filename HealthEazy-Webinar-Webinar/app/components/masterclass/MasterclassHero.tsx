"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Calendar,
  ChevronDown,
  Clock,
  Globe,
  Menu,
  Mic,
  Radio,
  X,
} from "lucide-react";
import { WEBINAR_CONFIG } from "../../webinar.config";
import type { MasterclassCopy } from "../../lib/masterclassContent";
import styles from "./MasterclassHero.module.css";

interface MasterclassHeroProps {
  nav: MasterclassCopy["nav"];
  hero: MasterclassCopy["hero"];
  lang?: "en" | "ta";
  onToggleLanguage: () => void;
  onRegisterClick: () => void;
}

export default function MasterclassHero({
  nav,
  hero,
  lang = "en",
  onToggleLanguage,
  onRegisterClick,
}: MasterclassHeroProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isTa = lang === "ta";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { href: "#home", label: isTa ? "முகப்பு" : "Home", active: true },
    { href: "#outcomes", label: isTa ? "பற்றி" : "About", active: false },
    { href: "#syllabus", label: nav.syllabus, active: false },
    { href: "#experts", label: isTa ? "நிபுணர்" : "Expert", active: false },
    { href: "#before-you-join", label: isTa ? "கேள்விகள்" : "FAQ", active: false },
  ];

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setMobileMenuOpen(false);
    if (href.startsWith("#")) {
      e.preventDefault();
      if (href === "#home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const target = document.querySelector(href);
      if (target) {
        const y = target.getBoundingClientRect().top + window.scrollY - 76;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      }
    }
  };

  return (
    <>
      {/* ── Sticky Navigation Bar ──────────────────────────────────────── */}
      <header
        className={`${styles.navbar} ${scrolled ? styles.navbarScrolled : ""}`}
      >
        <div className={`${styles.container} ${styles.navInner}`}>
          {/* Real HealthEazy Brand Logo */}
          <a
            href="#home"
            className={styles.brand}
            onClick={(e) => handleNavClick(e, "#home")}
            aria-label="HealthEazy Home"
          >
            <Image
              src="/logo/healtheazy logo.webp"
              alt="HealthEazy Logo"
              width={44}
              height={44}
              className={styles.brandRealLogo}
              priority
            />
            <span className={styles.brandText}>
              <span className={styles.brandName}>HealthEazy</span>
              <span className={styles.brandTagline}>
                {isTa ? "சர்க்கரை நோய் பராமரிப்பு எளிமையானது" : "Diabetes Care Made Easy"}
              </span>
            </span>
          </a>

          {/* Center Nav Links */}
          <nav className={styles.navLinks} aria-label="Main navigation">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`${styles.navLink} ${item.active ? styles.navLinkActive : ""}`}
                onClick={(e) => handleNavClick(e, item.href)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Actions: Language Toggle + Register Button + Mobile Menu */}
          <div className={styles.navActions}>
            <button
              type="button"
              onClick={onToggleLanguage}
              className={styles.langBtn}
              aria-label="Switch language between English and Tamil"
            >
              <Globe size={15} aria-hidden="true" />
              <span>
                <span className={!isTa ? styles.langActive : styles.langMuted}>
                  EN
                </span>
                <span className={styles.langDivider}> | </span>
                <span className={isTa ? styles.langActive : styles.langMuted}>
                  தமிழ்
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={onRegisterClick}
              className={styles.navCtaBtn}
            >
              <Calendar size={16} aria-hidden="true" />
              <span>{isTa ? "இலவசப் பதிவு" : "Register for FREE"}</span>
            </button>

            <button
              type="button"
              className={styles.mobileMenuBtn}
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              className={styles.mobileDrawerOverlay}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.aside
              className={styles.mobileDrawer}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 320 }}
              aria-label="Mobile menu"
            >
              <div className={styles.drawerHeader}>
                <span className={styles.brandName}>HealthEazy</span>
                <button
                  type="button"
                  className={styles.drawerCloseBtn}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>
              <nav className={styles.drawerNav}>
                {navLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className={styles.drawerLink}
                    onClick={(e) => handleNavClick(e, item.href)}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <div className={styles.drawerFooter}>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onRegisterClick();
                  }}
                  className={styles.drawerCtaBtn}
                >
                  <Calendar size={17} aria-hidden="true" />
                  <span>{isTa ? "இலவசமாகப் பதிவு செய்யுங்கள்" : "Register for FREE"}</span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* ── Split-Screen Hero Section ──────────────────────────────────── */}
      <section className={styles.heroSection} id="home">
        {/* Decorative Botanical Leaf Accents */}
        <svg className={styles.leafTopLeft} viewBox="0 0 120 160" fill="none" aria-hidden="true">
          <path d="M-10 10C45 12 85 52 72 112C22 102 -8 62 -10 10Z" fill="#1d4ed8" fillOpacity="0.32" />
          <path d="M12 -8C58 2 88 32 95 76C52 72 18 42 12 -8Z" fill="#1e40af" fillOpacity="0.28" />
          <path d="M-8 64C34 72 58 102 52 146C14 138 -10 106 -8 64Z" fill="#2563eb" fillOpacity="0.28" />
        </svg>
        <svg className={styles.leafTopRight} viewBox="0 0 100 120" fill="none" aria-hidden="true">
          <path d="M100 10C58 18 32 52 44 96C82 86 106 52 100 10Z" fill="#1d4ed8" fillOpacity="0.24" />
        </svg>
        <svg className={styles.leafBottomRight} viewBox="0 0 120 150" fill="none" aria-hidden="true">
          <path d="M128 24C72 34 38 78 52 136C100 122 130 78 128 24Z" fill="#1e40af" fillOpacity="0.26" />
          <path d="M120 74C78 80 54 108 62 146C96 140 120 112 120 74Z" fill="#2563eb" fillOpacity="0.28" />
        </svg>

        <div className={`${styles.container} ${styles.heroContainer}`}>
          <div className={styles.heroGrid}>
            {/* ── LEFT SIDE (55%) ──────────────────────────────────────── */}
            <motion.div
              className={styles.heroLeft}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Small Live Badge */}
              <div className={styles.liveBadge}>
                <span className={styles.liveBadgeDotWrap} aria-hidden="true">
                  <span className={styles.liveBadgePing} />
                  <span className={styles.liveBadgeDot} />
                </span>
                <span>
                  {isTa
                    ? "இலவச நேரலை சர்க்கரை நோய் மாஸ்டர்கிளாஸ்"
                    : "FREE LIVE DIABETES MASTERCLASS"}
                </span>
                <Radio size={15} className={styles.liveBadgeRadio} aria-hidden="true" />
              </div>

              {/* Main Heading */}
              <h1 className={styles.heroTitle}>
                {isTa ? (
                  <>
                    உங்கள் இரத்த சர்க்கரையைக்{" "}
                    <span className={styles.heroTitleHighlight}>
                      கட்டுப்படுத்துங்கள்,
                    </span>{" "}
                    <span className={styles.heroUnderlineWord}>
                      ஒவ்வொரு அடியாக.
                      <svg
                        className={styles.heroUnderlineSvg}
                        viewBox="0 0 220 16"
                        fill="none"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M4 11C58 4 146 3 216 10"
                          stroke="#1d4ed8"
                          strokeWidth="4.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </>
                ) : (
                  <>
                    Take Control of Your Blood Sugar,{" "}
                    <span className={styles.heroTitleHighlight}>
                      One Step at a{" "}
                    </span>
                    <span className={styles.heroUnderlineWord}>
                      Time.
                      <svg
                        className={styles.heroUnderlineSvg}
                        viewBox="0 0 180 16"
                        fill="none"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M4 12C48 4 122 3 176 9"
                          stroke="#1e40af"
                          strokeWidth="5"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </>
                )}
              </h1>

              {/* Subtitle */}
              <p className={styles.heroSubtitle}>
                {isTa
                  ? "அன்றாட தென்னிந்திய உணவு மற்றும் வாழ்க்கை முறையை மையமாகக் கொண்ட, மருத்துவர் வழிநடத்தும் தமிழ் சர்க்கரை நோய் கல்வி."
                  : "Doctor-Led Diabetes Education in Tamil, Designed Around Everyday South Indian Food and Lifestyle."}
              </p>

              {/* CTA Button */}
              <div className={styles.heroButtons}>
                <button
                  type="button"
                  onClick={onRegisterClick}
                  className={styles.primaryBtn}
                >
                  <Calendar size={19} aria-hidden="true" />
                  <span>{isTa ? "இலவசமாகப் பதிவு செய்க" : "Register for FREE"}</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              </div>

              {/* Trust Indicators Row (2 balanced items) */}
              <div className={styles.trustRow}>
                <div className={styles.trustItem}>
                  <span className={styles.trustIconWrap} aria-hidden="true">
                    <BadgeCheck size={18} />
                  </span>
                  <span className={styles.trustText}>
                    {isTa ? "100% இலவசப் பதிவு" : "100% Free Registration"}
                  </span>
                </div>

                <div className={styles.trustItem}>
                  <span className={styles.trustIconWrap} aria-hidden="true">
                    <Mic size={18} />
                  </span>
                  <span className={styles.trustText}>
                    {isTa ? "நேரலை தமிழ் வகுப்பு" : "Live Tamil Session"}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* ── RIGHT SIDE (45%) ─────────────────────────────────────── */}
            <div className={styles.heroRight}>
              {/* Animated Concentric Green Rings */}
              <div className={styles.ringsWrap} aria-hidden="true">
                <div className={styles.ringOuter} />
                <div className={styles.ringMid} />
                <div className={styles.ringInner} />
              </div>

              {/* Doctor's Highlighted Portrait Frame */}
              <motion.div
                className={styles.doctorStage}
                initial={{ opacity: 0, x: 32 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
              >
                <Image
                  src={hero.doctorImage || "/dr praveen_2.webp"}
                  alt={hero.doctorName}
                  fill
                  priority
                  sizes="(max-width: 639px) 300px, (max-width: 979px) 360px, 410px"
                  className={styles.doctorImg}
                />
              </motion.div>

              {/* Doctor Name Card */}
              <motion.div
                className={styles.doctorNameCard}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <h2 className={styles.doctorName}>{hero.doctorName}</h2>
                <p className={styles.doctorRole}>
                  {isTa
                    ? "சர்க்கரை நோய் & வாழ்க்கைமுறை நிபுணர்"
                    : "Diabetes & Lifestyle Health Expert"}
                </p>
              </motion.div>
            </div>
          </div>

          {/* ── Compact Masterclass Info Bar (Date & Time only) ────────── */}
          <motion.div
            className={styles.infoBarWrap}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className={styles.infoBar}>
              {/* Date */}
              <div className={styles.infoSegment}>
                <Calendar
                  size={22}
                  className={styles.infoIconGreen}
                  aria-hidden="true"
                />
                <div>
                  <span className={styles.infoLabel}>
                    {isTa ? "அடுத்த மாஸ்டர்கிளாஸ்" : "Next Masterclass"}
                  </span>
                  <span className={styles.infoValue}>
                    {isTa ? WEBINAR_CONFIG.eventDateTa : WEBINAR_CONFIG.eventDate}
                  </span>
                </div>
              </div>

              {/* Time */}
              <div className={`${styles.infoSegment} ${styles.infoSegmentLast}`}>
                <Clock
                  size={22}
                  className={styles.infoIconGreen}
                  aria-hidden="true"
                />
                <div>
                  <span className={styles.infoValue}>
                    {isTa ? WEBINAR_CONFIG.eventTimeTa : WEBINAR_CONFIG.eventTime}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Subtle Scroll Indicator */}
          <div className={styles.scrollIndicator}>
            <a
              href="#outcomes"
              className={styles.scrollIndicatorLink}
              onClick={(e) => handleNavClick(e, "#outcomes")}
              aria-label="Scroll to explore the masterclass"
            >
              <ChevronDown size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
