
// DATOS

const usuarios = [
  { id: 1, nombre: "francisco", apellidos: "baez", email: "sdsd@hotmail.com", sexo: "H", telefono: "123" },
  { id: 2, nombre: "Juan", apellidos: "Sanchez", email: "sdsd@hotmail.com", sexo: "H", telefono: "123" },
  { id: 3, nombre: "Luis", apellidos: "Perez", email: "dfdf@hotmail.com", sexo: "H", telefono: "12332" },
  { id: 4, nombre: "Pepito", apellidos: "Julanito", email: "222@gmail.com", sexo: "H", telefono: "12323" }
];


// INICIALIZADOR (LLAMADO DESDE nav.js)

function iniciarTabla() {
  const tabla = document.getElementById("tablaUsuarios");
  if (!tabla) {
    console.warn("tablaUsuarios NO existe en esta página");
    return;
  }

  pintarTabla(usuarios);

  const buscador = document.getElementById("buscador");
  if (buscador) {
    buscador.addEventListener("keyup", filtrar);
  }
}


// PINTAR TABLA (BLINDADO)

function pintarTabla(lista) {
  const tabla = document.getElementById("tablaUsuarios");
  if (!tabla) return;

  const tbody = tabla.querySelector("tbody");
  if (!tbody) return;

  tbody.innerHTML = "";

  lista.forEach(usuario => {
    const fila = document.createElement("tr");

    fila.innerHTML = `
      <td>${usuario.nombre}</td>
      <td>${usuario.apellidos}</td>
      <td>${usuario.email}</td>
      <td>${usuario.sexo}</td>
      <td>${usuario.telefono}</td>
      <td>
        <button class="borrar" onclick="borrarFila(this)">Borrar</button>
        <button class="modificar" onclick="editarUsuario(${usuario.id})">
          Modificar
        </button>
      </td>
    `;

    tbody.appendChild(fila);
  });
}


// BORRAR FILA (SOLO DOM)

function borrarFila(btn) {
  const fila = btn.closest("tr");
  if (fila) fila.remove();
}


// FILTRAR

function filtrar(e) {
  const texto = e.target.value.toLowerCase();

  if (texto.length < 3) {
    pintarTabla(usuarios);
    return;
  }

  const resultado = usuarios.filter(u =>
    u.nombre.toLowerCase().includes(texto) ||
    u.apellidos.toLowerCase().includes(texto)
  );

  pintarTabla(resultado);
}


// EDITAR

function editarUsuario(id) {
  const usuario = usuarios.find(u => u.id === id);
  if (!usuario) return;

  document.getElementById("editId").value = usuario.id;
  document.getElementById("editNombre").value = usuario.nombre;
  document.getElementById("editApellidos").value = usuario.apellidos;
  document.getElementById("editEmail").value = usuario.email;
  document.getElementById("editTelefono").value = usuario.telefono;
  document.getElementById("editSexo").value = usuario.sexo;

  document.getElementById("zonaEditar").style.display = "block";
}


// GUARDAR CAMBIOS

function guardarCambios() {
  const id = parseInt(document.getElementById("editId").value);
  const usuario = usuarios.find(u => u.id === id);
  if (!usuario) return;

  usuario.nombre = document.getElementById("editNombre").value;
  usuario.apellidos = document.getElementById("editApellidos").value;
  usuario.email = document.getElementById("editEmail").value;
  usuario.telefono = document.getElementById("editTelefono").value;
  usuario.sexo = document.getElementById("editSexo").value;

  pintarTabla(usuarios);
  document.getElementById("zonaEditar").style.display = "none";
}
