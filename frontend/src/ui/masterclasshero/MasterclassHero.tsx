"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import type { MasterclassCopy } from "../../config/masterclassContent";
import DoctorPortraitCard from "../doctorportraitcard/DoctorPortraitCard";
import HeroContent from "../herocontent/HeroContent";
import HeroInfoBar from "../heroinfobar/HeroInfoBar";
import HeroLeaves from "../heroleaves/HeroLeaves";
import HeroNavbar from "../heronavbar/HeroNavbar";
import type { NavLinkItem } from "../heronavbar/HeroNavbar";
import styles from "../styles/MasterclassHero.module.css";

const MobileNavDrawer = dynamic(() => import("../mobilenavdrawer/MobileNavDrawer"), {
  ssr: false,
});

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
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const navLinks: NavLinkItem[] = [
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
    if (!href.startsWith("#")) return;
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
  };

  return (
    <>
      <HeroNavbar
        scrolled={scrolled}
        isTa={isTa}
        navLinks={navLinks}
        onNavClick={handleNavClick}
        onToggleLanguage={onToggleLanguage}
        onRegisterClick={onRegisterClick}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
      />

      {mobileMenuOpen ? (
        <MobileNavDrawer
          isOpen={mobileMenuOpen}
          isTa={isTa}
          navLinks={navLinks}
          onClose={() => setMobileMenuOpen(false)}
          onNavClick={handleNavClick}
          onRegisterClick={onRegisterClick}
        />
      ) : null}

      <section className={styles.heroSection} id="home">
        <HeroLeaves />
        <div className={`${styles.container} ${styles.heroContainer}`}>
          <div className={styles.heroGrid}>
            <HeroContent isTa={isTa} onRegisterClick={onRegisterClick} />
            <DoctorPortraitCard
              doctorName={hero.doctorName}
              doctorImage={hero.doctorImage}
              isTa={isTa}
            />
          </div>
          <HeroInfoBar isTa={isTa} onScrollClick={handleNavClick} />
        </div>
      </section>
    </>
  );
}
