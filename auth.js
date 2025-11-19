// auth.js
import { auth } from "./firebase.js";
import { signInWithEmailAndPassword, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// LOGIN
document.getElementById("btnLogin").addEventListener("click", async () => {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        await signInWithEmailAndPassword(auth, email, password);
        window.location.href = "dashboard.html"; // Ir al dashboard
    } catch (error) {
        document.getElementById("msg").innerText = "Error: " + error.message;
    }
});

// PROTEGER RUTAS
onAuthStateChanged(auth, (user) => {
    if (location.pathname.includes("dashboard.html")) {
        if (!user) {
            window.location.href = "index.html";
        }
    }
});
