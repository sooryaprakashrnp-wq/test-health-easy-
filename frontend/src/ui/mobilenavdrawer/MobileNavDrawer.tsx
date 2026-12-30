"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, X } from "lucide-react";
import type { NavLinkItem } from "../heronavbar/HeroNavbar";
import styles from "../styles/MasterclassHero.module.css";

interface MobileNavDrawerProps {
  isOpen: boolean;
  isTa: boolean;
  navLinks: NavLinkItem[];
  onClose: () => void;
  onNavClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
  onRegisterClick: () => void;
}

export default function MobileNavDrawer({
  isOpen,
  isTa,
  navLinks,
  onClose,
  onNavClick,
  onRegisterClick,
}: MobileNavDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className={styles.mobileDrawerOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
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
                onClick={onClose}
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
                  onClick={(e) => onNavClick(e, item.href)}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className={styles.drawerFooter}>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRegisterClick();
                }}
                className={styles.drawerCtaBtn}
              >
                <Calendar size={17} aria-hidden="true" />
                <span>
                  {isTa ? "இலவசமாகப் பதிவு செய்யுங்கள்" : "Register for FREE"}
                </span>
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
