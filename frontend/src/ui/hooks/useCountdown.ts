"use client";

import { useEffect, useState } from "react";
import { WEBINAR_CONFIG } from "../../../../backend/src/config/webinar.config";

export interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}

export function calculateTimeLeft(targetISO: string): TimeLeft {
  const target = new Date(targetISO).getTime();
  const diff = target - Date.now();
  if (Number.isNaN(target) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    expired: false,
  };
}

export const padTime = (n: number): string => String(n).padStart(2, "0");

export function useCountdown(
  targetISO: string = WEBINAR_CONFIG.eventDateISO
): TimeLeft | null {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(targetISO));
    const id = window.setInterval(
      () => setTimeLeft(calculateTimeLeft(targetISO)),
      1000
    );
    return () => window.clearInterval(id);
  }, [targetISO]);

  return timeLeft;
}
