import Link from "next/link";
import styles from "../../frontend/src/ui/styles/Masterclass.module.css";

export const metadata = {
  title: "Terms & Conditions",
};

export default function TermsPage() {
  return (
    <div className={styles.subpageWrap}>
      <div className={styles.container}>
        <article className={styles.legalCard}>
          <h1>Terms &amp; Conditions</h1>
          <p>Effective date: December 2026</p>

          <h2>1. Educational Purpose Only</h2>
          <p>
            The HealthEazy Diabetes Masterclass provides general health education
            regarding nutrition, daily habits, and blood sugar awareness. It does
            not constitute a medical diagnosis, prescription, or promise of cure.
          </p>

          <h2>2. Medication Safety</h2>
          <p>
            Participants must not stop, reduce, or change any prescribed medication
            without consulting their treating physician.
          </p>

          <h2>3. Individual Results</h2>
          <p>
            Testimonials and participant stories represent individual experiences.
            Outcomes vary based on personal health status, medical history, and
            consistency.
          </p>

          <h2>4. Live Session Conduct</h2>
          <p>
            Registration grants personal access to the scheduled Zoom session.
            Recording availability is not guaranteed. Please avoid sharing
            sensitive personal medical reports in public chat rooms.
          </p>

          <h2>5. Contact</h2>
          <p>
            For support regarding registration or event timing, reach out on
            WhatsApp at +91 90437 76890.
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
