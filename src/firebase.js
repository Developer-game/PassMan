import { initializeApp ,getApps, getApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyCiBO4fiPeQM4fLoqd1vjx1T9woCbPcd-c",
  authDomain: "passman-d485d.firebaseapp.com",
  projectId: "passman-d485d",
  storageBucket: "passman-d485d.firebasestorage.app",
  messagingSenderId: "922965353940",
  appId: "1:922965353940:web:7b4bbbe892b65913992241",
  measurementId: "G-KZCYVBSL29"
};
// Initialize Firebase
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);
