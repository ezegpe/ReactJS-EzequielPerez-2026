import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBdPYHGC1fohLdSeFkl3NEGg0JDcBTus4o",
  authDomain: "curso-react-2026-ezegpe.firebaseapp.com",
  projectId: "curso-react-2026-ezegpe",
  storageBucket: "curso-react-2026-ezegpe.firebasestorage.app",
  messagingSenderId: "876128788839",
  appId: "1:876128788839:web:6e8989600bf5a42383cfc2",
};
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
