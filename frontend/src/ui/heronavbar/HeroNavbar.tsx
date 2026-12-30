"use client";

import React from "react";
import Image from "next/image";
import { Calendar, Globe, Menu } from "lucide-react";
import styles from "../styles/MasterclassHero.module.css";

export interface NavLinkItem {
  href: string;
  label: string;
  active: boolean;
}

interface HeroNavbarProps {
  scrolled: boolean;
  isTa: boolean;
  navLinks: NavLinkItem[];
  onNavClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
  onToggleLanguage: () => void;
  onRegisterClick: () => void;
  onOpenMobileMenu: () => void;
}

export default function HeroNavbar({
  scrolled,
  isTa,
  navLinks,
  onNavClick,
  onToggleLanguage,
  onRegisterClick,
  onOpenMobileMenu,
}: HeroNavbarProps) {
  return (
    <header
      className={`${styles.navbar} ${scrolled ? styles.navbarScrolled : ""}`}
    >
      <div className={`${styles.container} ${styles.navInner}`}>
        <a
          href="#home"
          className={styles.brand}
          onClick={(e) => onNavClick(e, "#home")}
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
              {isTa
                ? "சர்க்கரை நோய் பராமரிப்பு எளிமையானது"
                : "Diabetes Care Made Easy"}
            </span>
          </span>
        </a>

        <nav className={styles.navLinks} aria-label="Main navigation">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`${styles.navLink} ${item.active ? styles.navLinkActive : ""}`}
              onClick={(e) => onNavClick(e, item.href)}
            >
              {item.label}
            </a>
          ))}
        </nav>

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
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
          >
            <Menu size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
