import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, Auth } from "firebase/auth";
import { getFirestore, Firestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

// Configuration with your real keys
const firebaseConfig = {
  apiKey: "AIzaSyCdtau56PQ2V5uPKQGBPKV6-2TpOBa4cQ0",
  authDomain: "ustem-mentor-hub.firebaseapp.com",
  projectId: "ustem-mentor-hub",
  storageBucket: "ustem-mentor-hub.firebasestorage.app",
  messagingSenderId: "693572045563",
  appId: "1:693572045563:web:cc6e5985e2188fed9ebe5e",
  measurementId: "G-87MN9JC4ZH"
};

let auth: Auth;
let googleProvider: GoogleAuthProvider;
let db: Firestore;
let isFirebaseInitialized = false;

// Initialize Firebase safely
if (firebaseConfig.apiKey) {
  try {
    const app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    googleProvider = new GoogleAuthProvider();
    db = getFirestore(app);
    
    // Initialize Analytics if needed (optional)
    if (typeof window !== 'undefined') {
      getAnalytics(app);
    }

    isFirebaseInitialized = true;
  } catch (error) {
    console.error("Firebase initialization failed:", error);
  }
} else {
  console.warn("Firebase configuration missing. App running in Demo Mode.");
}

export { auth, googleProvider, db, isFirebaseInitialized };