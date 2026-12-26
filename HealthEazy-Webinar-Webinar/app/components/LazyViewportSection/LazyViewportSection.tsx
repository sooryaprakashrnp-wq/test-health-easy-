"use client";

import React, { useState, useEffect, useRef } from "react";
import styles from "./LazyViewportSection.module.css";

export interface LazyViewportSectionProps {
  children: React.ReactNode;
  /** Estimated minimum height to avoid Cumulative Layout Shift (CLS) before mounting */
  minHeight?: string | number;
  /** Distance outside the viewport to trigger loading (default: 300px ahead) */
  rootMargin?: string;
  /** Intersection threshold (default: 0.01) */
  threshold?: number;
  /** Unique anchor id for navigation links (#transformation, #masterclass, etc.) */
  id?: string;
  /** Optional custom CSS class name */
  className?: string;
  /** Event names that immediately force-mount this section (e.g. "open-register-modal") */
  forceMountOnEvent?: string | string[];
  /** Whether to apply a subtle fade-in animation on mount */
  revealAnimation?: boolean;
}

export default function LazyViewportSection({
  children,
  minHeight = "400px",
  rootMargin = "300px 0px",
  threshold = 0.01,
  id,
  className = "",
  forceMountOnEvent,
  revealAnimation = true,
}: LazyViewportSectionProps) {
  const [isMounted, setIsMounted] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pendingEventRef = useRef<string | null>(null);

  useEffect(() => {
    if (isMounted) return;

    // 1. If page loaded directly with this hash anchor, mount immediately
    if (id && typeof window !== "undefined" && window.location.hash === `#${id}`) {
      setIsMounted(true);
      return;
    }

    // 2. Listen for URL hash changes (e.g. user clicked anchor link in navbar)
    const handleHashChange = () => {
      if (id && window.location.hash === `#${id}`) {
        setIsMounted(true);
      }
    };
    window.addEventListener("hashchange", handleHashChange);

    // 3. Listen for forced mount events (e.g. "open-register-modal")
    const eventList = forceMountOnEvent
      ? Array.isArray(forceMountOnEvent)
        ? forceMountOnEvent
        : [forceMountOnEvent]
      : [];

    const handleForceMount = (e: Event) => {
      pendingEventRef.current = e.type;
      setIsMounted(true);
    };

    eventList.forEach((evtName) => {
      window.addEventListener(evtName, handleForceMount);
    });

    // 4. Native IntersectionObserver to trigger ~300px before viewport
    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined" && containerRef.current) {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry && entry.isIntersecting) {
            setIsMounted(true);
            if (observer) {
              observer.disconnect();
              observer = null;
            }
          }
        },
        { rootMargin, threshold }
      );
      observer.observe(containerRef.current);
    } else {
      // Fallback for environments without IntersectionObserver
      setIsMounted(true);
    }

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      eventList.forEach((evtName) => {
        window.removeEventListener(evtName, handleForceMount);
      });
      if (observer) {
        observer.disconnect();
      }
    };
  }, [id, isMounted, rootMargin, threshold, forceMountOnEvent]);

  // If section was mounted via a custom event, re-dispatch the event so the newly mounted child component receives it
  useEffect(() => {
    if (isMounted && pendingEventRef.current) {
      const evtToReplay = pendingEventRef.current;
      pendingEventRef.current = null;
      const timer = setTimeout(() => {
        if (typeof window !== "undefined") {
          window.dispatchEvent(new CustomEvent(evtToReplay));
        }
      }, 70);
      return () => clearTimeout(timer);
    }
  }, [isMounted]);

  const style: React.CSSProperties = {
    minHeight: isMounted ? undefined : minHeight,
  };

  return (
    <div
      ref={containerRef}
      id={!isMounted ? id : undefined}
      className={`${styles.lazyContainer} ${isMounted && revealAnimation ? styles.fadeIn : ""} ${className}`.trim()}
      style={style}
    >
      {isMounted ? children : null}
    </div>
  );
}
