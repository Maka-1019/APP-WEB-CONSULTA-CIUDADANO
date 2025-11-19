import { db } from "./firebase";

function agregarFuncionario() {
  const nombre = document.getElementById("nombre").value;
  const rango = document.getElementById("rango").value;

  consultafire.collection("funcionarios").add({
    nombre, rango,
    createdAt: new Date()
  }).then(() => {
    cargarFuncionarios();
    alert("Funcionario agregado");
  });
}

function cargarFuncionarios() {
  const cont = document.getElementById("lista");
  cont.innerHTML = "";

  db.collection("funcionarios").orderBy("createdAt", "desc").get()
    .then(snapshot => {
      snapshot.forEach(doc => {
        const f = doc.data();
        cont.innerHTML += `
          <div class="card">
            <b>${f.nombre}</b> — ${f.rango}
          </div>`;
      });
    });
}
