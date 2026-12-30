"use client";

import React from "react";
import Link from "next/link";
import styles from "./Footer.module.css";
import { useLanguage } from "../../context/LanguageContext";
import { trackWhatsAppClick } from "../../lib/client/analytics";

interface FooterProps {
  onRegisterClick?: () => void;
}

export default function Footer({ onRegisterClick }: FooterProps) {
  const { language } = useLanguage();
  const isTamil = language === "ta";

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const sections = [
    { label: isTamil ? "முகப்பு" : "Home", href: "#home" },
    // { label: isTamil ? "3 ரகசியங்கள்" : "3 Secrets", href: "#features" },
    { label: isTamil ? "மருத்துவர்" : "Doctor", href: "#about" },
    {
      label: isTamil ? "மாஸ்டர்கிளாஸ்" : "Masterclass",
      href: "#masterclass",
      onClick: onRegisterClick,
    },
    { label: isTamil ? "கேள்வி-பதில்" : "FAQ", href: "#faq" },
  ];

  const waMsg = isTamil
    ? "வணக்கம், HealthEazy மாஸ்டர்கிளாஸ் பற்றிய தகவல் அறிய விரும்புகிறேன்."
    : "Hello, I would like to know more about the HealthEazy Masterclass.";

  const socials = [
    {
      name: "WhatsApp",
      href: `https://wa.me/919043776890?text=${encodeURIComponent(waMsg)}`,
      hoverClass: styles.whatsappHover,
      icon: (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      ),
    },
    {
      name: "YouTube",
      href: "https://www.youtube.com/@HealthEazy.Official/",
      hoverClass: styles.youtubeHover,
      icon: (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
      ),
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/healtheazy_official/",
      hoverClass: styles.instagramHover,
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
        </svg>
      ),
    },
  ];

  return (
    <footer className={styles.footerSection} id="contact">
      <div className={styles.footerContainer}>
        <div className={styles.topRow}>
          {/* Brand Logo */}
          <Link href="#top" className={styles.logoText} onClick={scrollToTop}>
            healtheazy<span className={styles.logoDot}>.</span>
          </Link>

          {/* Minimal Section Titles */}
          <nav aria-label="Footer Section Navigation" className={styles.sectionNav}>
            {sections.map((item, idx) => (
              <React.Fragment key={item.href}>
                {idx > 0 && <span className={styles.divider}>•</span>}
                {item.onClick ? (
                  <button
                    type="button"
                    className={styles.navLink}
                    onClick={(e) => {
                      e.preventDefault();
                      item.onClick?.();
                    }}
                  >
                    {item.label}
                  </button>
                ) : (
                  <Link href={item.href} className={styles.navLink}>
                    {item.label}
                  </Link>
                )}
              </React.Fragment>
            ))}
          </nav>

          {/* Social Media Links */}
          <div className={styles.socialNav} aria-label="Social Media Links">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.socialBtn} ${social.hoverClass}`}
                aria-label={social.name}
                onClick={
                  social.name === "WhatsApp"
                    ? () => trackWhatsAppClick("footer", language)
                    : undefined
                }
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Minimal Bottom Bar */}
        <div className={styles.bottomRow}>
          <p className={styles.copyrightText}>
            © {new Date().getFullYear()} HealthEazy. {isTamil ? "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை." : "All rights reserved."}
          </p>
        </div>
      </div>
    </footer>
  );
}
