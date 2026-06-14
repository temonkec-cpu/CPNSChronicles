import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDB5WshYpAwq1nSAgUcZ9xJF_rABXJbG6c",
  authDomain: "cpns-chronicles.firebaseapp.com",
  projectId: "cpns-chronicles",
  storageBucket: "cpns-chronicles.firebasestorage.app",
  messagingSenderId: "784502625573",
  appId: "1:784502625573:web:b2b715734f7292fcbcb6cc",
  measurementId: "G-2NLH1Q8LEG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const database = getDatabase(app);

export default app;