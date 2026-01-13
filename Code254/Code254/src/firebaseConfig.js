// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBidraJRMjBPf_n68l9wi5qolm7CsiATO4",
  authDomain: "code254-bcf97.firebaseapp.com",
  projectId: "code254-bcf97",
  storageBucket: "code254-bcf97.firebasestorage.app",
  messagingSenderId: "284421476322",
  appId: "1:284421476322:web:b38e7eafa17af1632d33bb",
  measurementId: "G-77VWS4STNX"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app); // <-- add this line


