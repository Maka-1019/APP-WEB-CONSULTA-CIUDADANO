import { auth, db } from "./firebase.js";
import {
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

import {
    collection,
    getDocs,
    query,
    where
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// ======================
// 🔒 Verificar sesión
// ======================
onAuthStateChanged(auth, (user) => {
    if (!user) {
        window.location.href = "index.html";
    }
});

// ======================
// 🔐 Cerrar sesión
// ======================
document.getElementById("logoutBtn").addEventListener("click", () => {
    signOut(auth).then(() => {
        window.location.href = "index.html";
    });
});

// ======================
// 👥 Cargar Ciudadanos
// ======================
const tablaCiudadanos = document.querySelector("#tablaCiudadanos tbody");

async function cargarCiudadanos(filtro = "") {
    tablaCiudadanos.innerHTML = "";

    let ref = collection(consultafire, "ciudadanos");

    const q = filtro
        ? query(ref, where("apellido", "==", filtro))
        : ref;

    const snap = await getDocs(q);

    snap.forEach(doc => {
        let c = doc.data();

        tablaCiudadanos.innerHTML += `
            <tr>
                <td>${c.nombres}</td>
                <td>${c.apellidos}</td>
                <td>${c.documento}</td>
                <td>${c.requerido}</td>
            </tr>
        `;
    });
}

document.getElementById("btnBuscar").addEventListener("click", () => {
    const filtro = document.getElementById("filterInput").value.trim();
    cargarCiudadanos(filtro);
});

// ======================
// 🛡️ Cargar Funcionarios
// ======================
const tablaFuncionarios = document.querySelector("#tablaFuncionarios tbody");

document.getElementById("btnCargarFuncionarios").addEventListener("click", async () => {
    tablaFuncionarios.innerHTML = "";

    const snap = await getDocs(collection(db, "funcionarios"));

    snap.forEach(doc => {
        const f = doc.data();
        tablaFuncionarios.innerHTML += `
            <tr>
                <td>${f.nombre}</td>
                <td>${f.rango}</td>
                <td>${f.identificacion}</td>
            </tr>
        `;
    });
});

// ======================
// 📄 Generar PDF
// ======================
document.getElementById("btnPDF").addEventListener("click", async () => {
    const { jsPDF } = window.jspdf;

    const tabla = document.querySelector("#tablaCiudadanos");

    const canvas = await html2canvas(tabla);
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    pdf.addImage(imgData, "PNG", 10, 10, 190, 0);
    pdf.save("ciudadanos_filtrados.pdf");
});

// Cargar ciudadanos al inicio
cargarCiudadanos();
