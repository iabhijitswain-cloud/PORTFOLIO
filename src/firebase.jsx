import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const apiKey = import.meta.env.VITE_FIREBASE_API_KEY;

let db = null;

if (apiKey) {
  const firebaseConfig = {
    apiKey,
    authDomain: "dipram---portfolio-website.firebaseapp.com",
    projectId: "dipram---portfolio-website",
    storageBucket: "dipram---portfolio-website.firebasestorage.app",
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
    measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
  };

  try {
    const app = initializeApp(firebaseConfig);
    db = getFirestore(app);
  } catch (err) {
    console.warn("Firebase initialization failed — using local fallback.", err);
    db = null;
  }
}

export { db };