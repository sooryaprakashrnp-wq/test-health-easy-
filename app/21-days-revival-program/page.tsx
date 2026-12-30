import React, { Suspense } from "react";
import type { Metadata } from "next";
import L1CheckoutClient from "../l1/L1CheckoutClient";

export const metadata: Metadata = {
  title: "21-Days Revival Program | HealthEazy",
  description:
    "Enroll in the 21-Days Diabetes Revival Program with Diabetologists & Health Experts. Secure Razorpay payment gateway.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function TwentyOneDaysRevivalProgramPage() {
  return (
    <Suspense
      fallback={
        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#F8FAFC",
            color: "#0F172A",
            fontFamily: "var(--font-sans, -apple-system, BlinkMacSystemFont, sans-serif)",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                width: "36px",
                height: "36px",
                border: "3px solid #E2E8F0",
                borderTopColor: "#059669",
                borderRadius: "50%",
                animation: "spin 0.8s linear infinite",
                margin: "0 auto 0.75rem",
              }}
            />
            <p style={{ fontWeight: 600, fontSize: "0.9rem", color: "#64748B" }}>Loading...</p>
          </div>
        </div>
      }
    >
      <L1CheckoutClient />
    </Suspense>
  );
}
