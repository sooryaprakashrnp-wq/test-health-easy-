"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useDragControls, PanInfo } from "framer-motion";
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  X,
  Lock,
  Sparkles,
  CalendarPlus,
  ExternalLink,
  Video,
  PhoneCall,
} from "lucide-react";
import styles from "./RegistrationModal.module.css";
import { useLanguage, getConsultationCtaText } from "../../context/LanguageContext";
import { trackEvent } from "../metapixel";
import {
  trackRegistrationOpen,
  trackRegistrationAttempt,
  trackRegistrationSuccess,
  trackRegistrationFailed,
  trackRegistrationDrop,
  trackWhatsAppClick,
  CTASource,
} from "../../utils/analytics";
import { usePaidMode } from "../../hooks/usePaidMode";
import { WEBINAR_CONFIG } from "../../../../backend/src/config/webinar.config";
import { NRI_CONFIG } from "../../../../backend/src/config/nri.config";
import { generateGoogleCalendarUrl } from "../../../../backend/src/utils/calendar";
import { getStoredCampaign } from "../../utils/campaign";

// Primary source: WEBINAR_CONFIG (updated per-webinar in code).
// Override: NEXT_PUBLIC_WHATSAPP_COMMUNITY_URL env var (for zero-deploy link changes).
const WHATSAPP_COMMUNITY_URL =
  process.env.NEXT_PUBLIC_WHATSAPP_COMMUNITY_URL ||
  WEBINAR_CONFIG.whatsappCommunityUrl;

/** Authentic WhatsApp SVG Icon */
const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    stroke="currentColor"
    strokeWidth="0"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

interface RazorpayPaymentFailedResponse {
  error?: {
    code?: string;
    description?: string;
    source?: string;
    step?: string;
    reason?: string;
    metadata?: {
      order_id?: string;
      payment_id?: string;
    };
  };
}

/* Razorpay Checkout & Meta Pixel type declaration */
declare global {
  function fbq(...args: unknown[]): void;
  interface Window {
    fbq?: (...args: unknown[]) => void;
    Razorpay: new (options: Record<string, unknown>) => {
      open: () => void;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      on: (event: string, handler: (response: any) => void) => void;
    };
  }
}

/** Common country/region dialing codes for NRI & international participants */
const COUNTRY_CODES: ReadonlyArray<{ code: string; label: string }> = [
  { code: "+91", label: "IN +91" },
  { code: "+1", label: "US/CA +1" },
  { code: "+971", label: "UAE +971" },
  { code: "+44", label: "UK +44" },
  { code: "+65", label: "SG +65" },
  { code: "+61", label: "AU +61" },
  { code: "+966", label: "SA +966" },
  { code: "+974", label: "QA +974" },
  { code: "+965", label: "KW +965" },
  { code: "+968", label: "OM +968" },
  { code: "+973", label: "BH +973" },
  { code: "+60", label: "MY +60" },
  { code: "+49", label: "DE +49" },
  { code: "+33", label: "FR +33" },
  { code: "+31", label: "NL +31" },
  { code: "+41", label: "CH +41" },
  { code: "+353", label: "IE +353" },
  { code: "+64", label: "NZ +64" },
  { code: "+81", label: "JP +81" },
  { code: "+82", label: "KR +82" },
  { code: "+852", label: "HK +852" },
  { code: "+27", label: "ZA +27" },
  { code: "+254", label: "KE +254" },
  { code: "+234", label: "NG +234" },
  { code: "+94", label: "LK +94" },
  { code: "+977", label: "NP +977" },
  { code: "+880", label: "BD +880" },
];

function isValidPhoneDigits(digits: string, countryCode: string, allowInternational: boolean): boolean {
  if (!allowInternational || countryCode === "+91") {
    return /^[6-9]\d{9}$/.test(digits);
  }
  return /^\d{6,15}$/.test(digits);
}

/** Mobile display modes: "modal" (centered floating dialog) or "bottomSheet" (native mobile drawer) */
export type MobileModalVariant = "modal" | "bottomSheet";

/** Default mobile variant: Set to "modal" per design preference */
export const DEFAULT_MOBILE_VARIANT: MobileModalVariant = "modal";

export interface RegistrationModalProps {
  isOpen?: boolean;
  onClose?: () => void;
  ctaSource?: CTASource;
  mobileVariant?: MobileModalVariant;
  useNriConfig?: boolean;
}


export default function RegistrationModal({
  isOpen: propIsOpen,
  onClose: propOnClose,
  ctaSource,
  mobileVariant: propMobileVariant = DEFAULT_MOBILE_VARIANT,
  useNriConfig = false,
}: RegistrationModalProps) {
  const { t, language, isConsultation, isNri } = useLanguage();
  const contextIsPaid = usePaidMode();
  const IS_PAID = useNriConfig ? NRI_CONFIG.isPaid : contextIsPaid;
  const mc = t.masterclass;
  const allowInternationalPhone = isNri || useNriConfig;
  const activeBookingPrefix = useNriConfig
    ? NRI_CONFIG.bookingIdPrefix
    : WEBINAR_CONFIG.bookingIdPrefix;
  const activeWhatsappUrl = useNriConfig
    ? NRI_CONFIG.whatsappCommunityUrl || WHATSAPP_COMMUNITY_URL
    : WHATSAPP_COMMUNITY_URL;

  // Variable-driven mobile layout: "modal" vs "bottomSheet"
  const mobileVariant = propMobileVariant;

  const [internalIsOpen, setInternalIsOpen] = useState<boolean>(false);
  const isModalOpen = propIsOpen !== undefined ? propIsOpen : internalIsOpen;
  const [activeSource, setActiveSource] = useState<CTASource>(ctaSource || "hero cta");

  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [isConfirmingBooking, setIsConfirmingBooking] = useState<boolean>(false);
  const [isRegistered, setIsRegistered] = useState<boolean>(false);
  const [bookingId, setBookingId] = useState<string>(`${activeBookingPrefix}-01`);
  const [paymentError, setPaymentError] = useState<string>("");
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [confirmedConsultation, setConfirmedConsultation] = useState<{
    bookingRef: string;
    date: string;
    timeSlot: string;
    meetingType: "zoom" | "call";
    zoomMeetingLink: string;
    zoomPassword: string;
    meetingStatus: string;
  } | null>(null);
  const [consultationOrder, setConsultationOrder] = useState<{
    orderId: string;
    bookingRef: string;
  } | null>(null);

  const [countryCode, setCountryCode] = useState<string>("+91");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    age: "",
    location: "",
    email: "",
    profession: "",
    consultationDate: "",
    consultationSlot: "",
    meetingType: "zoom" as "zoom" | "call",
  });

  const [fieldErrors, setFieldErrors] = useState<{
    name?: string;
    phone?: string;
    age?: string;
    email?: string;
    consultationDate?: string;
    consultationSlot?: string;
  }>({});

  const [slotsLoading, setSlotsLoading] = useState<boolean>(false);
  const [slotsError, setSlotsError] = useState<string>("");
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [isPastDateSelected, setIsPastDateSelected] = useState<boolean>(false);
  const latestSlotsDateRef = useRef<string>("");

  const getTodayISTDate = () => {
    try {
      return new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Kolkata",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }).format(new Date());
    } catch {
      return new Date().toISOString().split("T")[0];
    }
  };

  const parseSlotMinutes = (slot: string): number => {
    const match = slot.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)/i);
    if (!match) return 0;
    let hours = parseInt(match[1], 10);
    const minutes = parseInt(match[2], 10);
    const meridiem = match[3].toUpperCase();
    if (meridiem === "PM" && hours !== 12) hours += 12;
    if (meridiem === "AM" && hours === 12) hours = 0;
    return hours * 60 + minutes;
  };

  const fetchSlotsForDate = useCallback(
    async (date: string) => {
      if (!date) return;
      latestSlotsDateRef.current = date;
      setSlotsLoading(true);
      setSlotsError("");
      setAvailableSlots([]);
      setBookedSlots([]);
      setIsPastDateSelected(false);

      try {
        const res = await fetch(`/api/consultation/available-slots?date=${encodeURIComponent(date)}`, {
          cache: "no-store",
        });
        const data = await res.json().catch(() => null);

        if (latestSlotsDateRef.current !== date) return;

        if (!res.ok || !data?.success) {
          throw new Error(
            data?.error ||
              (language === "ta"
                ? "நேர விவரங்களைப் பெற முடியவில்லை. மீண்டும் முயற்சிக்கவும்."
                : "Could not load slots for this date. Please try again.")
          );
        }

        setIsPastDateSelected(Boolean(data.isPastDate));
        setAvailableSlots(Array.isArray(data.availableSlots) ? data.availableSlots : []);
        setBookedSlots(Array.isArray(data.bookedSlots) ? data.bookedSlots : []);
      } catch (err: unknown) {
        if (latestSlotsDateRef.current !== date) return;
        const msg =
          err instanceof Error
            ? err.message
            : language === "ta"
              ? "நேர விவரங்களைப் பெற முடியவில்லை."
              : "Failed to load slots.";
        setSlotsError(msg);
      } finally {
        if (latestSlotsDateRef.current === date) {
          setSlotsLoading(false);
        }
      }
    },
    [language]
  );

  const handleClearSlotSelection = useCallback(() => {
    latestSlotsDateRef.current = "";
    setFormData((prev) => ({
      ...prev,
      consultationDate: "",
      consultationSlot: "",
    }));
    setFieldErrors((prev) => ({
      ...prev,
      consultationDate: undefined,
      consultationSlot: undefined,
    }));
    setSlotsLoading(false);
    setAvailableSlots([]);
    setBookedSlots([]);
    setSlotsError("");
    setIsPastDateSelected(false);
  }, []);

  const hasLoggedDropRef = useRef<boolean>(false);

  const sendConsultationPaymentStatus = useCallback(
    async (params: {
      status: "dropped" | "failed";
      orderId: string;
      bookingRef: string;
      paymentId?: string;
      date: string;
      timeSlot: string;
      mobile: string;
      reason: string;
    }) => {
      if (!isConsultation) return;
      if (!params.orderId && !params.bookingRef && !params.mobile) return;
      const payload: Record<string, string> = {
        status: params.status,
        orderId: params.orderId,
        bookingRef: params.bookingRef,
        date: params.date,
        timeSlot: params.timeSlot,
        mobile: params.mobile,
        reason: params.reason,
      };
      if (params.status === "failed") {
        payload.paymentId = params.paymentId || "";
      }
      try {
        await fetch("/api/consultation/payment-status", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          keepalive: true,
          body: JSON.stringify(payload),
        });
      } catch (err) {
        console.warn("[RegistrationModal] Failed to update consultation payment status:", err);
      }
    },
    [isConsultation]
  );

  const sendLogDrop = useCallback(
    (params: {
      name: string;
      phone: string;
      email?: string;
      age?: string;
      location?: string;
      profession?: string;
      orderId?: string;
      paymentId?: string;
      reason: string;
    }) => {
      if (isConsultation) return;
      if (!params.name.trim() || !params.phone.trim()) return;
      fetch("/api/log-drop", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({
          name: params.name.trim(),
          phone: params.phone.trim(),
          email: (params.email || "").trim(),
          age: (params.age || "").trim(),
          location: (params.location || "").trim(),
          profession: (params.profession || "").trim(),
          orderId: params.orderId || "",
          paymentId: params.paymentId || "",
          campaign: getStoredCampaign(),
          reason: params.reason,
        }),
      }).catch((err) => {
        console.warn("[RegistrationModal] Failed to log drop:", err);
      });
    },
    [isConsultation]
  );

  const dragControls = useDragControls();

  // Screen size detection (Mobile bottom sheet vs Desktop centered modal)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mql = window.matchMedia("(max-width: 640px)");
    setIsMobile(mql.matches);

    const handleMediaChange = (e: MediaQueryListEvent) => {
      setIsMobile(e.matches);
    };

    mql.addEventListener("change", handleMediaChange);
    return () => mql.removeEventListener("change", handleMediaChange);
  }, []);

  const isBottomSheet = isMobile && mobileVariant === "bottomSheet";

  useEffect(() => {
    if (ctaSource) {
      setActiveSource(ctaSource);
    }
  }, [ctaSource]);

  const closeModal = useCallback(() => {
    if (isConfirmingBooking) return;
    if (!isRegistered) {
      const hasInput = Boolean(
        formData.name.trim() || formData.phone.trim() || formData.location.trim()
      );
      trackRegistrationDrop(
        hasInput ? "form_partial_input" : "modal_unsubmitted",
        hasInput ? "User closed registration modal after typing" : "User dismissed modal without interaction",
        language
      );

      // Log drop if user typed name & phone and hasn't had a drop logged yet
      if (formData.name.trim() && formData.phone.trim() && !hasLoggedDropRef.current) {
        hasLoggedDropRef.current = true;
        sendLogDrop({
          name: formData.name,
          phone: getSubmissionPhone(formData.phone),
          email: formData.email,
          age: formData.age,
          location: formData.location,
          profession: formData.profession,
          reason: paymentError
            ? `modal_closed_after_error: ${paymentError}`
            : "modal_closed_without_submit",
        });
      }
    }
    if (propOnClose) {
      propOnClose();
    } else {
      setInternalIsOpen(false);
    }
    setIsRegistered(false);
    setIsProcessing(false);
    setIsConfirmingBooking(false);
    setConfirmedConsultation(null);
    setConsultationOrder(null);
    setPaymentError("");
    setFieldErrors({});
    setCountryCode("+91");
    hasLoggedDropRef.current = false;
    latestSlotsDateRef.current = "";
    setSlotsLoading(false);
    setSlotsError("");
    setAvailableSlots([]);
    setBookedSlots([]);
    setIsPastDateSelected(false);
    setFormData({
      name: "",
      phone: "",
      age: "",
      location: "",
      email: "",
      profession: "",
      consultationDate: "",
      consultationSlot: "",
      meetingType: "zoom",
    });
  }, [propOnClose, isConfirmingBooking, isRegistered, formData, language, paymentError, sendLogDrop]);

  const openModal = useCallback((source?: CTASource) => {
    if (source) {
      setActiveSource(source);
    }
    hasLoggedDropRef.current = false;
    setFieldErrors({});
    setInternalIsOpen(true);
    trackEvent("InitiateCheckout", {
      content_name: "Masterclass Registration Pass",
      content_category: "Health & Wellness",
      value: 99,
      currency: "INR",
    });
  }, []);

  // Listen for global registration events across the site
  useEffect(() => {
    const handleGlobalOpen = (e: Event) => {
      const customEvent = e as CustomEvent<{ source?: CTASource }>;
      const source = customEvent.detail?.source;
      openModal(source);
    };

    window.addEventListener("open-register-modal", handleGlobalOpen);
    return () => {
      window.removeEventListener("open-register-modal", handleGlobalOpen);
    };
  }, [openModal]);

  // Track modal open in Firebase
  const prevIsOpenRef = useRef(false);
  useEffect(() => {
    if (isModalOpen && !prevIsOpenRef.current) {
      trackRegistrationOpen(activeSource, language);
    }
    prevIsOpenRef.current = isModalOpen;
  }, [isModalOpen, activeSource, language]);

  // Lock body scroll and set data-modal-open when opened
  useEffect(() => {
    if (isModalOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      document.documentElement.setAttribute("data-modal-open", "true");

      return () => {
        document.body.style.overflow = originalOverflow || "";
        document.documentElement.removeAttribute("data-modal-open");
      };
    } else {
      document.body.style.overflow = "";
      document.documentElement.removeAttribute("data-modal-open");
    }
  }, [isModalOpen]);

  // Escape key handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isModalOpen && !isConfirmingBooking) {
        closeModal();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen, isConfirmingBooking, closeModal]);

  /** Form Validation function */
  const validateForm = useCallback(
    (data: typeof formData) => {
      const errors: {
        name?: string;
        phone?: string;
        age?: string;
        email?: string;
        consultationDate?: string;
        consultationSlot?: string;
      } = {};

      // 1. Name validation (required)
      if (!data.name.trim()) {
        errors.name =
          language === "ta" ? "உங்கள் பெயரை உள்ளிடவும்" : "Please enter your name";
      }

      // 2. Mobile validation (10 digits starting with 6-9 for India, or 6-15 digits for international on /nri)
      const cleanPhone = data.phone.replace(/\D/g, "");
      if (!cleanPhone) {
        errors.phone =
          language === "ta"
            ? "மொபைல் எண்ணை உள்ளிடவும்"
            : "Please enter your mobile number";
      } else if (!isValidPhoneDigits(cleanPhone, countryCode, allowInternationalPhone)) {
        if (allowInternationalPhone && countryCode !== "+91") {
          errors.phone =
            language === "ta"
              ? "சரியான மொபைல் எண்ணை உள்ளிடவும் (6-15 இலக்கங்கள்)"
              : "Please enter a valid mobile number (6-15 digits)";
        } else {
          errors.phone =
            language === "ta"
              ? "சரியான 10 இலக்க மொபைல் எண்ணை உள்ளிடவும் (6-9ல் தொடங்கும்)"
              : "Please enter a valid 10-digit mobile number (starts with 6-9)";
        }
      }

      // 3. Age validation (< 120 and non-negative, i.e. 1 to 119)
      if (!data.age.trim()) {
        errors.age =
          language === "ta" ? "வயதை உள்ளிடவும்" : "Please enter your age";
      } else {
        const ageNum = parseInt(data.age.trim(), 10);
        if (isNaN(ageNum) || ageNum <= 0 || ageNum >= 120) {
          errors.age =
            language === "ta"
              ? "வயது 1 முதல் 119க்குள் இருக்க வேண்டும்"
              : "Age must be a valid number between 1 and 119";
        }
      }

      // 4. Email validation (if provided)
      if (
        data.email.trim() &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())
      ) {
        errors.email =
          language === "ta"
            ? "சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்"
            : "Please enter a valid email address";
      }

      // 5. Consultation date & slot validation
      if (isConsultation) {
        if (!data.consultationDate) {
          errors.consultationDate =
            language === "ta"
              ? "ஆலோசனை தேதியைத் தேர்ந்தெடுக்கவும்"
              : "Please select a consultation date";
        } else if (isPastDateSelected) {
          errors.consultationDate =
            language === "ta"
              ? "கடந்த தேதியைத் தேர்ந்தெடுக்க முடியாது. இன்று அல்லது வரவிருக்கும் தேதியைத் தேர்ந்தெடுக்கவும்."
              : "Past dates are unavailable. Please select today or an upcoming date.";
        }
        if (!data.consultationSlot) {
          errors.consultationSlot =
            language === "ta"
              ? "கிடைக்கும் நேரத்தைத் தேர்ந்தெடுக்கவும்"
              : "Please select an available time slot";
        }
      }

      return {
        valid: Object.keys(errors).length === 0,
        errors,
      };
    },
    [language, isConsultation, isPastDateSelected, allowInternationalPhone, countryCode]
  );

  const getSubmissionPhone = useCallback(
    (rawPhone: string) => {
      const trimmed = rawPhone.trim();
      if (!trimmed) return "";
      if (allowInternationalPhone && countryCode !== "+91") {
        return `${countryCode}${trimmed}`;
      }
      return trimmed;
    },
    [allowInternationalPhone, countryCode]
  );

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === "phone") {
      const maxLen = allowInternationalPhone && countryCode !== "+91" ? 15 : 10;
      const cleanDigits = value.replace(/\D/g, "").slice(0, maxLen);
      setFormData((prev) => ({ ...prev, [name]: cleanDigits }));
      if (fieldErrors.phone) {
        if (isValidPhoneDigits(cleanDigits, countryCode, allowInternationalPhone)) {
          setFieldErrors((prev) => ({ ...prev, phone: undefined }));
        }
      }
      return;
    }
    if (name === "age") {
      const cleanAge = value.replace(/\D/g, "").slice(0, 3);
      setFormData((prev) => ({ ...prev, [name]: cleanAge }));
      if (fieldErrors.age) {
        const num = parseInt(cleanAge, 10);
        if (!isNaN(num) && num > 0 && num < 120) {
          setFieldErrors((prev) => ({ ...prev, age: undefined }));
        }
      }
      return;
    }
    if (name === "name" && fieldErrors.name && value.trim()) {
      setFieldErrors((prev) => ({ ...prev, name: undefined }));
    }
    if (name === "email" && fieldErrors.email) {
      if (!value.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
        setFieldErrors((prev) => ({ ...prev, email: undefined }));
      }
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (field: "name" | "phone" | "age" | "email") => {
    if (field === "name") {
      if (!formData.name.trim()) {
        setFieldErrors((prev) => ({
          ...prev,
          name: language === "ta" ? "உங்கள் பெயரை உள்ளிடவும்" : "Please enter your name",
        }));
      } else {
        setFieldErrors((prev) => ({ ...prev, name: undefined }));
      }
    } else if (field === "phone") {
      const cleanPhone = formData.phone.replace(/\D/g, "");
      if (!cleanPhone) {
        setFieldErrors((prev) => ({
          ...prev,
          phone: language === "ta" ? "மொபைல் எண்ணை உள்ளிடவும்" : "Please enter your mobile number",
        }));
      } else if (!isValidPhoneDigits(cleanPhone, countryCode, allowInternationalPhone)) {
        setFieldErrors((prev) => ({
          ...prev,
          phone:
            allowInternationalPhone && countryCode !== "+91"
              ? language === "ta"
                ? "சரியான மொபைல் எண்ணை உள்ளிடவும் (6-15 இலக்கங்கள்)"
                : "Please enter a valid mobile number (6-15 digits)"
              : language === "ta"
              ? "சரியான 10 இலக்க மொபைல் எண்ணை உள்ளிடவும் (6-9ல் தொடங்கும்)"
              : "Please enter a valid 10-digit mobile number (starts with 6-9)",
        }));
      } else {
        setFieldErrors((prev) => ({ ...prev, phone: undefined }));
      }
    } else if (field === "age") {
      if (!formData.age.trim()) {
        setFieldErrors((prev) => ({
          ...prev,
          age: language === "ta" ? "வயதை உள்ளிடவும்" : "Please enter your age",
        }));
      } else {
        const ageNum = parseInt(formData.age.trim(), 10);
        if (isNaN(ageNum) || ageNum <= 0 || ageNum >= 120) {
          setFieldErrors((prev) => ({
            ...prev,
            age:
              language === "ta"
                ? "வயது 1 முதல் 119க்குள் இருக்க வேண்டும்"
                : "Age must be a valid number between 1 and 119",
          }));
        } else {
          setFieldErrors((prev) => ({ ...prev, age: undefined }));
        }
      }
    } else if (field === "email") {
      if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
        setFieldErrors((prev) => ({
          ...prev,
          email: language === "ta" ? "சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்" : "Please enter a valid email address",
        }));
      } else {
        setFieldErrors((prev) => ({ ...prev, email: undefined }));
      }
    }
  };

  const handleAgeKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Prevent typing '-', '+', 'e', 'E', '.', ',' in number input
    if (["-", "+", "e", "E", ".", ","].includes(e.key)) {
      e.preventDefault();
    }
  };

  /** Dynamically load Razorpay checkout script with 10s timeout */
  const loadRazorpayScript = (): Promise<boolean> => {
    return new Promise((resolve) => {
      if (typeof window !== "undefined" && window.Razorpay) {
        resolve(true);
        return;
      }
      const timer = setTimeout(() => resolve(false), 10000);
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => {
        clearTimeout(timer);
        resolve(true);
      };
      script.onerror = () => {
        clearTimeout(timer);
        resolve(false);
      };
      document.body.appendChild(script);
    });
  };

  const focusFirstValidationError = (errors: typeof fieldErrors) => {
    if (errors.name) {
      document.getElementById("reg-name")?.focus();
    } else if (errors.phone) {
      document.getElementById("reg-phone")?.focus();
    } else if (errors.age) {
      document.getElementById("reg-age")?.focus();
    } else if (errors.consultationDate) {
      document.getElementById("reg-consultation-date")?.focus();
    } else if (errors.email) {
      document.getElementById("reg-email")?.focus();
    }
  };

  /** FREE mode: log lead then redirect to WhatsApp community */
  const handleFreeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateForm(formData);
    if (!validation.valid) {
      setFieldErrors(validation.errors);
      focusFirstValidationError(validation.errors);
      return;
    }

    setIsProcessing(true);
    setPaymentError("");
    setConsultationOrder(null);
    hasLoggedDropRef.current = false;

    trackRegistrationAttempt(language, Boolean(formData.email.trim()));

    const eventId = `he_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

    // Fire Meta Lead event
    trackEvent(
      "Lead",
      {
        content_name: "Masterclass Registration",
        content_category: "Health & Wellness",
        value: 0,
        currency: "INR",
      },
      `lead_${eventId}`
    );

    try {
      // Log the lead to Google Sheets & OwnChat with sequential booking ID
      let registeredBookingId = "";
      try {
        const response = await fetch("/api/register-free", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          keepalive: true,
          body: JSON.stringify({
            name: formData.name.trim(),
            phone: formData.phone.trim(),
            countryCode: allowInternationalPhone ? countryCode : "+91",
            age: formData.age.trim(),
            email: formData.email.trim(),
            location: formData.location.trim(),
            profession: formData.profession.trim(),
            campaign: getStoredCampaign(),
            eventId: `free_${eventId}`,
            programType: useNriConfig ? "nri" : "webinar",
          }),
        });
        if (response.ok) {
          const resData = await response.json();
          registeredBookingId = resData.bookingId || "";
        }
      } catch (err) {
        console.warn("[RegistrationModal] Free register log failed:", err);
      }

      if (registeredBookingId) {
        setBookingId(registeredBookingId);
      }
      trackRegistrationSuccess(registeredBookingId || "FREE", language, 0);

      // Navigate directly to WhatsApp community
      window.open(activeWhatsappUrl, "_blank", "noopener,noreferrer");
      trackWhatsAppClick("post_registration", language);

      setIsRegistered(true);
    } catch (error) {
      console.error("Free registration error:", error);
      setPaymentError("Something went wrong. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  /** Razorpay Payment Submission */
  const handlePaidSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateForm(formData);
    if (!validation.valid) {
      setFieldErrors(validation.errors);
      focusFirstValidationError(validation.errors);
      return;
    }

    setIsProcessing(true);
    setPaymentError("");
    setConsultationOrder(null);
    hasLoggedDropRef.current = false;

    trackRegistrationAttempt(language, Boolean(formData.email.trim()));

    const eventId = `he_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

    // Fire Meta Lead event
    trackEvent(
      "Lead",
      {
        content_name: "Masterclass Registration",
        content_category: "Health & Wellness",
        value: 99,
        currency: "INR",
      },
      `lead_${eventId}`
    );

    try {
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        throw new Error("Failed to load payment gateway. Please check your internet connection.");
      }

      // Create order with 15s timeout
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 15000);

      let orderRes: Response;
      try {
        if (isConsultation) {
          orderRes = await fetch("/api/consultation/create-order", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            signal: controller.signal,
            body: JSON.stringify({
              name: formData.name.trim(),
              mobile: formData.phone.trim(),
              age: formData.age.trim(),
              occupation: formData.profession.trim(),
              date: formData.consultationDate,
              timeSlot: formData.consultationSlot,
              meetingType: formData.meetingType,
              source: activeSource || "External Website",
            }),
          });
        } else {
          orderRes = await fetch("/api/create-order", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            signal: controller.signal,
            body: JSON.stringify({
              amount: 99,
              name: formData.name.trim(),
              phone: getSubmissionPhone(formData.phone),
              countryCode: isNri ? countryCode : "+91",
              allowInternational: isNri,
              age: formData.age.trim(),
              location: formData.location.trim(),
              email: formData.email.trim(),
              profession: formData.profession.trim(),
              campaign: getStoredCampaign(),
            }),
          });
        }
      } catch (fetchErr: unknown) {
        if (fetchErr instanceof Error && fetchErr.name === "AbortError") {
          throw new Error("Order creation timed out. Please check your internet connection and try again.");
        }
        throw fetchErr;
      } finally {
        clearTimeout(timeoutId);
      }

      if (!orderRes.ok) {
        const errData = await orderRes.json().catch(() => ({}));
        if (isConsultation && orderRes.status === 409) {
          if (Array.isArray(errData.bookedSlots)) {
            setBookedSlots(errData.bookedSlots);
            setAvailableSlots((prev) => prev.filter((s) => !errData.bookedSlots.includes(s)));
          }
          setFormData((prev) => ({ ...prev, consultationSlot: "" }));
          fetchSlotsForDate(formData.consultationDate);
          throw new Error(
            errData.error ||
              (language === "ta"
                ? "இந்த நேரம் சற்று முன் முன்பதிவு செய்யப்பட்டது. தயவுசெய்து வேறு நேரத்தைத் தேர்ந்தெடுக்கவும்."
                : "This slot was just booked by someone else. Please select another available slot.")
          );
        }
        throw new Error(
          errData.error ||
          errData.details ||
          "Failed to create payment order. Please try again."
        );
      }

      const orderData = await orderRes.json().catch(() => null);
      if (!orderData || (isConsultation && orderData.success === false) || !orderData.orderId) {
        throw new Error(
          orderData?.error ||
            orderData?.details ||
            "Failed to create payment order. Please try again."
        );
      }

      const razorpayKey =
        orderData.keyId ||
        process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ||
        process.env.NEXT_PUBLIC_RAZORPAY_API_KEY_ID;

      const consultationOrderId = String(orderData.orderId || "");
      const consultationBookingRef = String(orderData.bookingRef || "");
      if (isConsultation) {
        setConsultationOrder({
          orderId: consultationOrderId,
          bookingRef: consultationBookingRef,
        });
      }

      // bookingRef / bookingId generated at create-order time — flows through entire payment lifecycle
      const preGeneratedBookingId: string = isConsultation
        ? consultationBookingRef
        : orderData.bookingRef || orderData.bookingId || `HE-${Date.now().toString().slice(-5)}`;
      const orderAmount: number =
        typeof orderData.amountInPaise === "number"
          ? orderData.amountInPaise
          : orderData.amount;

      if (!razorpayKey) {
        throw new Error("Payment gateway is temporarily unavailable. Please try again later.");
      }

      let paymentFailed = false;
      let paymentSucceeded = false;

      const options = {
        key: razorpayKey,
        amount: orderAmount,
        currency: orderData.currency || "INR",
        name: "HealthEazy",
        description: isConsultation
          ? "Direct Expert Consultation — ₹99"
          : "Diabetes Remission Masterclass — Live Pass",
        order_id: consultationOrderId,
        prefill: {
          name: formData.name.trim(),
          email: formData.email.trim(),
          contact: `${isNri ? countryCode : "+91"}${formData.phone.trim()}`,
        },
        notes: {
          name: formData.name.trim(),
          phone: getSubmissionPhone(formData.phone),
          email: formData.email.trim(),
          age: formData.age.trim(),
          location: formData.location.trim(),
          profession: formData.profession.trim(),
          bookingId: preGeneratedBookingId,
          purpose: isConsultation
            ? "HealthEazy Expert Consultation Booking"
            : "HealthEazy Masterclass Registration",
          ...(isConsultation
            ? {
                bookingRef: consultationBookingRef,
                consultationDate: formData.consultationDate,
                consultationSlot: formData.consultationSlot,
                meetingType: formData.meetingType,
              }
            : {}),
        },
        theme: {
          color: "#059669",
        },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          // <-- THIS function only runs when the payment is SUCCESSFUL.
          paymentSucceeded = true;
          paymentFailed = false;

          if (typeof window !== "undefined") {
            const fbqFn =
              (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq ||
              (typeof fbq === "function" ? fbq : undefined);
            if (fbqFn) {
              fbqFn("track", "Purchase", {
                value: 99.00,
                currency: "INR",
              });
            }
          }

          setIsProcessing(true);
          if (isConsultation) {
            setIsConfirmingBooking(true);
          }
          setPaymentError("");
          try {
            if (isConsultation) {
              const bookPayload = {
                name: formData.name.trim(),
                mobile: formData.phone.trim(),
                age: formData.age.trim(),
                occupation: formData.profession.trim(),
                date: formData.consultationDate,
                timeSlot: formData.consultationSlot,
                meetingType: formData.meetingType,
                bookingRef: consultationBookingRef,
                razorpayOrderId: response.razorpay_order_id || consultationOrderId,
                razorpayPaymentId: response.razorpay_payment_id,
                razorpaySignature: response.razorpay_signature,
                source: activeSource || "External Website",
              };

              let bookRes: Response | null = null;
              let lastNetworkErr: unknown = null;

              // Retry up to 2 times on network / 5xx errors (idempotent on meeting system)
              for (let attempt = 0; attempt < 3; attempt++) {
                try {
                  bookRes = await fetch("/api/consultation/book", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(bookPayload),
                  });
                  if (bookRes.status < 500) {
                    break;
                  }
                } catch (netErr) {
                  lastNetworkErr = netErr;
                }
                if (attempt < 2) {
                  await new Promise((r) => setTimeout(r, 1200));
                }
              }

              if (!bookRes) {
                throw lastNetworkErr instanceof Error
                  ? lastNetworkErr
                  : new Error("Network error while confirming booking.");
              }

              const bookData = await bookRes.json().catch(() => ({}));

              if (bookRes.status === 409) {
                if (Array.isArray(bookData.bookedSlots)) {
                  setBookedSlots(bookData.bookedSlots);
                  setAvailableSlots((prev) =>
                    prev.filter((s) => !bookData.bookedSlots.includes(s))
                  );
                }
                setFormData((prev) => ({ ...prev, consultationSlot: "" }));
                fetchSlotsForDate(formData.consultationDate);
                throw new Error(
                  bookData.error ||
                    (language === "ta"
                      ? "இந்த நேரம் ஏற்கனவே முன்பதிவு செய்யப்பட்டுவிட்டது. தயவுசெய்து வேறு நேரத்தைத் தேர்ந்தெடுக்கவும்."
                      : "This slot is no longer available. Please pick another slot.")
                );
              }

              if (!bookRes.ok || bookData.success === false) {
                throw new Error(
                  bookData.error || "Failed to confirm booking. Please contact support."
                );
              }

              const finalBookingRef =
                bookData.bookingRef || consultationBookingRef;
              const zoomLink =
                bookData.meeting?.zoomMeetingLink ||
                bookData.zoomMeetingLink ||
                "";
              const zoomPass =
                bookData.meeting?.zoomPassword ||
                bookData.zoomPassword ||
                "";
              const resolvedMeetingType: "zoom" | "call" =
                (bookData.meeting?.meetingType || bookData.meetingType) === "call"
                  ? "call"
                  : formData.meetingType;

              setConfirmedConsultation({
                bookingRef: finalBookingRef,
                date: bookData.meeting?.date || bookData.date || formData.consultationDate,
                timeSlot:
                  bookData.meeting?.timeSlot || bookData.timeSlot || formData.consultationSlot,
                meetingType: resolvedMeetingType,
                zoomMeetingLink: zoomLink,
                zoomPassword: zoomPass,
                meetingStatus: bookData.meetingStatus || "Confirmed",
              });
              setBookingId(finalBookingRef);
              setIsRegistered(true);
              trackRegistrationSuccess(finalBookingRef, language, 99);
            } else {
              const verifyRes = await fetch("/api/verify-payment", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  ...response,
                  name: formData.name.trim(),
                  phone: getSubmissionPhone(formData.phone),
                  age: formData.age.trim(),
                  location: formData.location.trim(),
                  email: formData.email.trim(),
                  profession: formData.profession.trim(),
                  bookingId: preGeneratedBookingId,
                  campaign: getStoredCampaign(),
                  eventId: `purchase_${eventId}`,
                }),
              });

              if (!verifyRes.ok) {
                throw new Error("Payment verification failed.");
              }

              const verifyData = await verifyRes.json();

              // Use the pre-generated bookingId (consistent across webhook + verify)
              const finalBookingId =
                preGeneratedBookingId || verifyData.bookingId || `HE-${Date.now().toString().slice(-5)}`;
              setBookingId(finalBookingId);
              setIsRegistered(true);
              trackRegistrationSuccess(finalBookingId, language, 99);
            }
          } catch (verifyError) {
            console.error("Payment verification error:", verifyError);
            trackRegistrationDrop("verification_failed", "Payment verification request failed", language);
            hasLoggedDropRef.current = true;
            if (isConsultation) {
              const refText = consultationBookingRef || response.razorpay_payment_id;
              const baseMsg =
                verifyError instanceof Error && verifyError.message
                  ? verifyError.message
                  : "Verification failed. If your money was deducted, our team will confirm your slot.";
              setPaymentError(refText ? `${baseMsg} (Ref: ${refText})` : baseMsg);
            } else {
              sendLogDrop({
                name: formData.name,
                phone: getSubmissionPhone(formData.phone),
                email: formData.email,
                age: formData.age,
                location: formData.location,
                profession: formData.profession,
                orderId: consultationOrderId,
                reason: "verification_failed",
              });
              setPaymentError(
                verifyError instanceof Error && verifyError.message
                  ? verifyError.message
                  : "Verification failed. If your money was deducted, our team will confirm your seat."
              );
            }
          } finally {
            setIsConfirmingBooking(false);
            setIsProcessing(false);
          }
        },
        modal: {
          ondismiss: async () => {
            setIsProcessing(false);
            if (paymentSucceeded || paymentFailed) return;

            trackRegistrationDrop("razorpay_modal_dismissed", "User closed Razorpay checkout window", language);

            hasLoggedDropRef.current = true;
            if (isConsultation) {
              await sendConsultationPaymentStatus({
                status: "dropped",
                orderId: consultationOrderId,
                bookingRef: consultationBookingRef,
                date: formData.consultationDate,
                timeSlot: formData.consultationSlot,
                mobile: formData.phone.trim(),
                reason: "Client closed Razorpay checkout without completing payment",
              });
            } else {
              sendLogDrop({
                name: formData.name,
                phone: getSubmissionPhone(formData.phone),
                email: formData.email,
                age: formData.age,
                location: formData.location,
                profession: formData.profession,
                orderId: consultationOrderId,
                reason: "modal_dismissed",
              });
            }
          },
        },
      };

      const rzp = new window.Razorpay(options);

      rzp.on("payment.failed", async (response: RazorpayPaymentFailedResponse) => {
        if (paymentSucceeded) return;
        paymentFailed = true;
        setIsProcessing(false);

        const err = response?.error;
        const failureReason =
          err?.description || err?.reason || "Payment failed in checkout";
        const failedOrderId = err?.metadata?.order_id || consultationOrderId;
        const failedPaymentId = err?.metadata?.payment_id || "";

        trackRegistrationFailed(failureReason, language, err?.code);

        setPaymentError(`Payment failed: ${failureReason}. Please retry with another payment method.`);

        hasLoggedDropRef.current = true;
        if (isConsultation) {
          await sendConsultationPaymentStatus({
            status: "failed",
            orderId: failedOrderId,
            bookingRef: consultationBookingRef,
            paymentId: failedPaymentId,
            date: formData.consultationDate,
            timeSlot: formData.consultationSlot,
            mobile: formData.phone.trim(),
            reason: failureReason,
          });
        } else {
          sendLogDrop({
            name: formData.name,
            phone: getSubmissionPhone(formData.phone),
            email: formData.email,
            age: formData.age,
            location: formData.location,
            profession: formData.profession,
            orderId: failedOrderId,
            paymentId: failedPaymentId,
            reason: `payment_failed: ${failureReason}`,
          });
        }
      });

      rzp.open();
    } catch (error) {
      console.error("Payment flow error:", error);
      const isAbort = error instanceof Error && error.name === "AbortError";
      const errorMessage = isAbort
        ? "Order creation timed out. Please check your internet connection and try again."
        : error instanceof Error
        ? error.message
        : "Something went wrong. Please try again.";

      setPaymentError(errorMessage);
      setIsProcessing(false);

      // Crucial: Log drop to Sheets so lead is never lost on timeout/failure
      hasLoggedDropRef.current = true;
      sendLogDrop({
        name: formData.name,
        phone: getSubmissionPhone(formData.phone),
        email: formData.email,
        age: formData.age,
        location: formData.location,
        profession: formData.profession,
        reason: isAbort
          ? "order_creation_timeout"
          : `order_creation_failed: ${errorMessage}`,
      });
    }
  };

  /** Route to the correct submit handler based on IS_PAID flag */
  const handleFormSubmit = IS_PAID ? handlePaidSubmit : handleFreeSubmit;

  const handleAddToCalendar = () => {
    if (isConsultation && confirmedConsultation) {
      const slotMinutes = parseSlotMinutes(confirmedConsultation.timeSlot);
      const hours = Math.floor(slotMinutes / 60);
      const mins = slotMinutes % 60;
      const startIso = `${confirmedConsultation.date}T${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}:00+05:30`;
      const startDate = new Date(startIso);
      const endDate = new Date(startDate.getTime() + 30 * 60 * 1000);
      const isCall = confirmedConsultation.meetingType === "call";
      const details = [
        `Booking Ref: ${confirmedConsultation.bookingRef || consultationOrder?.bookingRef || ""}`,
        isCall
          ? `Consultation Mode: Phone Call (+91 ${formData.phone})`
          : confirmedConsultation.zoomMeetingLink
            ? `Zoom Link: ${confirmedConsultation.zoomMeetingLink}${confirmedConsultation.zoomPassword ? `\nPasscode: ${confirmedConsultation.zoomPassword}` : ""}`
            : "Consultation Mode: Zoom Video Call",
      ]
        .filter(Boolean)
        .join("\n");

      const calendarUrl = generateGoogleCalendarUrl({
        title: "HealthEazy 1-on-1 Expert Consultation",
        details,
        location: isCall
          ? `Phone Call (+91 ${formData.phone})`
          : confirmedConsultation.zoomMeetingLink || "Zoom Video Call",
        startDate: isNaN(startDate.getTime()) ? undefined : startDate,
        endDate: isNaN(endDate.getTime()) ? undefined : endDate,
      });
      window.open(calendarUrl, "_blank", "noopener,noreferrer");
      return;
    }
    window.open("/api/add-to-calendar", "_blank", "noopener,noreferrer");
  };



  const handleDragEnd = (_e: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (!isBottomSheet) return;
    // Only dismiss if dragged down sufficiently
    if (info.offset.y > 80 || info.velocity.y > 300) {
      closeModal();
    }
  };

  return (
    <AnimatePresence>
      {isModalOpen && (
        <motion.div
          key="reg-modal-backdrop"
          className={`${styles.regModalBackdrop} ${
            isBottomSheet ? styles.backdropBottomSheet : styles.backdropModal
          }`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeModal}
        >
          <motion.div
            key="reg-modal-card"
            className={`${styles.regModalCard} ${
              isBottomSheet ? styles.cardBottomSheet : styles.cardModal
            }`}
            initial={
              isBottomSheet
                ? { y: "100%" }
                : { scale: 0.92, opacity: 0, y: 16 }
            }
            animate={
              isBottomSheet
                ? { y: 0 }
                : { scale: 1, opacity: 1, y: 0 }
            }
            exit={
              isBottomSheet
                ? { y: "100%" }
                : { scale: 0.92, opacity: 0, y: 16 }
            }
            transition={{
              type: "spring",
              damping: isBottomSheet ? 32 : 26,
              stiffness: isBottomSheet ? 360 : 380,
              mass: 0.85,
            }}
            drag={isBottomSheet ? "y" : false}
            dragListener={false}
            dragControls={dragControls}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.55 }}
            onDragEnd={isBottomSheet ? handleDragEnd : undefined}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile Bottom Sheet Pull Pill Handle Area */}
            {isBottomSheet && (
              <div
                className={styles.bottomSheetHandleArea}
                onPointerDown={(e) => dragControls.start(e)}
                aria-label="Drag down to close"
              >
                <div className={styles.bottomSheetHandle} />
              </div>
            )}

            {/* Circular Close Button */}
            <button
              type="button"
              className={styles.modalCloseBtn}
              onClick={closeModal}
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>

            {!isRegistered ? (
              <div className={styles.regModalInner}>
                {/* Desktop Left Image Panel */}
                <div className={styles.regModalImagePanel}>
                  <Image
                    src="/register-healthy.jpg"
                    alt="Healthy lifestyle"
                    fill
                    sizes="320px"
                    className={styles.regModalImage}
                    priority
                  />
                  <div className={styles.regModalImageOverlay}>
                    <div className={styles.regImageBadge}>
                      <span className={styles.livePulseDot} />
                      <span>
                        {isConsultation
                          ? (language === "ta" ? "நிபுணர் ஆலோசனை" : "Expert Consultation")
                          : (language === "ta" ? "நேரலை மாஸ்டர்கிளாஸ்" : "Live Masterclass")}
                      </span>
                    </div>
                    <div className={styles.regImageMeta}>
                      <span className={styles.regImagePrice}>
                        {IS_PAID ? mc.pricing.currentPrice : (language === "ta" ? "இலவசம்" : "FREE")}
                      </span>
                      <span className={styles.regImageDate}>
                        {isConsultation
                          ? (language === "ta" ? "நேரடி நிபுணர் ஆலோசனை" : "Direct Expert Consultation")
                          : mc.meta.date.value}
                      </span>
                      <span className={styles.regImageTime}>
                        {isConsultation
                          ? (language === "ta" ? "1-on-1 HealthEazy நிபுணர் வழிகாட்டல்" : "1-on-1 HealthEazy Expert Guidance")
                          : mc.meta.time.value}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Form Panel */}
                <div className={styles.regModalFormPanel}>
                  {/* Header (Also draggable on mobile) */}
                  <div
                    className={styles.regFormHeader}
                    onPointerDown={(e) => {
                      if ((e.target as HTMLElement).closest("button, input, a")) return;
                      if (isBottomSheet) dragControls.start(e);
                    }}
                  >
                    <h3 className={styles.regFormTitle}>
                      {isConsultation
                        ? (language === "ta" ? "நிபுணர் ஆலோசனை முன்பதிவு" : "Book Expert Consultation")
                        : mc.modal.title}
                    </h3>
                    <p className={styles.regFormSubtitle}>
                      {isConsultation
                        ? (language === "ta"
                            ? "நேரடி நிபுணர் ஆலோசனை • தனிப்பயனாக்கப்பட்ட HealthEazy நிபுணர் வழிகாட்டல்"
                            : "Direct Expert Consultation • 1-on-1 HealthEazy Expert Guidance")
                        : mc.modal.subtitle}
                    </p>
                  </div>

                  {/* Form */}
                  <form className={styles.regModalBody} onSubmit={handleFormSubmit}>
                    {/* Full Name */}
                    <div className={styles.formGroup}>
                      <label className={styles.formLabel} htmlFor="reg-name">
                        {mc.modal.nameLabel}
                        <span className={styles.requiredStar}>*</span>
                      </label>
                      <input
                        id="reg-name"
                        type="text"
                        name="name"
                        required
                        placeholder={mc.modal.namePlaceholder}
                        className={`${styles.formInput} ${fieldErrors.name ? styles.inputError : ""}`}
                        value={formData.name}
                        onChange={handleFormChange}
                        onBlur={() => handleBlur("name")}
                        autoComplete="name"
                        aria-invalid={Boolean(fieldErrors.name)}
                      />
                      {fieldErrors.name && (
                        <span className={styles.fieldErrorText}>{fieldErrors.name}</span>
                      )}
                    </div>

                    {/* WhatsApp Number */}
                    <div className={styles.formGroup}>
                      <label className={styles.formLabel} htmlFor="reg-phone">
                        {mc.modal.phoneLabel}
                        <span className={styles.requiredStar}>*</span>
                      </label>
                      <div className={styles.phoneInputWrapper}>
                        {allowInternationalPhone ? (
                          <select
                            id="reg-country-code"
                            aria-label={language === "ta" ? "நாட்டுக் குறியீடு" : "Country / Region code"}
                            className={`${styles.countryCodeSelect} ${fieldErrors.phone ? styles.countryCodePillError : ""}`}
                            value={countryCode}
                            onChange={(e) => {
                              const nextCode = e.target.value;
                              setCountryCode(nextCode);
                              const maxLen = nextCode === "+91" ? 10 : 15;
                              const trimmedDigits = formData.phone.replace(/\D/g, "").slice(0, maxLen);
                              if (trimmedDigits !== formData.phone) {
                                setFormData((prev) => ({ ...prev, phone: trimmedDigits }));
                              }
                              if (fieldErrors.phone && isValidPhoneDigits(trimmedDigits, nextCode, true)) {
                                setFieldErrors((prev) => ({ ...prev, phone: undefined }));
                              }
                            }}
                          >
                            {COUNTRY_CODES.map((c) => (
                              <option key={c.code} value={c.code}>
                                {c.label}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <span className={`${styles.countryCodePill} ${fieldErrors.phone ? styles.countryCodePillError : ""}`}>+91</span>
                        )}
                        <input
                          id="reg-phone"
                          type="tel"
                          name="phone"
                          required
                          pattern={allowInternationalPhone && countryCode !== "+91" ? "[0-9]{6,15}" : "[6-9][0-9]{9}"}
                          maxLength={allowInternationalPhone && countryCode !== "+91" ? 15 : 10}
                          inputMode="numeric"
                          placeholder={
                            allowInternationalPhone && countryCode !== "+91"
                              ? language === "ta"
                                ? "உங்கள் வாட்ஸ்அப் எண்ணை உள்ளிடவும்"
                                : "Enter WhatsApp number"
                              : mc.modal.phonePlaceholder
                          }
                          className={`${allowInternationalPhone ? styles.formInputPhoneNri : styles.formInputPhone} ${fieldErrors.phone ? styles.inputError : ""}`}
                          value={formData.phone}
                          onChange={handleFormChange}
                          onBlur={() => handleBlur("phone")}
                          autoComplete="tel-national"
                          title={
                            allowInternationalPhone && countryCode !== "+91"
                              ? "Please enter a valid mobile number (6-15 digits)"
                              : "Please enter a valid 10-digit mobile number starting with 6, 7, 8, or 9"
                          }
                          aria-invalid={Boolean(fieldErrors.phone)}
                        />
                      </div>
                      {fieldErrors.phone && (
                        <span className={styles.fieldErrorText}>{fieldErrors.phone}</span>
                      )}
                    </div>

                    {/* Age & Occupation (Side by Side) */}
                    <div className={styles.formRowTwoCol}>
                      {/* Age */}
                      <div className={styles.formGroup}>
                        <label className={styles.formLabel} htmlFor="reg-age">
                          {mc.modal.ageLabel || (language === "ta" ? "வயது" : "Age")}
                          <span className={styles.requiredStar}>*</span>
                        </label>
                        <input
                          id="reg-age"
                          type="number"
                          name="age"
                          required
                          min={1}
                          max={119}
                          step={1}
                          inputMode="numeric"
                          placeholder={mc.modal.agePlaceholder || "45"}
                          className={`${styles.formInput} ${fieldErrors.age ? styles.inputError : ""}`}
                          value={formData.age}
                          onChange={handleFormChange}
                          onBlur={() => handleBlur("age")}
                          onKeyDown={handleAgeKeyDown}
                          aria-invalid={Boolean(fieldErrors.age)}
                        />
                        {fieldErrors.age && (
                          <span className={styles.fieldErrorText}>{fieldErrors.age}</span>
                        )}
                      </div>

                      {/* Occupation / Profession (Optional) */}
                      <div className={styles.formGroup}>
                        <label className={styles.formLabel} htmlFor="reg-profession">
                          {mc.modal.professionLabel || (language === "ta" ? "தொழில்" : "Occupation")}
                          <span className={styles.optionalTag}>
                            {language === "ta" ? "(விருப்பப்பட்டால்)" : (mc.modal.optionalText || "(Optional)")}
                          </span>
                        </label>
                        <input
                          id="reg-profession"
                          type="text"
                          name="profession"
                          placeholder={
                            mc.modal.professionPlaceholder ||
                            (language === "ta" ? "உதா: பணி, வணிகம்..." : "e.g. IT, Business...")
                          }
                          className={styles.formInput}
                          value={formData.profession}
                          onChange={handleFormChange}
                          autoComplete="organization-title"
                        />
                      </div>
                    </div>

                    {/* Consultation Mode, Date & Available Slots (Consultation Mode Only) */}
                    {isConsultation && (
                      <>
                        <div className={styles.formGroup}>
                          <label className={styles.formLabel}>
                            {language === "ta" ? "ஆலோசனை முறை" : "Consultation Mode"}
                            <span className={styles.requiredStar}>*</span>
                          </label>
                          <div className={styles.modeToggleGrid} role="radiogroup" aria-label="Consultation Mode">
                            <button
                              type="button"
                              onClick={() =>
                                setFormData((prev) => ({ ...prev, meetingType: "zoom" }))
                              }
                              className={`${styles.modeToggleBtn} ${
                                formData.meetingType === "zoom" ? styles.modeToggleBtnActive : ""
                              }`}
                              aria-pressed={formData.meetingType === "zoom"}
                            >
                              <Video className="w-4 h-4 flex-shrink-0" />
                              <span>
                                {language === "ta" ? "Zoom வீடியோ" : "Zoom Video Call"}
                              </span>
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setFormData((prev) => ({ ...prev, meetingType: "call" }))
                              }
                              className={`${styles.modeToggleBtn} ${
                                formData.meetingType === "call" ? styles.modeToggleBtnActive : ""
                              }`}
                              aria-pressed={formData.meetingType === "call"}
                            >
                              <PhoneCall className="w-4 h-4 flex-shrink-0" />
                              <span>
                                {language === "ta" ? "தொலைபேசி அழைப்பு" : "Phone Call"}
                              </span>
                            </button>
                          </div>
                        </div>

                        <div className={styles.formGroup}>
                          <label className={styles.formLabel} htmlFor="reg-consultation-date">
                            {language === "ta" ? "ஆலோசனை தேதி" : "Preferred Consultation Date"}
                            <span className={styles.requiredStar}>*</span>
                          </label>
                          <input
                            id="reg-consultation-date"
                            type="date"
                            name="consultationDate"
                            required
                            min={getTodayISTDate()}
                            className={`${styles.formInput} ${fieldErrors.consultationDate ? styles.inputError : ""}`}
                            value={formData.consultationDate}
                            onChange={(e) => {
                              const nextDate = e.target.value;
                              setFormData((prev) => ({
                                ...prev,
                                consultationDate: nextDate,
                                consultationSlot: "",
                              }));
                              setFieldErrors((prev) => ({
                                ...prev,
                                consultationDate: undefined,
                                consultationSlot: undefined,
                              }));
                              if (nextDate) {
                                fetchSlotsForDate(nextDate);
                              } else {
                                latestSlotsDateRef.current = "";
                                setSlotsLoading(false);
                                setAvailableSlots([]);
                                setBookedSlots([]);
                                setSlotsError("");
                                setIsPastDateSelected(false);
                              }
                            }}
                            aria-invalid={Boolean(fieldErrors.consultationDate)}
                          />
                          {fieldErrors.consultationDate && (
                            <span className={styles.fieldErrorText}>{fieldErrors.consultationDate}</span>
                          )}
                        </div>

                        <div className={styles.slotsSection}>
                          <div className={styles.slotsHeaderRow}>
                            <label className={styles.formLabel}>
                              {language === "ta" ? "கிடைக்கும் நேரத்தைத் தேர்ந்தெடுக்கவும்" : "Select Available Time Slot"}
                              <span className={styles.requiredStar}>*</span>
                            </label>
                            <button
                              type="button"
                              className={styles.slotsClearBtn}
                              disabled={!formData.consultationDate && !formData.consultationSlot}
                              onClick={handleClearSlotSelection}
                            >
                              {language === "ta" ? "நீக்கு" : "Clear"}
                            </button>
                          </div>

                          {!formData.consultationDate ? (
                            <div className={styles.slotsStatusMsg}>
                              {language === "ta"
                                ? "கிடைக்கும் நேரங்களைப் பார்க்க முதலில் தேதியைத் தேர்ந்தெடுக்கவும்"
                                : "Pick a date above to see available consultation slots"}
                            </div>
                          ) : slotsLoading ? (
                            <div className={styles.slotsLoadingMinimal} role="status" aria-live="polite">
                              <span className={styles.slotsSpinner} aria-hidden="true" />
                              <span>
                                {language === "ta" ? "நேரங்கள் ஏற்றப்படுகின்றன..." : "Loading slots..."}
                              </span>
                            </div>
                          ) : slotsError ? (
                            <div className={`${styles.slotsStatusMsg} ${styles.slotsStatusError}`}>
                              {slotsError}
                            </div>
                          ) : isPastDateSelected ? (
                            <div className={`${styles.slotsStatusMsg} ${styles.slotsStatusError}`}>
                              {language === "ta"
                                ? "கடந்த தேதியைத் தேர்ந்தெடுக்க முடியாது. இன்று அல்லது வரவிருக்கும் தேதியைத் தேர்ந்தெடுக்கவும்."
                                : "Past dates are unavailable. Please select today or an upcoming date."}
                            </div>
                          ) : (() => {
                              const allSlots = Array.from(
                                new Set([...availableSlots, ...bookedSlots])
                              ).sort((a, b) => parseSlotMinutes(a) - parseSlotMinutes(b));

                              if (allSlots.length === 0) {
                                return (
                                  <div className={styles.slotsStatusMsg}>
                                    {language === "ta"
                                      ? "இந்தத் தேதியில் நேரங்கள் எதுவும் இல்லை. வேறு தேதியைத் தேர்ந்தெடுக்கவும்."
                                      : "No slots available for this date. Please choose another date."}
                                  </div>
                                );
                              }

                              return (
                                <div className={styles.slotsGrid} role="radiogroup" aria-label="Consultation Time Slots">
                                  {allSlots.map((slot) => {
                                    const isBooked =
                                      bookedSlots.includes(slot) || !availableSlots.includes(slot);
                                    const isSelected = formData.consultationSlot === slot;
                                    return (
                                      <button
                                        key={slot}
                                        type="button"
                                        disabled={isBooked}
                                        onClick={() => {
                                          if (isBooked) return;
                                          setFormData((prev) => ({ ...prev, consultationSlot: slot }));
                                          setFieldErrors((prev) => ({
                                            ...prev,
                                            consultationSlot: undefined,
                                          }));
                                        }}
                                        className={`${styles.slotBtn} ${
                                          isBooked
                                            ? styles.slotBtnBooked
                                            : isSelected
                                              ? styles.slotBtnSelected
                                              : ""
                                        }`}
                                        aria-pressed={isSelected}
                                      >
                                        <span className={isBooked ? styles.slotTimeStrike : undefined}>
                                          {slot}
                                        </span>
                                        {isBooked && (
                                          <span className={styles.slotBookedTag}>
                                            {language === "ta" ? "Booked" : "Booked"}
                                          </span>
                                        )}
                                      </button>
                                    );
                                  })}
                                </div>
                              );
                            })()}

                          {fieldErrors.consultationSlot && (
                            <span className={styles.fieldErrorText}>{fieldErrors.consultationSlot}</span>
                          )}
                        </div>
                      </>
                    )}

                    {!isConsultation && (
                      <>
                        {/* City / Location (Optional) */}
                        <div className={styles.formGroup}>
                          <label className={styles.formLabel} htmlFor="reg-location">
                            {mc.modal.locationLabel || (language === "ta" ? "ஊர் / இருப்பிடம்" : "City / Location")}
                            <span className={styles.optionalTag}>
                              {language === "ta" ? "(விருப்பப்பட்டால்)" : (mc.modal.optionalText || "(Optional)")}
                            </span>
                          </label>
                          <input
                            id="reg-location"
                            type="text"
                            name="location"
                            placeholder={
                              mc.modal.locationPlaceholder ||
                              (language === "ta" ? "உதா: சென்னை, கோவை, மதுரை..." : "e.g. Chennai, Coimbatore, Madurai...")
                            }
                            className={styles.formInput}
                            value={formData.location}
                            onChange={handleFormChange}
                            autoComplete="address-level2"
                          />
                        </div>

                        {/* Email (Optional) */}
                        <div className={styles.formGroup}>
                          <label className={styles.formLabel} htmlFor="reg-email">
                            {language === "ta" ? "மின்னஞ்சல் முகவரி" : (mc.modal.emailLabel || "Email Address")}
                            <span className={styles.optionalTag}>
                              {language === "ta" ? "(விருப்பப்பட்டால்)" : (mc.modal.optionalText || "(Optional)")}
                            </span>
                          </label>
                          <input
                            id="reg-email"
                            type="email"
                            name="email"
                            placeholder={
                              mc.modal.emailPlaceholder || "name@example.com"
                            }
                            className={`${styles.formInput} ${fieldErrors.email ? styles.inputError : ""}`}
                            value={formData.email}
                            onChange={handleFormChange}
                            onBlur={() => handleBlur("email")}
                            autoComplete="email"
                            aria-invalid={Boolean(fieldErrors.email)}
                          />
                          {fieldErrors.email && (
                            <span className={styles.fieldErrorText}>{fieldErrors.email}</span>
                          )}
                        </div>
                      </>
                    )}

                    {/* Payment Error */}
                    {paymentError && (
                      <div className={styles.modalErrorBanner}>{paymentError}</div>
                    )}

                    {/* Submit Button */}
                    <motion.button
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      disabled={isProcessing}
                      className={styles.modalPayButton}
                    >
                      {isProcessing ? (
                        <div className={styles.buttonLoadingState}>
                          <span className={styles.spinnerIcon} />
                          <span>
                            {isConfirmingBooking
                              ? (language === "ta"
                                  ? formData.meetingType === "call"
                                    ? "உங்கள் ஆலோசனை முன்பதிவை உறுதி செய்கிறோம்..."
                                    : "முன்பதிவை உறுதி செய்து Zoom இணைப்பை உருவாக்குகிறோம்..."
                                  : formData.meetingType === "call"
                                    ? "Confirming your consultation booking..."
                                    : "Confirming your booking & generating Zoom link...")
                              : (language === "ta" ? "இணைக்கிறது..." : "Connecting...")}
                          </span>
                        </div>
                      ) : (
                        <>
                          <div className={styles.btnShimmer} />
                          {/* <Sparkles className="w-4 h-4 flex-shrink-0" /> */}
                          <span>
                            {isConsultation ? getConsultationCtaText(language) : mc.modal.submitBtn}
                          </span>
                          <ArrowRight className={`w-4 h-4 flex-shrink-0 ${styles.btnArrow}`} />
                        </>
                      )}
                    </motion.button>

                    {/* Trust Security Footer */}
                    <div className={styles.modalTrustFooter}>
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                      <span>
                        {IS_PAID
                          ? mc.modal.securityNote
                          : (language === "ta"
                              ? "100% இலவசம் — கார்டு தகவல் தேவையில்லை"
                              : "100% Free — No payment required")}
                      </span>
                    </div>
                  </form>
                </div>
              </div>
            ) : (
              /* Confirmed Booking Screen with WhatsApp Community CTA */
              <div className={styles.successCardContainer}>
                <div className={styles.successIconGlow}>
                  <CheckCircle2 className="w-9 h-9 text-emerald-600" />
                </div>

                <h3 className={styles.successTitle}>
                  {isConsultation
                    ? (language === "ta"
                        ? "முன்பதிவு உறுதி செய்யப்பட்டது! 🎉"
                        : "Booking Confirmed! 🎉")
                    : (language === "ta"
                        ? "முன்பதிவு வெற்றிகரமாக முடிந்தது! 🎉"
                        : "Registration Confirmed! 🎉")}
                </h3>

                <p className={styles.successSubtext}>
                  {isConsultation
                    ? confirmedConsultation?.meetingType === "call"
                      ? (language === "ta"
                          ? "உங்கள் 1-to-1 தொலைபேசி ஆலோசனை உறுதி செய்யப்பட்டது. குறிப்பிட்ட நேரத்தில் எங்கள் நிபுணர் உங்களை அழைப்பார்."
                          : "Your 1-on-1 phone consultation is confirmed! Our expert will call you at your scheduled slot, and booking details have been sent to your WhatsApp.")
                      : (language === "ta"
                          ? "உங்கள் 1-to-1 நிபுணர் ஆலோசனை உறுதி செய்யப்பட்டது. Zoom இணைப்பு மற்றும் விவரங்கள் உங்கள் வாட்ஸ்அப்பிற்கும் அனுப்பப்பட்டுள்ளன."
                          : "Your 1-on-1 expert consultation is confirmed! Your Zoom link and meeting details have also been sent to your WhatsApp.")
                    : (language === "ta"
                        ? "உங்கள் இருக்கை உறுதி செய்யப்பட்டது. நேரலை Zoom இணைப்பு மற்றும் அடுத்தடுத்த மருத்துவ தகவல்களைப் பெற கீழே உள்ள வாட்ஸ்அப் கம்யூனிட்டியில் உடனே இணையுங்கள்."
                        : "Your masterclass seat is locked! Follow the link below to join our private WhatsApp Community for direct Zoom access and session materials.")}
                </p>

                {/* Confirmed VIP Pass Ticket */}
                <div className={styles.confirmedTicketBox}>
                  <div className={styles.ticketCardHeader}>
                    <span className={styles.ticketEventName}>
                      {isConsultation
                        ? (language === "ta" ? "HealthEazy நிபுணர் ஆலோசனை" : "HealthEazy 1-on-1 Consultation")
                        : (language === "ta" ? "HealthEazy நேரலை பாஸ்" : "HealthEazy Live Pass")}
                    </span>
                    {isConsultation && (confirmedConsultation?.bookingRef || consultationOrder?.bookingRef) ? (
                      <span className={styles.bookingRefBadge}>
                        {confirmedConsultation?.bookingRef || consultationOrder?.bookingRef}
                      </span>
                    ) : null}
                  </div>

                  <div className={styles.ticketDivider} />

                  <div className={styles.ticketPassDetails}>
                    <div className={styles.ticketPassRow}>
                      <span className={styles.ticketRowLabel}>{mc.modal.nameLabel}:</span>
                      <span className={styles.ticketRowVal}>
                        {formData.name || "Attendee"}{" "}
                        {formData.age ? `(${formData.age} yrs)` : ""}
                      </span>
                    </div>
                    <div className={styles.ticketPassRow}>
                      <span className={styles.ticketRowLabel}>WhatsApp:</span>
                      <span className={styles.ticketRowVal}>
                        {allowInternationalPhone ? countryCode : "+91"} {formData.phone}
                      </span>
                    </div>
                    {isConsultation && (confirmedConsultation?.date || formData.consultationDate) ? (
                      <div className={styles.ticketPassRow}>
                        <span className={styles.ticketRowLabel}>
                          {language === "ta" ? "தேதி & நேரம்:" : "Date & Slot:"}
                        </span>
                        <span className={styles.ticketRowVal}>
                          {confirmedConsultation?.date || formData.consultationDate} •{" "}
                          {confirmedConsultation?.timeSlot || formData.consultationSlot}
                        </span>
                      </div>
                    ) : null}
                    {isConsultation ? (
                      <div className={styles.ticketPassRow}>
                        <span className={styles.ticketRowLabel}>
                          {language === "ta" ? "ஆலோசனை முறை:" : "Mode:"}
                        </span>
                        <span className={styles.ticketRowVal}>
                          {(confirmedConsultation?.meetingType || formData.meetingType) === "call"
                            ? (language === "ta" ? "தொலைபேசி அழைப்பு" : "Phone Call")
                            : (language === "ta" ? "Zoom வீடியோ" : "Zoom Video Call")}
                        </span>
                      </div>
                    ) : null}
                    {isConsultation && confirmedConsultation?.zoomPassword ? (
                      <div className={styles.ticketPassRow}>
                        <span className={styles.ticketRowLabel}>
                          {language === "ta" ? "Zoom கடவுச்சொல்:" : "Zoom Passcode:"}
                        </span>
                        <span className={styles.ticketRowVal}>{confirmedConsultation.zoomPassword}</span>
                      </div>
                    ) : null}
                    {formData.location ? (
                      <div className={styles.ticketPassRow}>
                        <span className={styles.ticketRowLabel}>
                          {mc.modal.locationLabel || (language === "ta" ? "ஊர் / இருப்பிடம்:" : "City / Location:")}
                        </span>
                        <span className={styles.ticketRowVal}>{formData.location}</span>
                      </div>
                    ) : null}
                    {formData.profession ? (
                      <div className={styles.ticketPassRow}>
                        <span className={styles.ticketRowLabel}>
                          {mc.modal.professionLabel || (language === "ta" ? "தொழில்:" : "Occupation:")}
                        </span>
                        <span className={styles.ticketRowVal}>{formData.profession}</span>
                      </div>
                    ) : null}
                    {!isConsultation ? (
                      <div className={styles.ticketPassRow}>
                        <span className={styles.ticketRowLabel}>{mc.meta.date.label}:</span>
                        <span className={styles.ticketRowVal}>
                          {mc.meta.date.value} ({mc.meta.time.value})
                        </span>
                      </div>
                    ) : null}
                  </div>
                </div>

                {/* Consultation Zoom/Call Card (or Masterclass WhatsApp Community CTA) */}
                {isConsultation ? (
                  confirmedConsultation?.zoomMeetingLink &&
                  confirmedConsultation.meetingType !== "call" ? (
                    <div className={styles.zoomHeroCard}>
                      <div className={styles.zoomCardHeader}>
                        <h4 className={styles.zoomCardTitle}>
                          {language === "ta"
                            ? "உங்கள் Zoom ஆலோசனை இணைப்பு தயார்"
                            : "Your Zoom Meeting Link is Ready"}
                        </h4>
                        <p className={styles.zoomCardSubtext}>
                          {language === "ta"
                            ? "ஆலோசனை நேரத்திற்கு 5 நிமிடம் முன்பு கீழே உள்ள இணைப்பை கிளிக் செய்து இணையவும்."
                            : "Join 5 minutes before your scheduled slot using the button below."}
                        </p>
                      </div>
                      <a
                        href={confirmedConsultation.zoomMeetingLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.zoomPrimaryBtn}
                      >
                        <span>
                          {language === "ta" ? "Zoom மீட்டிங்கில் இணையுங்கள்" : "Join Zoom Meeting"}
                        </span>
                        <ExternalLink className="w-4 h-4 flex-shrink-0" />
                      </a>
                      <div className={styles.waDirectLinkHint}>
                        <span>{language === "ta" ? "நேரடி இணைப்பு: " : "Meeting link: "}</span>
                        <a
                          href={confirmedConsultation.zoomMeetingLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.waDirectLinkText}
                        >
                          {confirmedConsultation.zoomMeetingLink}
                        </a>
                      </div>
                    </div>
                  ) : (
                    <div className={styles.zoomHeroCard}>
                      <div className={styles.zoomCardHeader}>
                        <h4 className={styles.zoomCardTitle}>
                          {confirmedConsultation?.meetingType === "call"
                            ? (language === "ta"
                                ? "தொலைபேசி ஆலோசனை உறுதி செய்யப்பட்டது"
                                : "Phone Consultation Scheduled")
                            : (language === "ta"
                                ? "ஆலோசனை உறுதி செய்யப்பட்டது"
                                : "Consultation Scheduled")}
                        </h4>
                        <p className={styles.zoomCardSubtext}>
                          {confirmedConsultation?.meetingType === "call"
                            ? (language === "ta"
                                ? `உங்கள் ஆலோசனை நேரத்தில் எங்கள் HealthEazy நிபுணர் +91 ${formData.phone} எண்ணிற்கு அழைப்பார்.`
                                : `Our HealthEazy expert will call you on +91 ${formData.phone} at your scheduled slot.`)
                            : (language === "ta"
                                ? "உங்கள் Zoom இணைப்பு மற்றும் விவரங்கள் உங்கள் வாட்ஸ்அப்பிற்கு அனுப்பப்பட்டுள்ளன."
                                : "Your Zoom link and confirmation details have been sent to your WhatsApp.")}
                        </p>
                      </div>
                    </div>
                  )
                ) : (
                  <div className={styles.whatsappHeroCard}>
                  <div className={styles.whatsappCardHeader}>
                    <div className={styles.whatsappIconCircle}>
                      <WhatsAppIcon className={styles.waCircleIcon} />
                    </div>
                    <div className={styles.whatsappCardTitles}>
                      <h4 className={styles.waCardMainTitle}>
                        {mc.modal.whatsappCommunityHeading ||
                          (language === "ta"
                            ? "அடுத்த முக்கிய நடவடிக்கை: வாட்ஸ்அப் குழுவில் இணையுங்கள்"
                            : "Action Required: Join Attendee Community")}
                      </h4>
                      <p className={styles.waCardSubtext}>
                        {mc.modal.whatsappCommunitySubtext ||
                          (language === "ta"
                            ? "நேரலை Zoom இணைப்பு, டயட் PDF மற்றும் அமர்வு தகவல்கள் அனைத்தும் இந்த பிரத்யேக குழுவிலேயே பகிரப்படும்."
                            : "Live Zoom webcast link, action materials, and live doctor Q&A access will only be shared inside this private WhatsApp community.")}
                      </p>
                    </div>
                  </div>

                  <a
                    href={WHATSAPP_COMMUNITY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.whatsappPrimaryBtn}
                    onClick={() => trackWhatsAppClick("post_registration", language)}
                  >
                    <WhatsAppIcon className="w-5 h-5 flex-shrink-0" />
                    <span>
                      {mc.modal.whatsappCommunityBtn ||
                        (language === "ta"
                          ? "வாட்ஸ்அப் கம்யூனிட்டியில் இணையுங்கள்"
                          : "Join WhatsApp Community")}
                    </span>
                    <ExternalLink className="w-4 h-4 flex-shrink-0" />
                  </a>

                  <div className={styles.waDirectLinkHint}>
                    <span>
                      {language === "ta" ? "லிங்க் மூலம் இணைய: " : "Direct invite link: "}
                    </span>
                    <a
                      href={WHATSAPP_COMMUNITY_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.waDirectLinkText}
                      onClick={() => trackWhatsAppClick("post_registration", language)}
                    >
                      {WHATSAPP_COMMUNITY_URL.replace(/^https?:\/\//, "")}
                    </a>
                  </div>
                </div>
                )}

                {/* Action Buttons */}
                <div className={styles.successActionBtns}>
                  <button
                    type="button"
                    className={styles.calendarBtn}
                    onClick={handleAddToCalendar}
                  >
                    <CalendarPlus className="w-4 h-4" />
                    <span>
                      {language === "ta"
                        ? "Google Calendar-ல் நினைவூட்டல் சேர்க்க"
                        : "Add to Google Calendar"}
                    </span>
                  </button>

                  <button
                    type="button"
                    className={styles.doneBtn}
                    onClick={closeModal}
                  >
                    {mc.modal.closeBtn}
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
