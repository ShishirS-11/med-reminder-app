// src/firebase.js
// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage"; // 👈 add this
const firebaseConfig = {
  apiKey: "AIzaSyCL0LTcQJx6cZUxKnciKUkiPjtfkXlcoNk",
  authDomain: "med-reminder-6bc67.firebaseapp.com",
  projectId: "med-reminder-6bc67",
  storageBucket: "med-reminder-6bc67.firebasestorage.app",
  messagingSenderId: "829931584498",
  appId: "1:829931584498:web:4ee2c0088dfaedeb72c96b",
  measurementId: "G-1L5WJRVPLV"
};
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app); // 👈 add this
export const provider = new GoogleAuthProvider();