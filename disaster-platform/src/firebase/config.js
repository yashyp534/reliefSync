import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBcJvqvzsm0nzkmsra63dwaC7MDIr-A0vs",
  authDomain: "reliefsync-72615.firebaseapp.com",
  projectId: "reliefsync-72615",
  storageBucket: "reliefsync-72615.firebasestorage.app",
  messagingSenderId: "1006068278315",
  appId: "1:1006068278315:web:0b6ff466eed90c196db66e",
  measurementId: "G-2GT06R0FTD"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
