const inputSueno = document.getElementById("sueno");
const resultadoSueno = document.getElementById("minutosSueño");

const inputNombre = document.getElementById("nombreCompromiso");
const inputMinutos = document.getElementById("minutosCompromiso");
const botonAgregar = document.getElementById("agregar");
const lista = document.getElementById("listaCompromisos");
const totalCompromisosTexto = document.getElementById("minutosCompromisosTotal");

const disponiblesTexto = document.getElementById("disponibles");
const barraProgreso = document.getElementById("progreso");
const porcentajeTexto = document.getElementById("porcentaje");

let totalMinutosCompromisos = 0;
let compromisos = [];

function guardar() {
  localStorage.setItem(
    "presupuestoTiempo",
    JSON.stringify({ horasSueno: inputSueno.value, compromisos })
  );
}

function cargar() {
  const datos = JSON.parse(localStorage.getItem("presupuestoTiempo"));
  if (!datos) return;

  inputSueno.value = datos.horasSueno;

  datos.compromisos.forEach((c) => {
    pintarItem(c.nombre, c.minutos);
    compromisos.push(c);
    totalMinutosCompromisos += c.minutos;
  });

  totalCompromisosTexto.textContent = totalMinutosCompromisos;
}

function pintarItem(nombre, minutos) {
  const nuevoItem = document.createElement("li");
  nuevoItem.textContent = `${nombre} - ${minutos} min`;
  lista.appendChild(nuevoItem);
}

function actualizarPresupuesto() {
  const horasSueno = Number(inputSueno.value) || 0;
  const minutosSueno = horasSueno * 60;

  resultadoSueno.textContent = minutosSueno;

  const minutosOcupados = minutosSueno + totalMinutosCompromisos;
  const minutosDisponibles = Math.max(0, 1440 - minutosOcupados);
  const porcentajeOcupado = Math.min(100, Math.round((minutosOcupados / 1440) * 100));

  disponiblesTexto.textContent = minutosDisponibles;
  barraProgreso.value = porcentajeOcupado;
  porcentajeTexto.textContent = `${porcentajeOcupado}% del día comprometido`;
}

if (inputSueno) {
  inputSueno.addEventListener("input", () => {
    actualizarPresupuesto();
    guardar();
  });
}

if (botonAgregar) {
  botonAgregar.addEventListener("click", () => {
    const nombre = inputNombre.value.trim();
    const minutos = Number(inputMinutos.value);

    if (nombre === "" || minutos <= 0) {
      return;
    }

    pintarItem(nombre, minutos);
    compromisos.push({ nombre, minutos });

    totalMinutosCompromisos += minutos;
    totalCompromisosTexto.textContent = totalMinutosCompromisos;

    inputNombre.value = "";
    inputMinutos.value = "";

    actualizarPresupuesto();
    guardar();
  });
}

cargar();
actualizarPresupuesto();

