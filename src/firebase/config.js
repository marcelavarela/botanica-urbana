import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCfhHz1_Q0eWEMc4599235-E-6QifG_grE",
  authDomain: "botanica-urbana.firebaseapp.com",
  projectId: "botanica-urbana",
  storageBucket: "botanica-urbana.firebasestorage.app",
  messagingSenderId: "307613424403",
  appId: "1:307613424403:web:f0729cffbae97c21fa58e6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
