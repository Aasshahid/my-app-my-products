// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAz_5rosCc4rpM3HQMbvwDw0pygjShZDQk",
  authDomain: "products-efa20.firebaseapp.com",
  databaseURL: "https://products-efa20-default-rtdb.firebaseio.com",
  projectId: "products-efa20",
  storageBucket: "products-efa20.firebasestorage.app",
  messagingSenderId: "537444569364",
  appId: "1:537444569364:web:7df7893180532820eaf201",
  measurementId: "G-G3EDM7XXZC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export { db };
