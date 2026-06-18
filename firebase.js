import { initializeApp } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAovZxaRXC-fajTOw420h3Y7B2CKE75pgI",
  authDomain: "conecta-93ba0.firebaseapp.com",
  projectId: "conecta-93ba0",
  storageBucket: "conecta-93ba0.firebasestorage.app",
  messagingSenderId: "220961298450",
  appId: "1:220961298450:web:3e530ad4ded23c30b0e0cb"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);