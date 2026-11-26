
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAII_gk3FkIhoq1iLsFlCN1mClWYg-dY8Q",
  authDomain: "agri-nanban-7bd01.firebaseapp.com",
  projectId: "agri-nanban-7bd01",
  storageBucket: "agri-nanban-7bd01.firebasestorage.app",
  messagingSenderId: "348923994472",
  appId: "1:348923994472:web:a4f2d770f63e1aa88e36dd",
  measurementId: "G-Z2L7WRSDJ4"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
