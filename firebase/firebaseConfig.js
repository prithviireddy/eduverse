// firebase/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// Firebase configuration for client-side use
const firebaseConfig = {
  apiKey: "AIzaSyCDzANz-JlXkK5RyQ9ZOxvoA7PnWHvcE0k",
  authDomain: "sipproject-bf7a5.firebaseapp.com",
  projectId: "sipproject-bf7a5",
  storageBucket: "sipproject-bf7a5.appspot.com",
  messagingSenderId: "308294546161",
  appId: "1:308294546161:web:da997fb5c6626b6cf9af50",
  measurementId: "G-6LJ6XCBJT0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default app;
