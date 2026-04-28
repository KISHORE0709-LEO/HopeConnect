import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID,
  measurementId: process.env.VITE_FIREBASE_MEASUREMENT_ID,
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function seed() {
  const reportsRef = collection(db, "reports");
  
  await addDoc(reportsRef, {
    title: "Large Pothole on Main St",
    category: "Infrastructure",
    location: "MG Road, Zone 3",
    urgency: "high",
    status: "pending",
    description: "A massive pothole causing traffic buildup and minor accidents since morning. Emergency repairs required.",
    lat: 12.9716,
    lng: 77.5946,
    createdAt: new Date()
  });

  await addDoc(reportsRef, {
    title: "Broken Streetlight",
    category: "Safety",
    location: "Lake View Rd",
    urgency: "medium",
    status: "pending",
    description: "Streetlight 45 is flickering and completely off sometimes, making the road unsafe at night.",
    lat: 12.9730,
    lng: 77.5960,
    createdAt: new Date()
  });

  await addDoc(reportsRef, {
    title: "Garbage Dump Overflow",
    category: "Sanitation",
    location: "Park Avenue",
    urgency: "low",
    status: "pending",
    description: "Garbage bins are overflowing near the community park, causing terrible smell.",
    lat: 12.9720,
    lng: 77.5950,
    createdAt: new Date()
  });

  console.log("Seeded 3 mock reports successfully!");
  process.exit(0);
}

seed().catch(console.error);
