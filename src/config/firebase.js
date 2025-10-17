// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAAgbSf_ee_2n9O8sqY9WMEhkPukx_8laQ",
  authDomain: "vite-contact-506da.firebaseapp.com",
  projectId: "vite-contact-506da",
  storageBucket: "vite-contact-506da.firebasestorage.app",
  messagingSenderId: "754710136604",
  appId: "1:754710136604:web:ff07a91f48338e36c99cd9"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);