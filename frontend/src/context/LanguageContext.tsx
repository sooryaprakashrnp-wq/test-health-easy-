"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Language, ContentData, getContent, languagesList } from "../services/contentService";
import { trackLanguageSwitch, trackLanguageView } from "../utils/analytics";
import { NRI_CONFIG } from "../../../backend/src/config/nri.config";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: ContentData;
  availableLanguages: typeof languagesList;
  isPaid: boolean;
  isConsultation: boolean;
  isNri: boolean;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({
  children,
  isPaid = false,
}: {
  children: ReactNode;
  isPaid?: boolean;
}) => {
  const pathname = usePathname();
  const isConsultation =
    pathname === "/consultation" || Boolean(pathname?.startsWith("/consultation/"));
  const isNri =
    pathname === "/nri" || Boolean(pathname?.startsWith("/nri/"));
  const effectiveIsPaid = isConsultation ? true : isNri ? NRI_CONFIG.isPaid : isPaid;

  // PDF rule: Tamil (?lang=tam) is the default; ?lang=eng shows English.
  const [language, setLanguageState] = useState<Language>("ta");

  useEffect(() => {
    let activeLang: Language = "ta";
    try {
      const params = new URLSearchParams(window.location.search);
      const q = (params.get("lang") || "").toLowerCase();
      if (q === "eng" || q === "en") {
        activeLang = "en";
      } else if (q === "tam" || q === "ta") {
        activeLang = "ta";
      }
    } catch {
      // Fallback to Tamil default
    }
    setLanguageState(activeLang);
    trackLanguageView(activeLang);
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = language;
      document.documentElement.setAttribute("data-lang", language);
      document.body.dataset.paid = effectiveIsPaid ? "true" : "false";
    }
  }, [language, effectiveIsPaid]);

  const setLanguage = (lang: Language) => {
    setLanguageState((prev) => {
      if (lang !== prev) {
        trackLanguageSwitch(prev, lang);
        trackLanguageView(lang);
      }
      return lang;
    });
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", lang === "en" ? "eng" : "tam");
      window.history.replaceState(window.history.state, "", url.toString());
    } catch {
      // Ignore history update errors
    }
  };

  const toggleLanguage = () => {
    setLanguageState((prev) => {
      const next: Language = prev === "ta" ? "en" : "ta";
      trackLanguageSwitch(prev, next);
      trackLanguageView(next);
      try {
        const url = new URL(window.location.href);
        url.searchParams.set("lang", next === "en" ? "eng" : "tam");
        window.history.replaceState(window.history.state, "", url.toString());
      } catch {
        // Ignore history update errors
      }
      return next;
    });
  };

  const t = getContent(language);

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t,
        availableLanguages: languagesList,
        isPaid: effectiveIsPaid,
        isConsultation,
        isNri,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};

export const usePaidMode = (): boolean => {
  const context = useContext(LanguageContext);
  if (context) {
    return context.isPaid;
  }
  if (typeof document !== "undefined") {
    return document.body?.dataset?.paid === "true";
  }
  return false;
};

export const useConsultationMode = (): boolean => {
  const context = useContext(LanguageContext);
  return context?.isConsultation ?? false;
};

export const useNriMode = (): boolean => {
  const context = useContext(LanguageContext);
  return context?.isNri ?? false;
};

export const getConsultationCtaText = (language: Language): string =>
  language === "ta"
    ? "நிபுணர் ஆலோசனை முன்பதிவு — ₹99"
    : "Book Expert Consultation — ₹99";
