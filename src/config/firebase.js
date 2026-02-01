// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "ecommerce-fd3ec.firebaseapp.com",
  projectId: "ecommerce-fd3ec",
  storageBucket: "ecommerce-fd3ec.firebasestorage.app",
  messagingSenderId: "352797718301",
  appId: "1:352797718301:web:9cfd380eb8602a0e9853f4",
  measurementId: "G-3X6WPF3E0X"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
