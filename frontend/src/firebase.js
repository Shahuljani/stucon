import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCLXwkNkz-yyyqGFYnGa94JRN7ykElUyFY",
  authDomain: "stucon2026.firebaseapp.com",
  projectId: "stucon2026",
  storageBucket: "stucon2026.firebasestorage.app",
  messagingSenderId: "909852562718",
  appId: "1:909852562718:web:8d50975c8963339ccae50f"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
