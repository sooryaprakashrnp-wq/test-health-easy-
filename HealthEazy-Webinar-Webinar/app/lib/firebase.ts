import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app";
import { getAnalytics, isSupported, Analytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY || "AIzaSyASIV-RO7IML5BAaZEuxvm4UCYXSE-naW8",
  authDomain: process.env.FIREBASE_AUTH_DOMAIN || "xpear-solutions.firebaseapp.com",
  projectId: process.env.FIREBASE_PROJECT_ID || "xpear-solutions",
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET || "xpear-solutions.firebasestorage.app",
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || "729263841412",
  appId: process.env.FIREBASE_APP_ID || "1:729263841412:web:5ef63cd5fa4c3c309de2d1",
  measurementId: process.env.FIREBASE_MEASUREMENT_ID || "G-3N177N7Z47"
};

let app: FirebaseApp | null = null;
let analyticsPromise: Promise<Analytics | null> | null = null;

export function getFirebaseApp(): FirebaseApp {
  if (!app) {
    app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  }
  return app;
}

export function getFirebaseAnalytics(): Promise<Analytics | null> {
  if (typeof window === "undefined") {
    return Promise.resolve(null);
  }
  if (!analyticsPromise) {
    analyticsPromise = new Promise<Analytics | null>((resolve) => {
      let isInitialized = false;

      const init = () => {
        if (isInitialized) return;
        isInitialized = true;

        isSupported()
          .then((supported) => {
            if (supported) {
              const firebaseApp = getFirebaseApp();
              resolve(getAnalytics(firebaseApp));
            } else {
              resolve(null);
            }
          })
          .catch((err) => {
            console.warn("[Firebase] Analytics isSupported error:", err);
            resolve(null);
          });
      };

      // Defer to idle callback so gtag.js doesn't compete with initial hydration & LCP
      let idleId: number | undefined;
      let timerId: ReturnType<typeof setTimeout> | undefined;

      if ("requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(init, { timeout: 2000 });
      } else {
        timerId = setTimeout(init, 1000);
      }

      // If user interacts before idle callback, initialize immediately
      const earlyInteractionHandler = () => {
        if (idleId && "cancelIdleCallback" in window) {
          window.cancelIdleCallback(idleId);
        }
        if (timerId) {
          clearTimeout(timerId);
        }
        window.removeEventListener("pointerdown", earlyInteractionHandler);
        window.removeEventListener("keydown", earlyInteractionHandler);
        init();
      };

      window.addEventListener("pointerdown", earlyInteractionHandler, { once: true, passive: true });
      window.addEventListener("keydown", earlyInteractionHandler, { once: true, passive: true });
    });
  }
  return analyticsPromise;
}
