// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth"; // ✅ এই লাইনটা ছিল না

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD3OPEogxZuNwqidVWIPoN_EtAITR1Az3Q",
  authDomain: "project-a-10-dcd1e.firebaseapp.com",
  projectId: "project-a-10-dcd1e",
  storageBucket: "project-a-10-dcd1e.firebasestorage.app",
  messagingSenderId: "641724488723",
  appId: "1:641724488723:web:905315c447afbef04e33e6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and Provider
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider(); // ✅ এখানে declare করা হয়েছে

export default app;

