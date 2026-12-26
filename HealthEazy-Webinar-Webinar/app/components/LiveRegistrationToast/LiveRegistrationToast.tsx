"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./LiveRegistrationToast.module.css";
import { useLanguage } from "../../context/LanguageContext";

export interface ToastUser {
  name: string;
  city: string;
  time: string;
  action?: string;
}

export interface LiveRegistrationToastProps {
  /** Optional custom list of user activity notifications */
  users?: ToastUser[];
  /** Milliseconds between showing each toast. Default: 12000 (12 seconds) */
  intervalMs?: number;
  /** Milliseconds the toast stays visible before sliding out. Default: 4500 (4.5 seconds) */
  displayDurationMs?: number;
  /** Initial delay before the first toast appears. Default: 3000 (3 seconds) */
  initialDelayMs?: number;
  /** Position on the screen. Default: "bottom-right" */
  position?: "bottom-right" | "bottom-left" | "top-right" | "top-left";
  /** Theme visual variant. Default: "light" */
  variant?: "light" | "dark" | "glass" | "emerald";
  /** Leading icon / emoji. Default: "🔥" */
  icon?: React.ReactNode;
  /** Whether to show a close/dismiss button on the toast. Default: false */
  dismissable?: boolean;
  /** Callback triggered when clicking on the toast card */
  onClick?: () => void;
  /** Custom extra CSS className */
  className?: string;
  /** Custom inline styles */
  style?: React.CSSProperties;
}

const DEFAULT_USERS_EN: ToastUser[] = [
  { name: "Karthik R.", city: "Chennai", time: "2 mins ago" },
  { name: "Meenakshi S.", city: "Madurai", time: "4 mins ago" },
  { name: "Dr. Arvind P.", city: "Bengaluru", time: "6 mins ago" },
  { name: "Senthil Kumar", city: "Coimbatore", time: "8 mins ago" },
  { name: "Ananya Iyer", city: "Trichy", time: "11 mins ago" },
  { name: "Venkatesh N.", city: "Salem", time: "15 mins ago" },
];

const DEFAULT_USERS_TA: ToastUser[] = [
  { name: "கார்த்திக் R.", city: "சென்னை", time: "2 நிமிடம் முன்" },
  { name: "மீனாட்சி S.", city: "மதுரை", time: "4 நிமிடம் முன்" },
  { name: "டாக்டர் அரவிந்த் P.", city: "பெங்களூரு", time: "6 நிமிடம் முன்" },
  { name: "செந்தில் குமார்", city: "கோயம்புத்தூர்", time: "8 நிமிடம் முன்" },
  { name: "அனன்யா ஐயர்", city: "திருச்சி", time: "11 நிமிடம் முன்" },
  { name: "வெங்கடேஷ் N.", city: "சேலம்", time: "15 நிமிடம் முன்" },
];

export const LiveRegistrationToast: React.FC<LiveRegistrationToastProps> = ({
  users: customUsers,
  intervalMs = 12000,
  displayDurationMs = 4500,
  initialDelayMs = 3000,
  position = "bottom-right",
  variant = "light",
  icon = "🔥",
  dismissable = false,
  onClick,
  className = "",
  style,
}) => {
  let language = "en";
  try {
    const langContext = useLanguage();
    if (langContext && langContext.language) {
      language = langContext.language;
    }
  } catch {
    language = "en";
  }

  const defaultList = language === "ta" ? DEFAULT_USERS_TA : DEFAULT_USERS_EN;
  const userList = customUsers && customUsers.length > 0 ? customUsers : defaultList;

  const [currentUser, setCurrentUser] = useState<ToastUser | null>(null);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    if (isDismissed || userList.length === 0) return;

    let index = 0;
    let hideTimer: NodeJS.Timeout;

    const showNextUser = () => {
      setCurrentUser(userList[index % userList.length]);
      index++;

      hideTimer = setTimeout(() => {
        setCurrentUser(null);
      }, displayDurationMs);
    };

    // First appearance after initial delay
    const initialTimer = setTimeout(() => {
      showNextUser();
    }, initialDelayMs);

    // Recurring interval
    const intervalTimer = setInterval(() => {
      showNextUser();
    }, intervalMs);

    return () => {
      clearTimeout(initialTimer);
      clearTimeout(hideTimer);
      clearInterval(intervalTimer);
    };
  }, [userList, intervalMs, displayDurationMs, initialDelayMs, isDismissed]);

  const handleToastClick = () => {
    if (onClick) {
      onClick();
    } else {
      // Default action: smooth scroll to masterclass registration section
      const masterclassEl = document.getElementById("masterclass");
      if (masterclassEl) {
        masterclassEl.scrollIntoView({ behavior: "smooth" });
      }
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("open-register-modal"));
      }
    }
  };

  const handleDismiss = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentUser(null);
    setIsDismissed(true);
  };

  const positionClass =
    position === "bottom-left"
      ? styles.bottomLeft
      : position === "top-right"
        ? styles.topRight
        : position === "top-left"
          ? styles.topLeft
          : styles.bottomRight;

  const variantClass =
    variant === "dark"
      ? styles.dark
      : variant === "glass"
        ? styles.glass
        : variant === "emerald"
          ? styles.emerald
          : styles.light;

  return (
    <div className={`${styles.toastContainer} ${positionClass}`}>
      <AnimatePresence>
        {currentUser && !isDismissed && (
          <motion.div
            className={`${styles.toastCard} ${variantClass} ${className}`}
            style={style}
            onClick={handleToastClick}
            initial={{ opacity: 0, y: 35, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.92 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            role="status"
            aria-live="polite"
          >
            {icon && (
              <div className={styles.iconWrapper}>
                {typeof icon === "string" ? (
                  <span className={styles.toastFire}>{icon}</span>
                ) : (
                  icon
                )}
              </div>
            )}

            <div className={styles.textContent}>
              <strong className={styles.userName}>{currentUser.name}</strong>{" "}
              <span className={styles.userCity}>
                {language === "ta" ? `(${currentUser.city})` : `from ${currentUser.city}`}
              </span>{" "}
              <span className={styles.actionTag}>
                {currentUser.action || (language === "ta" ? "இணைந்தார்" : "just booked")}
              </span>{" "}
              <span className={styles.timeTag}>({currentUser.time})</span>
            </div>

            {dismissable && (
              <button
                type="button"
                className={styles.dismissBtn}
                onClick={handleDismiss}
                aria-label="Dismiss notification"
              >
                ✕
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LiveRegistrationToast;
