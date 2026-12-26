"use client";

import { useEffect, useRef } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { trackSectionView, SectionViewEvent } from "../../lib/analytics";

interface SectionConfig {
  id: string;
  eventName: SectionViewEvent;
  threshold?: number;
}

const SECTIONS: SectionConfig[] = [
  { id: "home", eventName: "hero viewed", threshold: 0.2 },
  { id: "masterclass", eventName: "masterclass viewed", threshold: 0.1 },
  { id: "experts", eventName: "experts viewed", threshold: 0.1 },
  { id: "wall-of-love", eventName: "testimonial viewed", threshold: 0.1 },
  { id: "contact", eventName: "footer reached", threshold: 0.1 },
];

export default function CheckpointTracker() {
  const { language } = useLanguage();
  const firedRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      return;
    }

    const observers: IntersectionObserver[] = [];
    const intervals: NodeJS.Timeout[] = [];

    SECTIONS.forEach(({ id, eventName, threshold = 0.1 }) => {
      if (firedRef.current.has(eventName)) return;

      const attachObserver = (el: HTMLElement) => {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting && !firedRef.current.has(eventName)) {
                firedRef.current.add(eventName);
                trackSectionView(eventName, language);
                observer.disconnect();
              }
            });
          },
          { threshold }
        );
        observer.observe(el);
        observers.push(observer);
      };

      const existingEl = document.getElementById(id);
      if (existingEl) {
        attachObserver(existingEl);
      } else {
        // Poller in case the lazy viewport element renders after user scrolls
        const interval = setInterval(() => {
          const el = document.getElementById(id);
          if (el && !firedRef.current.has(eventName)) {
            clearInterval(interval);
            attachObserver(el);
          }
        }, 800);
        intervals.push(interval);

        setTimeout(() => clearInterval(interval), 20000);
      }
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
      intervals.forEach((inv) => clearInterval(inv));
    };
  }, [language]);

  return null;
}
