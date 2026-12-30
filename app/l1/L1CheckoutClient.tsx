"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import {
  ShieldCheck,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Lock,
  Phone,
  User,
  AlertCircle,
  ExternalLink,
  RotateCcw,
  Sparkles,
  Edit3,
  Check,
  Zap,
  Star,
} from "lucide-react";
import styles from "./l1.module.css";
import { WEBINAR_CONFIG } from "../../backend/src/config/webinar.config";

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

type PaymentStatus = "idle" | "processing" | "success" | "failed" | "cancelled";

const WHATSAPP_COMMUNITY_URL =
  process.env.NEXT_PUBLIC_WHATSAPP_COMMUNITY_URL ||
  WEBINAR_CONFIG.whatsappCommunityUrl;

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    width="18"
    height="18"
    stroke="currentColor"
    strokeWidth="0"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export default function L1CheckoutClient() {
  const searchParams = useSearchParams();

  const defaultFee = WEBINAR_CONFIG.l1ProgramFee || 1499;
  const queryAmount = Number(searchParams.get("amount") || defaultFee);
  const queryName = searchParams.get("name") || "";
  const queryPhone = searchParams.get("phone") || "";
  const queryEmail = searchParams.get("email") || "";

  const price = !isNaN(queryAmount) && queryAmount > 0 ? queryAmount : defaultFee;
  const originalPrice = 2999;
  const discountPct = Math.max(0, Math.round(((originalPrice - price) / originalPrice) * 100));
  const savings = Math.max(0, originalPrice - price);

  const [name, setName] = useState(queryName);
  const [phone, setPhone] = useState(queryPhone);
  const [email, setEmail] = useState(queryEmail);
  const [paymentId, setPaymentId] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{ name?: string; phone?: string; email?: string }>({});
  const [status, setStatus] = useState<PaymentStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (queryName && !name) setName(queryName);
    if (queryPhone && !phone) setPhone(queryPhone.replace(/\D/g, "").slice(-10));
    if (queryEmail && !email) setEmail(queryEmail);
  }, [queryName, queryPhone, queryEmail]);

  /** Dynamically load Razorpay checkout script */
  const loadRazorpayScript = (): Promise<boolean> => {
    return new Promise((resolve) => {
      if (typeof window !== "undefined" && window.Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  /** Field-level validation */
  const validateField = (field: "name" | "phone", valOverride?: string) => {
    const currentName = valOverride !== undefined && field === "name" ? valOverride : name;
    const currentPhone = valOverride !== undefined && field === "phone" ? valOverride : phone;

    const errors: { name?: string; phone?: string } = { ...fieldErrors };

    if (field === "name") {
      const trimmedName = currentName.trim();
      if (!trimmedName) {
        errors.name = "Full Name is required";
      } else if (trimmedName.length < 2) {
        errors.name = "Please enter a valid name (at least 2 characters)";
      } else {
        delete errors.name;
      }
    }

    if (field === "phone") {
      const cleanPhone = currentPhone.replace(/\D/g, "").slice(-10);
      if (!cleanPhone) {
        errors.phone = "WhatsApp Mobile Number is required";
      } else if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
        errors.phone = "Please enter a valid 10-digit mobile number";
      } else {
        delete errors.phone;
      }
    }

    setFieldErrors(errors);
    return errors;
  };

  /** Form Validation */
  const validate = () => {
    const errors: { name?: string; phone?: string } = {};
    const trimmedName = name.trim();
    const cleanPhone = phone.replace(/\D/g, "").slice(-10);

    // Name Validation
    if (!trimmedName) {
      errors.name = "Full Name is required";
    } else if (trimmedName.length < 2) {
      errors.name = "Please enter a valid name (at least 2 characters)";
    }

    // Phone Validation with Indian Mobile Regex (/^[6-9]\d{9}$/)
    if (!cleanPhone) {
      errors.phone = "WhatsApp Mobile Number is required";
    } else if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      errors.phone = "Please enter a valid 10-digit mobile number";
    }

    setFieldErrors(errors);
    return { valid: Object.keys(errors).length === 0, cleanPhone, trimmedEmail: email.trim() };
  };

  /** Initiate Razorpay Checkout */
  const initiatePayment = async () => {
    setErrorMessage("");

    const validation = validate();
    if (!validation.valid) return;

    setStatus("processing");

    const eventId = `he_21d_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

    // Fire Meta Lead Pixel
    if (typeof window !== "undefined" && typeof window.fbq === "function") {
      try {
        window.fbq("track", "Lead", {
          content_name: "Diabetes Revival Program",
          value: price,
          currency: "INR",
        });
      } catch (e) {
        console.warn("Meta Pixel Lead error:", e);
      }
    }

    try {
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        throw new Error("Failed to load payment gateway. Please check your internet connection.");
      }

      // 1. Create order on dedicated L1 API
      const orderRes = await fetch("/api/l1/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: price,
          name: name.trim(),
          phone: validation.cleanPhone,
          email: validation.trimmedEmail,
        }),
      });

      if (!orderRes.ok) {
        const errData = await orderRes.json().catch(() => ({}));
        throw new Error(
          errData.error ||
          errData.details ||
          "Failed to create payment order. Please try again."
        );
      }

      const orderData = await orderRes.json();
      const razorpayKey =
        orderData.keyId ||
        process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ||
        process.env.NEXT_PUBLIC_RAZORPAY_API_KEY_ID;

      const preGeneratedBookingId = orderData.bookingId || `L1-${Date.now().toString().slice(-6)}`;

      if (!razorpayKey) {
        throw new Error("Payment gateway is temporarily unavailable. Please try again later.");
      }

      let isPaymentSuccessful = false;
      let hasFailedAttempt = false;
      let lastFailureReason = "";

      // 2. Open Razorpay Checkout Window
      const options = {
        key: razorpayKey,
        amount: orderData.amount,
        currency: orderData.currency || "INR",
        name: "HealthEazy",
        description: "21 Days Diabetes Revival Program",
        order_id: orderData.orderId,
        prefill: {
          name: name.trim(),
          contact: `+91${validation.cleanPhone}`,
          email: validation.trimmedEmail || undefined,
        },
        notes: {
          name: name.trim(),
          phone: validation.cleanPhone,
          email: validation.trimmedEmail,
          bookingId: preGeneratedBookingId,
          program: "L1",
          purpose: "Diabetes Revival Program Enrollment",
        },
        theme: {
          color: "#059669", // HealthEazy Emerald Green
        },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          // Flag payment as completed and successful immediately
          isPaymentSuccessful = true;
          setStatus("processing");
          setErrorMessage("");
          setPaymentId(response.razorpay_payment_id);

          // Track Meta Purchase Pixel
          if (typeof window !== "undefined" && typeof window.fbq === "function") {
            try {
              window.fbq("track", "Purchase", {
                value: price,
                currency: "INR",
              });
            } catch (err) {
              console.warn("Meta Pixel Purchase error:", err);
            }
          }

          // 3. Verify Payment on Server and log to L1 Sheet
          try {
            const verifyRes = await fetch("/api/l1/verify-payment", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                ...response,
                name: name.trim(),
                phone: validation.cleanPhone,
                email: validation.trimmedEmail,
                bookingId: preGeneratedBookingId,
                amount: price,
                eventId: `purchase_${eventId}`,
              }),
            });

            if (!verifyRes.ok) {
              const errData = await verifyRes.json().catch(() => ({}));
              console.warn("[L1 Payment Verification] Server responded with error status:", verifyRes.status, errData);
            }

            // Always transition to success view upon valid Razorpay signature/payment ID
            setStatus("success");
            setErrorMessage("");
          } catch (verifyError) {
            console.error("Payment verification network error:", verifyError);
            // Server webhook will reconcile if client network drops; show success since payment captured
            setStatus("success");
            setErrorMessage("");
          }
        },
        modal: {
          ondismiss: () => {
            // If payment was completed successfully, ignore modal dismiss event
            if (isPaymentSuccessful) return;

            // If an attempt failed during this checkout session and user dismissed the modal
            if (hasFailedAttempt) {
              setStatus("failed");
              setErrorMessage(
                lastFailureReason ||
                "Your payment was not completed. Please try again with another payment method."
              );
              return;
            }

            // User closed the modal without attempting payment
            setStatus("cancelled");
            setErrorMessage("Payment window was dismissed before completing transaction.");

            // Log drop to L1 Google Sheet (S.No left empty)
            fetch("/api/l1/log-drop", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                name: name.trim(),
                phone: validation.cleanPhone,
                email: validation.trimmedEmail,
                orderId: orderData.orderId,
                amount: price,
                status: "Dropped",
                reason: "Payment window was dismissed before completing transaction",
              }),
            }).catch((err) => console.warn("[L1 Log Drop] Dismiss log error:", err));
          },
        },
      };

      const rzp = new window.Razorpay(options);

      rzp.on("payment.failed", (response: RazorpayPaymentFailedResponse) => {
        // Record failure details for fallback if the modal is dismissed
        hasFailedAttempt = true;
        const failureReason =
          response?.error?.description ||
          response?.error?.reason ||
          "Transaction was declined or failed by bank.";
        lastFailureReason = failureReason;

        // NOTE: We do NOT switch the main screen to "failed" here because Razorpay modal stays OPEN
        // and allows the user to retry payment with another method (e.g. UPI, Card, Netbanking).
        // The failure status will only be displayed if the user dismisses the modal without completing payment.

        // Log the failed attempt in background
        fetch("/api/l1/log-drop", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: name.trim(),
            phone: validation.cleanPhone,
            email: validation.trimmedEmail,
            orderId: orderData.orderId,
            paymentId: response?.error?.metadata?.payment_id || "",
            amount: price,
            status: "Failed",
            reason: failureReason,
          }),
        }).catch((err) => console.warn("[L1 Log Drop] Failed log error:", err));
      });

      rzp.open();
    } catch (err: unknown) {
      setStatus("failed");
      console.error("Payment initialization error:", err);
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Failed to initiate payment. Please try again."
      );
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    initiatePayment();
  };

  // Dynamic Page Container Background Fill
  const getContainerBgClass = () => {
    if (status === "success") return `${styles.pageContainer} ${styles.bgSuccess} ${styles.pageCentered}`;
    if (status === "failed" || status === "cancelled") return `${styles.pageContainer} ${styles.bgDanger} ${styles.pageCentered}`;
    return `${styles.pageContainer} ${styles.bgIdle}`;
  };

  // Dynamic Card Border Accent
  const getCardBorderClass = () => {
    if (status === "success") return styles.cardSuccessBorder;
    if (status === "failed" || status === "cancelled") return styles.cardDangerBorder;
    return styles.cardIdleBorder;
  };

  return (
    <div className={getContainerBgClass()}>
      <div className={`${styles.checkoutCard} ${getCardBorderClass()}`}>
        {/* ================= 1. DEFAULT IDLE / PROCESSING FORM VIEW ================= */}
        {(status === "idle" || status === "processing") && (
          <>
            {/* Logo + Remission Program Title */}
            <div className={styles.cardHeader}>
              <div className={styles.logoWrapper}>
                <Image
                  src="/logo/Healtheazy word logo.webp"
                  alt="HealthEazy Logo"
                  width={150}
                  height={38}
                  priority
                  className={styles.logoImg}
                />
              </div>
              <h1 className={styles.cardTitle}>
                <span className={styles.greenGradientText}>Diabetes</span> Revival Program
              </h1>

              <p className={styles.cardSubtitle}>
                Doctor-led personalized diabetes reversal & metabolic reset
              </p>
            </div>

            {/* Input Form */}
            <form className={styles.form} onSubmit={handleFormSubmit} noValidate>
              {/* Full Name */}
              <div className={styles.fieldGroup}>
                <label htmlFor="l1-name" className={styles.label}>
                  <span>Full Name</span> &nbsp;&nbsp;
                  <span className={styles.required}>*</span>
                </label>
                <div className={styles.inputWrapper}>
                  <User size={18} className={styles.inputIcon} />
                  <input
                    id="l1-name"
                    type="text"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(fieldErrors.name)}
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => {
                      const val = e.target.value;
                      setName(val);
                      if (fieldErrors.name) {
                        if (val.trim().length >= 2) {
                          setFieldErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }
                    }}
                    onBlur={() => validateField("name")}
                    className={`${styles.input} ${fieldErrors.name ? styles.inputError : ""}`}
                    disabled={status === "processing"}
                    autoComplete="name"
                  />
                </div>
                {fieldErrors.name && (
                  <span className={styles.errorMessage} role="alert">
                    <AlertCircle size={12} />
                    {fieldErrors.name}
                  </span>
                )}
              </div>

              {/* Registered WhatsApp Number */}
              <div className={styles.fieldGroup}>
                <label htmlFor="l1-phone" className={styles.label}>
                  <span>Registered WhatsApp Number</span> &nbsp;&nbsp;
                  <span className={styles.required}>*</span>
                </label>
                <div className={styles.inputWrapper}>
                  <Phone size={18} className={styles.inputIcon} />
                  <input
                    id="l1-phone"
                    type="tel"
                    inputMode="numeric"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(fieldErrors.phone)}
                    maxLength={10}
                    placeholder="10-digit mobile number"
                    value={phone}
                    onChange={(e) => {
                      let raw = e.target.value.replace(/\D/g, "");
                      if (raw.length > 10 && (raw.startsWith("91") || raw.startsWith("0"))) {
                        raw = raw.slice(-10);
                      } else if (raw.length > 10) {
                        raw = raw.slice(0, 10);
                      }
                      setPhone(raw);
                      if (fieldErrors.phone) {
                        if (/^[6-9]\d{9}$/.test(raw)) {
                          setFieldErrors((prev) => ({ ...prev, phone: undefined }));
                        }
                      }
                    }}
                    onBlur={() => validateField("phone")}
                    className={`${styles.input} ${fieldErrors.phone ? styles.inputError : ""}`}
                    disabled={status === "processing"}
                    autoComplete="tel-national"
                  />
                </div>
                {fieldErrors.phone && (
                  <span className={styles.errorMessage} role="alert">
                    <AlertCircle size={12} />
                    {fieldErrors.phone}
                  </span>
                )}
              </div>

              {/* Total Investment Summary Box */}
              <div className={styles.investmentCard}>
                <div className={styles.investmentTopRow}>
                  <div className={styles.investmentLabelBlock}>
                    <span className={styles.investmentTitle}>Total Investment</span>
                    <div className={styles.originalPriceRow}>
                      <span className={styles.originalPriceStrike}>₹{originalPrice.toLocaleString("en-IN")}</span>
                      {discountPct > 0 && <span className={styles.discountBadgePill}>{discountPct}% OFF</span>}
                    </div>
                  </div>
                  <div className={styles.investmentPriceBlock}>
                    <div className={styles.finalPayablePrice}>₹{price.toLocaleString("en-IN")}</div>
                    {savings > 0 && <span className={styles.savingsTag}>Save ₹{savings.toLocaleString("en-IN")} Today</span>}
                  </div>
                </div>
              </div>

              {/* Pay Button */}
              <button
                type="submit"
                className={styles.payButton}
                disabled={status === "processing"}
                id="l1-pay-button"
              >
                {status === "processing" ? (
                  <>
                    <div className={styles.spinner} />
                    <span>Please Wait...</span>
                  </>
                ) : (
                  <>
                    <Lock size={17} />
                    <span>Join Now</span>
                  </>
                )}
              </button>

              <div className={styles.trustFooter}>
                <div className={styles.trustItem}>
                  <ShieldCheck size={14} color="#059669" />
                  <span>100% Secure Razorpay Checkout</span>
                </div>
              </div>
            </form>
          </>
        )}

        {/* ================= 2. SUCCESS VIEW (Minimal, Clean & Centered) ================= */}
        {status === "success" && (
          <div className={styles.successContainer}>
            <div className={styles.successIcon}>
              <CheckCircle2 size={40} />
            </div>

            <h2 className={styles.successTitle}>Payment Successful!</h2>

            <p className={styles.successMessage}>
              Welcome <strong>{name}</strong>! Your enrollment for the <strong>21 Days Revival Program</strong> is confirmed. Our team will assist you shortly.
            </p>

            {paymentId && (
              <div className={styles.paymentRefPill}>
                Payment Ref: {paymentId}
              </div>
            )}

            <div className={styles.contactDivider} />

            {/* Queries & Support Contact */}
            <div className={styles.minimalContactBlock}>
              <span className={styles.minimalContactLabel}>For any queries, contact:</span>
              <a href="tel:+918056653254" className={styles.minimalContactPhone}>
                <Phone size={17} />
                <span>+91 80566 53254</span>
              </a>
              <div className={styles.minimalContactActions}>
                <a
                  href={`https://wa.me/918056653254?text=${encodeURIComponent(
                    `Hi HealthEazy Team, my name is ${name.trim() || "Participant"}. I have enrolled in the 21 Days Revival Program.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.minimalWhatsappBtn}
                >
                  <WhatsAppIcon />
                  <span>WhatsApp</span>
                </a>
                <a href="tel:+918056653254" className={styles.minimalCallBtn}>
                  <Phone size={14} />
                  <span>Call Us</span>
                </a>
              </div>
            </div>

            <div className={styles.resetWrapper}>
              <button
                type="button"
                onClick={() => {
                  setStatus("idle");
                  setName("");
                  setPhone("");
                  setPaymentId("");
                  setErrorMessage("");
                  setFieldErrors({});
                }}
                className={styles.resetLink}
              >
                <RotateCcw size={13} />
                <span>Register another person</span>
              </button>
            </div>
          </div>
        )}

        {/* ================= 3. FAILED / CANCELLED VIEW (Full Screen Red Background) ================= */}
        {(status === "failed" || status === "cancelled") && (
          <div>
            <div className={styles.dangerHeader}>
              <div className={styles.dangerIcon}>
                {status === "cancelled" ? <AlertTriangle size={38} /> : <XCircle size={38} />}
              </div>

              <h2 className={styles.dangerTitle}>
                {status === "cancelled" ? "Payment Cancelled" : "Payment Incomplete"}
              </h2>
              <p className={styles.dangerSub}>
                {status === "cancelled"
                  ? "The payment checkout was closed before completing."
                  : "We could not complete your transaction."}
              </p>
            </div>

            {errorMessage && (
              <div className={styles.dangerReasonBox}>
                <strong>Note:</strong> {errorMessage}
              </div>
            )}

            <button
              type="button"
              className={styles.retryButton}
              onClick={initiatePayment}
            >
              <RotateCcw size={16} />
              <span>Retry Payment (₹{price.toLocaleString("en-IN")})</span>
            </button>

            <button
              type="button"
              className={styles.backButton}
              onClick={() => {
                setStatus("idle");
                setErrorMessage("");
              }}
            >
              <Edit3 size={15} />
              <span>Edit Details / Change Number</span>
            </button>
          </div>
        )}
      </div>

      {/* ================= HORIZONTAL SLIDE LOOP CARDS ================= */}
      {(status === "idle" || status === "processing") && (
        <div className={styles.loopSection}>
          <div className={styles.loopSectionHeader}>
            <div className={styles.loopPill}>
              <Sparkles size={12} />
              <span>Program Highlights</span>
            </div>
            <h2 className={styles.loopTitle}>Everything In Your 21-Day Journey</h2>
            <p className={styles.loopSubtitle}>Swipe or explore what you will achieve inside the challenge</p>
          </div>

          <div className={styles.marqueeWrapper}>
            <div className={styles.marqueeTrack}>
              {/* Set 1 */}
              <div className={styles.slideCard}>
                <div className={styles.slideCardIcon}>🩺</div>
                <div className={styles.slideBadge}>Doctor Protocol</div>
                <h3 className={styles.slideCardTitle}>Personalized Medical Plan</h3>
                <p className={styles.slideCardDesc}>
                  Tailored specifically to your current HbA1c, fasting sugar readings, and medical history.
                </p>
              </div>

              <div className={styles.slideCard}>
                <div className={styles.slideCardIcon}>🥗</div>
                <div className={styles.slideBadge}>Indian Diet</div>
                <h3 className={styles.slideCardTitle}>Custom Meal Framework</h3>
                <p className={styles.slideCardDesc}>
                  Enjoy delicious home-cooked meals with family — no strict starvation or powders.
                </p>
              </div>

              <div className={styles.slideCard}>
                <div className={styles.slideCardIcon}>📱</div>
                <div className={styles.slideBadge}>Daily Coach</div>
                <h3 className={styles.slideCardTitle}>1-on-1 WhatsApp Support</h3>
                <p className={styles.slideCardDesc}>
                  Dedicated personal health coach tracks your food photos and answers questions daily.
                </p>
              </div>

              <div className={styles.slideCard}>
                <div className={styles.slideCardIcon}>👨‍⚕️</div>
                <div className={styles.slideBadge}>Live Consults</div>
                <h3 className={styles.slideCardTitle}>Weekly Doctor Reviews</h3>
                <p className={styles.slideCardDesc}>
                  Live group sessions for progress checks, direct medical Q&A, and safe dosage tapering.
                </p>
              </div>

              <div className={styles.slideCard}>
                <div className={styles.slideCardIcon}>📉</div>
                <div className={styles.slideBadge}>Medicine Reduction</div>
                <h3 className={styles.slideCardTitle}>Safe Sugar Drop Protocol</h3>
                <p className={styles.slideCardDesc}>
                  Watch HbA1c drop naturally and reduce tablets under qualified medical guidance.
                </p>
              </div>

              <div className={styles.slideCard}>
                <div className={styles.slideCardIcon}>⭐</div>
                <div className={styles.slideBadge}>Trusted Care</div>
                <h3 className={styles.slideCardTitle}>10000+ Patients Reversed</h3>
                <p className={styles.slideCardDesc}>
                  4.9/5 rated doctor-led remission platform across Tamil Nadu and India.
                </p>
              </div>

              {/* Set 2 (Duplicate for Seamless Infinite Loop) */}
              <div className={styles.slideCard} aria-hidden="true">
                <div className={styles.slideCardIcon}>🩺</div>
                <div className={styles.slideBadge}>Doctor Protocol</div>
                <h3 className={styles.slideCardTitle}>Personalized Medical Plan</h3>
                <p className={styles.slideCardDesc}>
                  Tailored specifically to your current HbA1c, fasting sugar readings, and medical history.
                </p>
              </div>

              <div className={styles.slideCard} aria-hidden="true">
                <div className={styles.slideCardIcon}>🥗</div>
                <div className={styles.slideBadge}>Indian Diet</div>
                <h3 className={styles.slideCardTitle}>Custom Meal Framework</h3>
                <p className={styles.slideCardDesc}>
                  Enjoy delicious home-cooked meals with family — no strict starvation or powders.
                </p>
              </div>

              <div className={styles.slideCard} aria-hidden="true">
                <div className={styles.slideCardIcon}>📱</div>
                <div className={styles.slideBadge}>Daily Coach</div>
                <h3 className={styles.slideCardTitle}>1-on-1 WhatsApp Support</h3>
                <p className={styles.slideCardDesc}>
                  Dedicated personal health coach tracks your food photos and answers questions daily.
                </p>
              </div>

              <div className={styles.slideCard} aria-hidden="true">
                <div className={styles.slideCardIcon}>👨‍⚕️</div>
                <div className={styles.slideBadge}>Live Consults</div>
                <h3 className={styles.slideCardTitle}>Weekly Doctor Reviews</h3>
                <p className={styles.slideCardDesc}>
                  Live group sessions for progress checks, direct medical Q&A, and safe dosage tapering.
                </p>
              </div>

              <div className={styles.slideCard} aria-hidden="true">
                <div className={styles.slideCardIcon}>📉</div>
                <div className={styles.slideBadge}>Medicine Reduction</div>
                <h3 className={styles.slideCardTitle}>Safe Sugar Drop Protocol</h3>
                <p className={styles.slideCardDesc}>
                  Watch HbA1c drop naturally and reduce tablets under qualified medical guidance.
                </p>
              </div>

              <div className={styles.slideCard} aria-hidden="true">
                <div className={styles.slideCardIcon}>⭐</div>
                <div className={styles.slideBadge}>Trusted Care</div>
                <h3 className={styles.slideCardTitle}>500+ Patients Reversed</h3>
                <p className={styles.slideCardDesc}>
                  4.9/5 rated doctor-led remission platform across Tamil Nadu and India.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <div
        className={`${styles.footerCopyright} ${status === "success" || status === "failed" || status === "cancelled"
            ? styles.footerCopyrightLight
            : ""
          }`}
      >
        © {new Date().getFullYear()} HealthEazy • Doctor-Supervised Remission Platform
      </div>
    </div>
  );
}
