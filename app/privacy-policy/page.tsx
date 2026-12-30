import Link from "next/link";
import styles from "../../frontend/src/ui/styles/Masterclass.module.css";

export const metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPolicyPage() {
  return (
    <div className={styles.subpageWrap}>
      <div className={styles.container}>
        <article className={styles.legalCard}>
          <h1>Privacy Policy</h1>
          <p>Effective date: December 2026</p>

          <h2>1. Information We Collect</h2>
          <p>
            When you register for the HealthEazy Diabetes Masterclass, we collect
            your required details (name, age, and WhatsApp number) and any optional
            details you choose to share (email address, occupation, and city).
          </p>

          <h2>2. How We Use Your Information</h2>
          <p>
            We use your information to confirm your registration, send webinar
            reminders and Zoom joining links on WhatsApp, share educational
            reference guides, and improve future sessions.
          </p>

          <h2>3. WhatsApp Updates</h2>
          <p>
            By submitting the registration form, you consent to receiving
            webinar-related updates on WhatsApp. You may opt out at any time by
            replying STOP or contacting our support team.
          </p>

          <h2>4. Data Protection</h2>
          <p>
            We do not sell your personal information to third parties. Access is
            restricted to authorized HealthEazy team members and service providers
            required to deliver the webinar.
          </p>

          <h2>5. Contact</h2>
          <p>
            For privacy questions or data removal requests, message us on WhatsApp
            at +91 90437 76890.
          </p>

          <p style={{ marginTop: "1.5rem" }}>
            <Link href="/" className={styles.consentLink}>
              ← Back to Masterclass Page
            </Link>
          </p>
        </article>
      </div>
    </div>
  );
}
