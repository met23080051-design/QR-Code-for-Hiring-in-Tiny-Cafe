/**
 * Optional Firebase analytics: records which content types are generated.
 * All VITE_FIREBASE_* vars are optional — when unset, tracking is a silent
 * no-op so the app fully works without any backend configured.
 *
 * To enable: `npm install firebase`, fill in `.env` from `.env.example`.
 */
import type { ContentType } from "../types";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

const isFirebaseConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

/**
 * Logs a QR-code generation event. Implemented as a stub: wire this up to
 * `firebase/firestore` (e.g. addDoc(collection(db, "qr_generations"), ...))
 * once the `firebase` package is installed and the env vars above are set.
 */
export async function trackQrGeneration(type: ContentType): Promise<void> {
  if (!isFirebaseConfigured) return;

  try {
    // Example wiring once `firebase` is installed:
    //
    // import { initializeApp } from "firebase/app";
    // import { getFirestore, collection, addDoc, serverTimestamp } from "firebase/firestore";
    //
    // const app = initializeApp(firebaseConfig);
    // const db = getFirestore(app);
    // await addDoc(collection(db, "qr_generations"), {
    //   type,
    //   createdAt: serverTimestamp(),
    // });
    console.info(`[firebase stub] would track QR generation: ${type}`);
  } catch (err) {
    console.warn("Firebase tracking failed (non-fatal):", err);
  }
}
