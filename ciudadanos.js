import { consultafire } from "./firebase";

function cargarCiudadanos() {
  const filtro = document.getElementById("departamento").value;
  let ref = consultafire.collection("ciudadanos");

  if (filtro !== "") ref = ref.where("departamento", "==", filtro);

  ref.get().then(snapshot => {
    const tbody = document.getElementById("tabla");
    tbody.innerHTML = "";

    snapshot.forEach(doc => {
      const c = doc.data();
      tbody.innerHTML += `
        <tr>
          <td>${c.nombres}</td>
          <td>${c.documento}</td>
          <td>${c.departamento}</td>
        </tr>`;
    });
  });
}

async function exportarPDF() {
  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF();

  pdf.text("Listado de Ciudadanos Filtrado", 10, 10);

  let y = 30;
  const rows = document.querySelectorAll("#tabla tr");

  rows.forEach(row => {
    const data = [...row.cells].map(c => c.innerText).join(" | ");
    pdf.text(data, 10, y);
    y += 10;
  });

  pdf.save("ciudadanos.pdf");
}
