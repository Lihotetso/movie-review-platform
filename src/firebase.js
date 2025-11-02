// Import Firebase
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Firebase configuration using environment variables
const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_APIKEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTHDOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECTID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGEBUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGINGSENDERID,
  appId: process.env.REACT_APP_FIREBASE_APPID,
};

// Initialize Firebase (prevents duplicate app error)
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Export auth and firestore
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;

// Test to confirm env variables are loaded
console.log("Firebase API Key:", process.env.REACT_APP_FIREBASE_APIKEY);
