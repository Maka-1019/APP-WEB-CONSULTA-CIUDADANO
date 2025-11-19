import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyAQ3HHqpXcv9J0hXGm2fkG8yiDrCiVvhhE",
    authDomain: "proy-ingsoftware.firebaseapp.com",
    projectId: "proy-ingsoftware",
    storageBucket: "proy-ingsoftware.firebasestorage.app",
    messagingSenderId: "817861180741",
    appId: "1:817861180741:web:0e61b8a5b8dbc1162ed22c",
    measurementId: "G-4Y3BBT8YZS"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
