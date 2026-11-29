import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "automate-ai-69912.firebaseapp.com",
  projectId: "automate-ai-69912",
  storageBucket: "automate-ai-69912.firebasestorage.app",
  messagingSenderId: "128897769070",
  appId: "1:128897769070:web:8f9510329ebd133d39907f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const googleProvider = new GoogleAuthProvider();
