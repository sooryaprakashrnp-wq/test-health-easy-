import type { Metadata } from "next";
import Home from "../page";

export const metadata: Metadata = {
  title: "Book Expert Consultation — ₹99",
  description:
    "Book your 1-on-1 Diabetes Remission Expert Consultation for ₹99 with India's leading multi-specialist doctor-led team at HealthEazy.",
};

export default function ConsultationPage() {
  return <Home />;
}
