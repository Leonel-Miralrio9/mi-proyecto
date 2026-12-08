// ==========================================
// APP.JS - JavaScript básico para Salvando Huellitas
// ==========================================

// Variable global donde guardamos todas las mascotas del JSON
let mascotas = [];

// ------------------------------------------
// FUNCIÓN 1: Cargar el JSON
// ------------------------------------------
// fetch() sirve para leer archivos o pedir datos a un servidor.
// Aquí lo usamos para leer "mascotas.json".
async function cargarMascotas() {
  try {
    const respuesta = await fetch("mascotas.json");
    mascotas = await respuesta.json();
    return mascotas;
  } catch (error) {
    console.error("Error al cargar mascotas.json:", error);
    return [];
  }
}

// ------------------------------------------
// FUNCIÓN 2: Crear una tarjeta HTML
// ------------------------------------------
// Recibe un objeto mascota y devuelve un string con el HTML de su tarjeta.
function crearTarjeta(mascota) {
  return `
    <div class="card">
      <img src="${mascota.imagen}" alt="${mascota.nombre}">
      <h3>${mascota.nombre}</h3>
      <p>${mascota.especie} · ${mascota.edadTexto}</p>
      <a href="detalle.html?id=${mascota.id}" class="btn-card">VER DETALLE</a>
    </div>
  `;
}

// ------------------------------------------
// FUNCIÓN 3: Mostrar mascotas en un contenedor
// ------------------------------------------
// Recibe un arreglo de mascotas y un selector CSS.
// Limpia el contenedor y agrega una tarjeta por cada mascota.
function mostrarMascotas(lista, selector) {
  const contenedor = document.querySelector(selector);
  if (!contenedor) return;

  contenedor.innerHTML = "";

  if (lista.length === 0) {
    contenedor.innerHTML = "<p>No se encontraron mascotas.</p>";
    return;
  }

  lista.forEach(function (mascota) {
    contenedor.innerHTML += crearTarjeta(mascota);
  });
}

// ------------------------------------------
// FUNCIÓN 4: Detectar en qué página estamos
// ------------------------------------------
// Si existe #lista-mascotas, estamos en inicio o adopciones.
// Si existe #detalle-mascota, estamos en detalle.html.
document.addEventListener("DOMContentLoaded", async function () {
  await cargarMascotas();

  // ---- PÁGINA DE INICIO ----
  const listaInicio = document.querySelector("#lista-mascotas");
  if (listaInicio) {
    // Mostramos solo las primeras 3 mascotas
    mostrarMascotas(mascotas.slice(0, 3), "#lista-mascotas");
  }

  // ---- PÁGINA DE ADOPCIONES ----
  const listaAdopciones = document.querySelector("#lista-adopciones");
  if (listaAdopciones) {
    mostrarMascotas(mascotas, "#lista-adopciones");
    configurarFiltros();
  }

  // ---- PÁGINA DE DETALLE ----
  const detalle = document.querySelector("#detalle-mascota");
  if (detalle) {
    mostrarDetalle();
  }
});

// ------------------------------------------
// FUNCIÓN 5: Configurar los filtros
// ------------------------------------------
function configurarFiltros() {
  const inputNombre = document.querySelector("#nombre");
  const selectEspecie = document.querySelector("#especie");
  const selectEdad = document.querySelector("#edad");

  // Cada vez que el usuario cambia algo, filtramos
  inputNombre.addEventListener("input", filtrar);
  selectEspecie.addEventListener("change", filtrar);
  selectEdad.addEventListener("change", filtrar);
}

// ------------------------------------------
// FUNCIÓN 6: Filtrar mascotas
// ------------------------------------------
function filtrar() {
  const textoNombre = document.querySelector("#nombre").value.toLowerCase();
  const especie = document.querySelector("#especie").value;
  const edad = document.querySelector("#edad").value;

  const resultado = mascotas.filter(function (m) {
    const coincideNombre = m.nombre.toLowerCase().includes(textoNombre);
    const coincideEspecie = especie === "Todos" || m.especie === especie;
    const coincideEdad = edad === "Todas" || m.edad === edad;

    return coincideNombre && coincideEspecie && coincideEdad;
  });

  mostrarMascotas(resultado, "#lista-adopciones");
}

// ------------------------------------------
// FUNCIÓN 7: Mostrar detalle de una mascota
// ------------------------------------------
function mostrarDetalle() {
  // Leemos el id de la URL: detalle.html?id=2
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id")) || 1;

  // Buscamos la mascota con ese id
  const mascota = mascotas.find(function (m) {
    return m.id === id;
  });

  const contenedor = document.querySelector("#detalle-mascota");

  if (!mascota) {
    contenedor.innerHTML = "<p>Mascota no encontrada.</p>";
    return;
  }

  // Construimos las miniaturas
  let miniaturasHTML = "";
  mascota.miniaturas.forEach(function (url) {
    miniaturasHTML += `<img src="${url}" alt="${mascota.nombre}">`;
  });

  contenedor.innerHTML = `
    <section class="galeria">
      <img class="foto-principal" src="${mascota.imagen}" alt="${mascota.nombre}">
      <div class="miniaturas">${miniaturasHTML}</div>
    </section>
    <section class="informacion">
      <span class="etiqueta">CONOCE A TU NUEVA COMPAÑERA</span>
      <h1>${mascota.nombre}</h1>
      <h3>${mascota.especie} · ${mascota.edadTexto}</h3>
      <p>${mascota.descripcion}</p>
      <div class="adopcion-box">
        <h2>¿Quieres darle un hogar?</h2>
        <p>Podrías ser parte de su nueva historia.</p>
        <a class="btn" href="https://mail.google.com/mail/?view=cm&fs=1&to=salvandohuellitas80@gmail.com&su=${encodeURIComponent('Solicitud de adopción de ' + mascota.nombre)}&body=${encodeURIComponent(
  'Hola, Salvando Huellitas:\n\n' +
  'Me interesa iniciar el proceso de adopción de ' + mascota.nombre + '.\n\n' +
  'Mis datos son:\n' +
  'Nombre completo: \n' +
  'Edad: \n' +
  'Teléfono: \n' +
  'Correo: \n' +
  'Dirección: \n' +
  '¿Tienes otras mascotas?: \n' +
  '¿Por qué quieres adoptar a ' + mascota.nombre + '?: \n\n' +
  'Quedo atento(a) a su respuesta.\n\n' +
  'Gracias.'
)}" target="_blank" rel="noopener">
  INICIAR PROCESO DE ADOPCIÓN
</a>
<br><br>
<a class="btn-donacion" href="https://mail.google.com/mail/?view=cm&fs=1&to=salvandohuellitas80@gmail.com&su=${encodeURIComponent('Donación para Salvando Huellitas')}&body=${encodeURIComponent(
  'Hola, Salvando Huellitas:\n\n' +
  'Me gustaría hacer una donación para apoyar su labor.\n\n' +
  'Mi nombre es: \n' +
  'Monto o tipo de apoyo: \n' +
  'Mensaje: \n\n' +
  'Gracias.'
)}" target="_blank" rel="noopener">
  Hacer una Donación
</a>
      </div>
    </section>
  `;
}