const API_URL = "http://localhost:3000/api/alumnos";

const formAgregar = document.getElementById("formAgregar");
const formActualizar = document.getElementById("formActualizar");

const tabla = document.querySelector("#tablaAlumnos tbody");

let alumnos = [];
let indiceActual = 0;

//Botones
const btnAnterior = document.getElementById("btnAnterior");
const btnSiguiente = document.getElementById("btnSiguiente");
const btnEliminar = document.getElementById("btnEliminar");

// Cargar alumnos al iniciar
document.addEventListener("DOMContentLoaded", obtenerAlumnos);

//Navegación
btnAnterior.addEventListener("click", () => {
  if (alumnos.length === 0) return;
  indiceActual = (indiceActual - 1 + alumnos.length) % alumnos.length;
  mostrarAlumno(indiceActual);
});

btnSiguiente.addEventListener("click", () => {
  if (alumnos.length === 0) return;
  indiceActual = (indiceActual + 1) % alumnos.length;
  mostrarAlumno(indiceActual);
});

//Agregar (POST)
formAgregar.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nombre = document.getElementById("Nombre").value.trim();
  const edad = document.getElementById("Edad").value.trim();
  const curso = document.getElementById("Curso").value.trim();

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre, edad, curso })
    });

    const data = await res.json();

    if (res.ok) {
      alert("Alumno agregado correctamente");
      formAgregar.reset();
      await obtenerAlumnos();
    } else {
      alert("Error: " + data.error);
    }
  } catch (err) {
    console.error(err);
    alert("Error de conexión con el servidor");
  }
});

//Mostrar alumno en actualizar
function mostrarAlumno(index) {
  const a = alumnos[index];
  document.getElementById("id").value = a.id;
  document.getElementById("nombre").value = a.nombre;
  document.getElementById("edad").value = a.edad;
  document.getElementById("curso").value = a.curso ?? "";
}

//Actutlizar (PUT)
formActualizar.addEventListener("submit", async (e) => {
  e.preventDefault();

  const id = document.getElementById("id").value;
  const nombre = document.getElementById("nombre").value.trim();
  const edad = document.getElementById("edad").value.trim();
  const curso = document.getElementById("curso").value.trim();

  if (!id) {
    alert("No hay alumno seleccionado.");
    return;
  }

  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre, edad, curso })
    });

    const data = await res.json();

    if (res.ok) {
      alert(data.mensaje);
      await obtenerAlumnos();
    } else {
      alert("Error: " + data.error);
    }
  } catch (err) {
    console.error(err);
    alert("Error de conexión con el servidor");
  }
});

//Eliminar (DELETE)
btnEliminar.addEventListener("click", async () => {
  const id = document.getElementById("id").value;

  if (!id) {
    alert("No hay alumno seleccionado.");
    return;
  }

  if (!confirm("¿Seguro que deseas eliminar este alumno?")) return;

  try {
    const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    const data = await res.json();

    if (res.ok) {
      alert(data.mensaje);
      formActualizar.reset();
      document.getElementById("id").value = "";
      await obtenerAlumnos();
    } else {
      alert("Error: " + data.error);
    }
  } catch (err) {
    console.error(err);
    alert("Error de conexión con el servidor");
  }
});

//Obtener alumnos y mostrar tabla
async function obtenerAlumnos() {
  try {
    const res = await fetch(API_URL);
    alumnos = await res.json();

    tabla.innerHTML = "";

    alumnos.forEach(a => {
      tabla.insertAdjacentHTML("beforeend", `
        <tr>
          <td>${a.id}</td>
          <td>${a.nombre}</td>
          <td>${a.edad}</td>
          <td>${a.curso ?? ""}</td>
        </tr>
      `);
    });

    if (alumnos.length > 0) {
      indiceActual = 0;
      mostrarAlumno(indiceActual);
    } else {
      formActualizar.reset();
      document.getElementById("id").value = "";
    }

  } catch (err) {
    console.error(err);
    tabla.innerHTML = "<tr><td colspan='4'>Error al cargar los alumnos.</td></tr>";
  }
}
