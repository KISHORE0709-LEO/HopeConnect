import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAoOM_jYmM7TE0QBx5-XJCgJik8KFTojCI",
  authDomain: "hopeconnect-d92ae.firebaseapp.com",
  projectId: "hopeconnect-d92ae",
  storageBucket: "hopeconnect-d92ae.firebasestorage.app",
  messagingSenderId: "897502333697",
  appId: "1:897502333697:web:0474924689d2c16bbc6900",
  measurementId: "G-VV97F900GP",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
