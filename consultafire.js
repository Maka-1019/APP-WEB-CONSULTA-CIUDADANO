import { auth, consultafire, consultafire } from "./firebase.js";
import { 
    signOut 
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import { 
    collection, getDocs, query, where 
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// LOGOUT
document.getElementById("btnLogout").addEventListener("click", async () => {
    await signOut(auth);
    window.location.href = "index.html";
});

// CARGAR CIUDADANOS
async function cargarCiudadanos() {
    const ref = collection(consultafire, "ciudadanos");
    const snap = await getDocs(ref);

    const lista = document.getElementById("listaCiudadanos");
    lista.innerHTML = "";

    snap.forEach(doc => {
        const data = doc.data();
        lista.innerHTML += `<li>${data.nombres} - ${data.documento}</li>`;
    });
}

cargarCiudadanos();

// FILTRAR CIUDADANOS
document.getElementById("filtro").addEventListener("input", async (e) => {
    const valor = e.target.value;
    const lista = document.getElementById("listaCiudadanos");
    lista.innerHTML = "";

    const ref = collection(consultafire, "ciudadanos");
    const q = query(ref, where("nombre", ">=", valor), where("nombre", "<=", valor + '\uf8ff'));
    const snap = await getDocs(q);

    snap.forEach(doc => {
        const data = doc.data();
        lista.innerHTML += `<li>${data.nombres} - ${data.documento}</li>`;
    });
});

// CARGAR FUNCIONARIOS
async function cargarFuncionarios() {
    const ref = collection(consultafire, "funcionarios");
    const snap = await getDocs(ref);

    const lista = document.getElementById("listaFuncionarios");
    lista.innerHTML = "";

    snap.forEach(doc => {
        const data = doc.data();
        lista.innerHTML += `<li>${data.nombres} - ${data.rango}</li>`;
    });
}

cargarFuncionarios();

document.getElementById("btnPdf").addEventListener("click", async () => {
    const area = document.getElementById("area-pdf");

    try {
        const canvas = await html2canvas(area);
        const imgData = canvas.toDataURL("image/png");

        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF("p", "mm", "a4");

        const pdfWidth = pdf.internal.pageSize.getWidth();
        const imgProps = pdf.getImageProperties(imgData);
        const imgHeight = (imgProps.height * pdfWidth) / imgProps.width;

        pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, imgHeight);
        pdf.save("ciudadanos_filtrados.pdf");

    } catch (error) {
        console.error("Error generando PDF:", error);
        alert("No se pudo generar el PDF");
    }
});
