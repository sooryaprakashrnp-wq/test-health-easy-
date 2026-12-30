"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Sparkles, ArrowRight, Flame } from "lucide-react";
import styles from "./Navbar.module.css";
import { useLanguage, getConsultationCtaText } from "../../context/LanguageContext";
import { trackCTAClick, CTASource } from "../../lib/client/analytics";
import { usePaidMode } from "../../hooks/usePaidMode";

interface NavbarProps {
  onRegisterClick?: (source?: CTASource) => void;
}

export default function Navbar({ onRegisterClick }: NavbarProps) {
  const { language, setLanguage, t, availableLanguages, isConsultation } = useLanguage();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isScrolledDown, setIsScrolledDown] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const lastScrollY = useRef(0);
  const langMenuRef = useRef<HTMLDivElement | null>(null);

  const isTa = language === "ta";
  const IS_PAID = usePaidMode();
  const seatsCount = t?.masterclass?.scarcity?.seatsLeft ?? 14;
  const masterclassCard = {
    title: isConsultation
      ? (isTa ? "நிபுணர் ஆலோசனை" : "Expert Consultation")
      : (isTa ? "நேரடி மாஸ்டர்கிளாஸ்" : "Live Masterclass"),
    priceSubtitle: IS_PAID
      ? (isTa ? "₹99 மட்டுமே" : "Only for ₹99")
      : (isTa ? "இலவசமாக இணையுங்கள்" : "Join for FREE"),
    btnText: isConsultation
      ? (isTa ? "முன்பதிவு செய்க" : "Book Now")
      : (isTa ? "இணையுங்கள்" : "Join Now"),
    seatsLeft: isTa
      ? `விரையுங்கள்! ${seatsCount} இடங்கள் மட்டுமே மீதமுள்ளன`
      : `Hurry! Only ${seatsCount} Seats Remaining — Fast Filling!`,
  };

  const navItems = [
    {
      name: t.nav.home || (language === "ta" ? "முகப்பு" : "Home"),
      href: "#home",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      ),
    },
    {
      name: t.nav.masterclass || t.nav.features || (language === "ta" ? "மாஸ்டர்கிளாஸ்" : "Masterclass"),
      href: "#masterclass",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      ),
    },
    {
      name: t.nav.transformation || (language === "ta" ? "மாற்றம்" : "Transformation"),
      href: "#transformation",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
          <polyline points="16 7 22 7 22 13" />
        </svg>
      ),
    },
    {
      name: t.nav.aboutDoctor || t.nav.about || (language === "ta" ? "மருத்துவர் பற்றி" : "About Doctor"),
      href: "#about",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      ),
    },
    {
      name: t.nav.experts || (language === "ta" ? "நிபுணர்கள்" : "Experts"),
      href: "#experts",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
    },
  ];

  // Close language dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setLangDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Escape key closes mobile side menu
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape") {
      setMobileMenuOpen(false);
      setLangDropdownOpen(false);
    }
  }, []);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 20);

      if (currentScrollY <= 30) {
        setIsScrolledDown(false);
      } else if (currentScrollY > lastScrollY.current + 6) {
        setIsScrolledDown(true);
      } else if (currentScrollY < lastScrollY.current - 6) {
        setIsScrolledDown(false);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent background scroll and broadcast when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      document.documentElement.setAttribute("data-mobile-menu", "open");
      window.dispatchEvent(new CustomEvent("mobile-menu-change", { detail: { open: true } }));
    } else {
      document.body.style.overflow = "unset";
      document.documentElement.removeAttribute("data-mobile-menu");
      window.dispatchEvent(new CustomEvent("mobile-menu-change", { detail: { open: false } }));
    }
    return () => {
      document.body.style.overflow = "unset";
      document.documentElement.removeAttribute("data-mobile-menu");
      window.dispatchEvent(new CustomEvent("mobile-menu-change", { detail: { open: false } }));
    };
  }, [mobileMenuOpen]);

  const handleDesktopCtaClick = (e: React.MouseEvent) => {
    e.preventDefault();
    trackCTAClick("menu cta", t.nav.getStarted || "Join Now", language);
    if (onRegisterClick) {
      onRegisterClick("menu cta");
    } else {
      const el = document.getElementById("masterclass");
      if (el) {
        const totalOffset = 50;
        const offsetPosition = el.getBoundingClientRect().top + window.pageYOffset - totalOffset;
        window.scrollTo({ top: Math.max(0, offsetPosition), behavior: "smooth" });
      }
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("open-register-modal", { detail: { source: "menu cta" } }));
      }
    }
  };

  const handleMobileCtaClick = (e: React.MouseEvent) => {
    e.preventDefault();
    trackCTAClick("menu cta", masterclassCard.btnText || "Join Now", language);
    if (onRegisterClick) {
      onRegisterClick("menu cta");
    } else {
      const el = document.getElementById("masterclass");
      if (el) {
        const totalOffset = 50;
        const offsetPosition = el.getBoundingClientRect().top + window.pageYOffset - totalOffset;
        window.scrollTo({ top: Math.max(0, offsetPosition), behavior: "smooth" });
      }
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("open-register-modal", { detail: { source: "menu cta" } }));
      }
    }
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMobileMenuOpen(false);
    if (href.startsWith("#")) {
      e.preventDefault();
      const targetId = href.replace("#", "");
      if (targetId === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        const totalOffset = 50;
        const elementPosition = targetEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - totalOffset;

        window.scrollTo({
          top: Math.max(0, offsetPosition),
          behavior: "smooth",
        });
      }
    }
  };

  return (
    <>
      {/* Fixed Main Header Wrapper */}
      <header className={`${styles.navContainer} ${isScrolled ? styles.headerScrolled : ""}`}>
        {/* =========================================================
            LEFT SECTION: LOGO (Clean Slate/Modern Brand)
            ========================================================= */}
        <motion.div
          className={styles.logoWrapper}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <Link
            href="#home"
            className={styles.logoLink}
            aria-label="HealthEazy Home"
            onClick={(e) => handleNavClick(e, "#home")}
          >
            <Image
              src="/logo/Healtheazy word logo.webp"
              alt="HealthEazy"
              width={200}
              height={72}
              className={styles.brandWordLogo}
              priority
            />
          </Link>
        </motion.div>

        {/* =========================================================
            RIGHT SECTION: Desktop Floating Nav + Mobile Hamburger
            ========================================================= */}
        <motion.div
          className={styles.rightSectionWrapper}
          initial={{ opacity: 0, y: -20 }}
          animate={{
            y: !mobileMenuOpen && isScrolledDown ? -100 : 0,
            opacity: !mobileMenuOpen && isScrolledDown ? 0 : 1,
            pointerEvents: !mobileMenuOpen && isScrolledDown ? "none" : "auto",
          }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 28,
          }}
        >
          {/* Desktop Navigation Island */}
          <nav className={`${styles.navIsland} ${isScrolled ? styles.scrolled : ""}`}>
            <ul className={styles.navLinksList}>
              {navItems.map((item, index) => (
                <li
                  key={item.href}
                  className={styles.navItem}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <Link
                    href={item.href}
                    className={styles.navLink}
                    onClick={(e) => handleNavClick(e, item.href)}
                  >
                    {item.name}
                  </Link>

                  {/* Framer Motion Clean Hover Pill */}
                  <AnimatePresence>
                    {hoveredIndex === index && (
                      <motion.div
                        layoutId="nav-clean-hover-pill"
                        className={styles.cleanHoverPill}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{
                          type: "spring",
                          stiffness: 450,
                          damping: 30,
                        }}
                      />
                    )}
                  </AnimatePresence>
                </li>
              ))}
            </ul>

            {/* Language Selector Dropdown (Clean Slate / Neutral Style) */}
            <div className={styles.langSelectorWrapper} ref={langMenuRef}>
              <button
                type="button"
                className={styles.langToggleBtn}
                onClick={() => setLangDropdownOpen((prev) => !prev)}
                aria-expanded={langDropdownOpen}
                aria-label="Select Language"
              >
                <span className={styles.langGlobeIcon}>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                </span>
                <span>{language === "ta" ? "தமிழ்" : "EN"}</span>
                <span className={`${styles.langChevron} ${langDropdownOpen ? styles.open : ""}`}>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </span>
              </button>

              <AnimatePresence>
                {langDropdownOpen && (
                  <motion.div
                    className={styles.langDropdownMenu}
                    initial={{ opacity: 0, y: 6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.16, ease: "easeOut" }}
                  >
                    {availableLanguages.map((item) => (
                      <button
                        key={item.code}
                        type="button"
                        className={`${styles.langDropdownItem} ${language === item.code ? styles.active : ""}`}
                        onClick={() => {
                          setLanguage(item.code);
                          setLangDropdownOpen(false);
                        }}
                      >
                        <span>{item.nativeLabel}</span>
                        {language === item.code && (
                          <span className={styles.activeCheckIcon}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          </span>
                        )}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Desktop High-Conversion CTA Button */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={styles.navCtaButton}
              onClick={handleDesktopCtaClick}
            >
              <span>
                {isConsultation
                  ? getConsultationCtaText(language)
                  : IS_PAID
                    ? (t.nav.getStarted)
                    : (isTa ? "இலவசமாக இணையுங்கள்" : "Join for FREE")}
              </span>
              <span className={styles.ctaIcon}>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </motion.button>
          </nav>

          {/* Mobile Right Controls: Compact Language + Hamburger Button */}
          <div className={styles.mobileActionsGroup}>
            {/* Quick Mobile Language Pill (Comfortably Sized & Readable) */}
            <button
              type="button"
              className={styles.mobileQuickLangBtn}
              onClick={() => setLanguage(language === "ta" ? "en" : "ta")}
              aria-label="Toggle language"
            >
              <span className={styles.mobileGlobeIcon}>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
              </span>
              <span className={styles.mobileLangText}>
                {language === "ta" ? "தமிழ்" : "EN"}
              </span>
            </button>

            {/* Mobile Menu Hamburger Toggle */}
            <button
              className={styles.mobileMenuToggle}
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open Navigation Side Menu"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </motion.div>
      </header>

      {/* =========================================================
          SLIDE-OUT SIDE MENU DRAWER & BACKDROP OVERLAY
          ========================================================= */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Dark Blur Backdrop Overlay */}
            <motion.div
              className={styles.sideMenuOverlay}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileMenuOpen(false)}
            />

            {/* Side Drawer Panel (Sliding in from Right) */}
            <motion.aside
              className={styles.sideDrawer}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                type: "spring",
                damping: 32,
                stiffness: 320,
              }}
              aria-label="Mobile Navigation Sidebar"
            >
              {/* 1. Drawer Header */}
              <div className={styles.drawerHeader}>
                <Link
                  href="#home"
                  className={styles.drawerBrand}
                  onClick={(e) => handleNavClick(e, "#home")}
                >
                  <Image
                    src="/logo/Healtheazy word logo.webp"
                    alt="HealthEazy"
                    width={130}
                    height={46}
                    className={styles.brandWordLogoDrawer}
                  />
                </Link>

                <button
                  className={styles.drawerCloseBtn}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation side menu"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>

              {/* 2. Scrollable Body */}
              <div className={styles.drawerBody}>
                {/* Navigation Menu List */}
                <nav className={styles.drawerNav}>
                  <ul className={styles.drawerLinksList}>
                    {navItems.map((item, idx) => (
                      <motion.li
                        key={item.href}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.04 * (idx + 1) }}
                      >
                        <Link
                          href={item.href}
                          className={styles.drawerNavLink}
                          onClick={(e) => handleNavClick(e, item.href)}
                        >
                          <span className={styles.drawerNavIcon}>{item.icon}</span>
                          <span className={styles.drawerNavText}>{item.name}</span>
                          <span className={styles.drawerNavChevron}>
                            <svg
                              width="15"
                              height="15"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <polyline points="9 18 15 12 9 6" />
                            </svg>
                          </span>
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                </nav>
              </div>

              {/* 3. Sticky Action Drawer Footer (Join Now section pinned at bottom) */}
              <div className={styles.drawerFooter}>
                <div
                  className={styles.drawerMasterclassCard}
                  onClick={(e) => {
                    setMobileMenuOpen(false);
                    handleMobileCtaClick(e);
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      setMobileMenuOpen(false);
                      handleMobileCtaClick(e as unknown as React.MouseEvent);
                    }
                  }}
                >
                  <div className={styles.drawerMcMainBar}>
                    <div className={styles.drawerMcPillGlow} />

                    {/* Dr. Praveen Embossed Cutout */}
                    <div className={styles.drawerMcAvatarContainer}>
                      <Image
                         src="/dr praveen_2.webp"
                  alt="Dr. Praveen Raj"
                        width={90}
                        height={90}
                        className={styles.drawerMcDoctorImg}
                        loading="lazy"
                      />
                    </div>

                    {/* Title & Price */}
                    <div className={styles.drawerMcInfoGroup}>
                      <span className={styles.drawerMcTitle}>{masterclassCard.title}</span>
                      <span className={styles.drawerMcPrice}>
                        {IS_PAID ? (
                          <>₹99 <s style={{ opacity: 0.5, fontSize: "0.82em", textDecoration: "line-through", textDecorationColor: "#ef4444" }}>{isConsultation ? "₹499" : "₹999"}</s> {isTa ? "மட்டுமே" : "only"}</>
                        ) : (
                          <>{isTa ? "இலவசமாக இணையுங்கள்" : "Join for FREE"}</>
                        )}
                      </span>
                    </div>

                    {/* Action Button */}
                    <div className={styles.drawerMcActionBtn}>
                      <div className={styles.drawerMcShimmer} />
                      <Sparkles size={13} />
                      <span>{masterclassCard.btnText}</span>
                      <ArrowRight size={14} className={styles.drawerMcArrow} />
                    </div>
                  </div>

                  {/* Attached Extended Bottom Urgency Bar */}
                  <div className={styles.drawerMcBottomBar}>
                    <span className={styles.drawerMcPulseDot} />
                    <Flame size={12} className={styles.drawerMcFlameIcon} />
                    <span className={styles.drawerMcBottomText}>{masterclassCard.seatsLeft}</span>
                  </div>
                </div>

                <div className={styles.drawerBadgeNote}>
                  <span>
                    {language === "ta"
                      ? "⭐ 4.9/5 மதிப்பீடு · 10,000+ சர்க்கரை நோயாளிகள்"
                      : "⭐ 4.9/5 Rating · 10,000+ Diabetic Lives Impacted"}
                  </span>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}