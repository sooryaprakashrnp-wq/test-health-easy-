"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import type { MasterclassCopy, MasterclassLang } from "../../config/masterclassContent";
import styles from "../styles/Masterclass.module.css";

interface MasterclassModalProps {
  isOpen: boolean;
  onClose: () => void;
  copy: MasterclassCopy["modal"];
  lang: MasterclassLang;
}

export default function MasterclassModal({
  isOpen,
  onClose,
  copy,
  lang,
}: MasterclassModalProps) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [occupation, setOccupation] = useState("");
  const [location, setLocation] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const trimmedName = name.trim();
    const cleanPhone = phone.replace(/\D/g, "").slice(-10);
    const ageNum = Number(age);

    if (!trimmedName || !age.trim() || !phone.trim()) {
      setError(copy.errorRequired);
      return;
    }

    if (!Number.isInteger(ageNum) || ageNum < 18 || ageNum > 110) {
      setError(copy.errorAge);
      return;
    }

    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      setError(copy.errorPhone);
      return;
    }

    setSubmitting(true);
    try {
      let campaign = "Direct";
      try {
        const params = new URLSearchParams(window.location.search);
        campaign =
          params.get("utm_campaign") ||
          params.get("utm_source") ||
          localStorage.getItem("healtheazy_campaign") ||
          "Direct";
      } catch {
        // ignore storage errors
      }

      const res = await fetch("/api/register-free", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          age: String(ageNum),
          phone: cleanPhone,
          email: email.trim(),
          profession: occupation.trim(),
          location: location.trim(),
          campaign,
          programType: "webinar",
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data?.error || copy.errorServer);
        setSubmitting(false);
        return;
      }

      const langParam = lang === "en" ? "eng" : "tam";
      const bookingId = encodeURIComponent(data?.bookingId || "");
      onClose();
      router.push(`/thank-you?lang=${langParam}${bookingId ? `&bookingId=${bookingId}` : ""}`);
    } catch {
      setError(copy.errorServer);
      setSubmitting(false);
    }
  };

  return (
    <div
      className={styles.modalBackdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="reg-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={styles.modalCard}>
        <button
          type="button"
          className={styles.modalClose}
          onClick={onClose}
          aria-label="Close registration popup"
        >
          <X size={18} aria-hidden="true" />
        </button>

        <span className={styles.modalEyebrow}>{copy.eyebrow}</span>
        <h2 id="reg-modal-title" className={styles.modalTitle}>
          {copy.title}
        </h2>
        <p className={styles.modalSubtitle}>{copy.subtitle}</p>

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={styles.field}>
            <label htmlFor="reg-name" className={styles.label}>
              {copy.nameLabel}
            </label>
            <input
              id="reg-name"
              type="text"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={copy.namePlaceholder}
              className={styles.input}
            />
          </div>

          <div className={styles.formRowTwo}>
            <div className={styles.field}>
              <label htmlFor="reg-age" className={styles.label}>
                {copy.ageLabel}
              </label>
              <input
                id="reg-age"
                type="number"
                required
                min={18}
                max={110}
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder={copy.agePlaceholder}
                className={styles.input}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="reg-phone" className={styles.label}>
                {copy.phoneLabel}
              </label>
              <input
                id="reg-phone"
                type="tel"
                required
                inputMode="numeric"
                autoComplete="tel"
                maxLength={10}
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                placeholder={copy.phonePlaceholder}
                className={styles.input}
              />
            </div>
          </div>

          <div className={styles.optionalDivider}>{copy.optionalHeading}</div>

          <div className={styles.field}>
            <label htmlFor="reg-email" className={styles.label}>
              {copy.emailLabel}
            </label>
            <input
              id="reg-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={copy.emailPlaceholder}
              className={styles.input}
            />
          </div>

          <div className={styles.formRowTwo}>
            <div className={styles.field}>
              <label htmlFor="reg-occupation" className={styles.label}>
                {copy.occupationLabel}
              </label>
              <input
                id="reg-occupation"
                type="text"
                value={occupation}
                onChange={(e) => setOccupation(e.target.value)}
                placeholder={copy.occupationPlaceholder}
                className={styles.input}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="reg-location" className={styles.label}>
                {copy.locationLabel}
              </label>
              <input
                id="reg-location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder={copy.locationPlaceholder}
                className={styles.input}
              />
            </div>
          </div>

          <p className={styles.consentText}>
            {copy.whatsappConsentBefore}
            <Link href="/privacy-policy" className={styles.consentLink} target="_blank">
              {copy.privacyLinkText}
            </Link>
            {copy.whatsappConsentAfter}
          </p>

          {error ? (
            <div className={styles.formError} role="alert">
              {error}
            </div>
          ) : null}

          <button type="submit" disabled={submitting} className={styles.submitBtn}>
            {submitting ? copy.submittingButton : copy.submitButton}
          </button>
        </form>
      </div>
    </div>
  );
}
