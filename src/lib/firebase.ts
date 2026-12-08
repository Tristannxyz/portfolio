import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey:
    import.meta.env.VITE_FIREBASE_API_KEY ||
    "AIzaSyAbjxeMhs43VmUU13-QYYqAYzTEiyEIZQI",
  authDomain:
    import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ||
    "tristan-portfolio-2eb7f.firebaseapp.com",
  projectId:
    import.meta.env.VITE_FIREBASE_PROJECT_ID || "tristan-portfolio-2eb7f",
  storageBucket:
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ||
    "tristan-portfolio-2eb7f.firebasestorage.app",
  messagingSenderId:
    import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "888875481091",
  appId:
    import.meta.env.VITE_FIREBASE_APP_ID ||
    "1:888875481091:web:89d9f2f4073c6985e6f636",
  measurementId:
    import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-3CYC3WMW9G",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
