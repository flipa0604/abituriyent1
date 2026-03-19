import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCHbyJA-O4HE5tC6aUHJ3qGM2v0cuf3itA",
  authDomain: "abituriyent-63ad6.firebaseapp.com",
  projectId: "abituriyent-63ad6",
  storageBucket: "abituriyent-63ad6.firebasestorage.app",
  messagingSenderId: "158384393461",
  appId: "1:158384393461:web:0a0f53d096d909902a89bc",
  measurementId: "G-FK0SW1P5NQ"
};

// Firebaseni ishga tushirish
const app = initializeApp(firebaseConfig);

// Loyihamizning istalgan joyidan chaqirish uchun export qilamiz
export const db = getFirestore(app);
export const auth = getAuth(app);