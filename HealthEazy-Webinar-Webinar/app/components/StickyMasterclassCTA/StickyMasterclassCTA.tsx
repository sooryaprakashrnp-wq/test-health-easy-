"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles, Flame } from "lucide-react";
import styles from "./StickyMasterclassCTA.module.css";
import { useLanguage } from "../../context/LanguageContext";
import { trackCTAClick, CTASource } from "../../lib/analytics";
import { usePaidMode } from "../../hooks/usePaidMode";

interface StickyMasterclassCTAProps {
  /** Optional click callback. Defaults to smooth scrolling to `#masterclass` */
  onRegisterClick?: (source?: CTASource) => void;
  /** Scroll distance threshold in pixels before the sticky CTA appears */
  showAfterScroll?: number;
}

export default function StickyMasterclassCTA({
  onRegisterClick,
  showAfterScroll = 200,
}: StickyMasterclassCTAProps) {
  const { language, t, isConsultation } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Listen for mobile side navigation open/close events
  useEffect(() => {
    const handleMobileMenuChange = (e: Event) => {
      const customEvent = e as CustomEvent<{ open: boolean }>;
      setIsMobileMenuOpen(Boolean(customEvent.detail?.open));
    };

    // Also check current attribute if side menu was already open on mount
    if (typeof document !== "undefined") {
      setIsMobileMenuOpen(document.documentElement.getAttribute("data-mobile-menu") === "open");
    }

    window.addEventListener("mobile-menu-change", handleMobileMenuChange);
    return () => {
      window.removeEventListener("mobile-menu-change", handleMobileMenuChange);
    };
  }, []);

  // Monitor scroll position: show after hero section, hide when reaching footer
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;

          // 1. Hide while user is still in the Hero section (#home)
          const heroSection = document.getElementById("home");
          const isInHero = heroSection
            ? heroSection.getBoundingClientRect().bottom > 80
            : scrollY <= showAfterScroll;

          // 2. Hide when user reaches the Footer section
          const footerSection =
            document.getElementById("contact") || document.querySelector("footer");
          const isInFooter = footerSection
            ? footerSection.getBoundingClientRect().top < window.innerHeight - 30
            : false;

          // Display continuously throughout the page after hero, except when footer is in view
          setIsVisible(!isInHero && !isInFooter);

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [showAfterScroll]);

  const [isModalOpen, setIsModalOpen] = useState(false);

  // Listen for registration modal open/close
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsModalOpen(document.documentElement.getAttribute("data-modal-open") === "true");
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-modal-open"],
    });
    return () => observer.disconnect();
  }, []);

  const handleClick = (e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
    }
    trackCTAClick("sticky cta", content.btnText || "Join Now", language);
    if (onRegisterClick) {
      onRegisterClick("sticky cta");
    } else if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-register-modal", { detail: { source: "sticky cta" } }));
    }
  };

  const isTa = language === "ta";
  const IS_PAID = usePaidMode();
  const seatsCount = t?.masterclass?.scarcity?.seatsLeft ?? 14;

  // Clean copy
  const content = {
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

  // Hide on page when side drawer or modal is open
  const shouldRender = isVisible && !isMobileMenuOpen && !isModalOpen;

  return (
    <div className={styles.stickyWrapper} aria-live="polite">
      <AnimatePresence>
        {shouldRender && (
          <motion.div
            key="attached-masterclass-pill-card"
            className={styles.attachedPillCard}
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.92 }}
            whileHover={{ scale: 1.025, y: -4 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 420, damping: 26 }}
            onClick={handleClick}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                handleClick();
              }
            }}
          >
            {/* 1. Main Upper Bar: Doctor + Details + CTA */}
            <div className={styles.mainBar}>
              {/* Ambient emerald backdrop glow */}
              <div className={styles.pillGlow} />

              {/* Real Dr. Praveen Image (Embossed & Bottom Fade) */}
              <div className={styles.embossAvatarContainer}>
                <Image
                  src="/dr praveen_2.webp"
                  alt="Dr. Praveen Raj"
                  width={60}
                  height={60}
                  className={styles.doctorCutoutImg}
                  // loading="lazy"
                  sizes="60px"
                />
              </div>

              {/* Clean Text: Live Masterclass & price */}
              <div className={styles.infoGroup}>
                <span className={styles.mainTitle}>{content.title}</span>
                <div className={styles.priceSubtitle}>
                  {IS_PAID ? (
                    <>
                      <s className={styles.priceOriginal}>{isConsultation ? "₹499" : "₹999"}</s>
                      <span className={styles.priceCurrent}>₹99</span>
                      <span className={styles.priceNote}>{isTa ? "மட்டுமே" : "only"}</span>
                    </>
                  ) : (
                    <span className={styles.priceCurrent}>{isTa ? "இலவசமாக இணையுங்கள்" : "Join for FREE"}</span>
                  )}
                </div>
              </div>

              {/* Action Button with Arrow and Light Sweep */}
              <div className={styles.actionBtn}>
                <div className={styles.shimmer} />
                <Sparkles size={14} />
                <span>{content.btnText}</span>
                <ArrowRight size={15} className={styles.arrowIcon} />
              </div>
            </div>

            {/* 2. Bottom Attached Extended Urgency Strip (Red Background) */}
            <div className={styles.extendedBottomBar}>
              <span className={styles.seatsPulseDot} />
              <Flame size={12} className={styles.flameIcon} />
              <span className={styles.extendedBottomText}>{content.seatsLeft}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
