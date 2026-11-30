const inputSueno = document.getElementById("sueno");
const resultadoSueno = document.getElementById("minutosSueño");

const cajaNombre = document.getElementById("nombre");         
const tituloNombre = document.getElementById("inputNombre"); 

const inputNombre = document.getElementById("nombreCompromiso");
const inputMinutos = document.getElementById("minutosCompromiso");
const botonAgregar = document.getElementById("agregar");
const lista = document.getElementById("listaCompromisos");
const totalCompromisosTexto = document.getElementById("minutosCompromisosTotal");

let totalMinutosCompromisos = 0;

inputSueno.addEventListener("input", () => {
  const horas = Number(inputSueno.value) || 0;
  resultadoSueno.textContent = horas * 60;
});

cajaNombre.addEventListener("input", () => {
  tituloNombre.textContent = cajaNombre.value.trim() || "nombre";
});

botonAgregar.addEventListener("click", () => {
  const nombre = inputNombre.value.trim();
  const minutos = Number(inputMinutos.value);

  if (nombre === "" || minutos <= 0) {
    return;
  }

  const nuevoItem = document.createElement("li");
  nuevoItem.textContent = `${nombre} - ${minutos} min`;
  lista.appendChild(nuevoItem);

  totalMinutosCompromisos += minutos;
  totalCompromisosTexto.textContent = `${totalMinutosCompromisos} min compromisos`;

  inputNombre.value = "";
  inputMinutos.value = "";
});



// JS REVISION SEMANAL/CALENDARIO NO TOCAR GRACIAS:3

const nombresMeses = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
];

const tituloMes = document.getElementById("tituloMes");
const cuadricula = document.getElementById("cuadricula");
const botonAnterior = document.getElementById("mesAnterior");
const botonSiguiente = document.getElementById("mesSiguiente");

let fechaActual = new Date();

function dibujarCalendario() {
  const anio = fechaActual.getFullYear();
  const mes = fechaActual.getMonth();

  tituloMes.textContent = nombresMeses[mes] + " " + anio;
  cuadricula.innerHTML = "";

  //día semanaa

  const primerDia = new Date(anio, mes, 1).getDay();
  const espaciosVacios = (primerDia + 6) % 7;

  // Cantidad de días del mes
  const diasDelMes = new Date(anio, mes + 1, 0).getDate();

  // días antes 1
  for (let i = 0; i < espaciosVacios; i++) {
    const vacio = document.createElement("div");
    vacio.classList.add("dia", "vacio");
    cuadricula.appendChild(vacio);
  }

  // Días del mes
  const hoy = new Date();
  for (let dia = 1; dia <= diasDelMes; dia++) {
    const casilla = document.createElement("div");
    casilla.classList.add("dia");
    casilla.textContent = dia;

    const esHoy =
      dia === hoy.getDate() &&
      mes === hoy.getMonth() &&
      anio === hoy.getFullYear();

    if (esHoy) {
      casilla.classList.add("hoy");
    }

    cuadricula.appendChild(casilla);
  }
}

botonAnterior.addEventListener("click", function () {
  fechaActual.setMonth(fechaActual.getMonth() - 1);
  dibujarCalendario();
});

botonSiguiente.addEventListener("click", function () {
  fechaActual.setMonth(fechaActual.getMonth() + 1);
  dibujarCalendario();
});

dibujarCalendario();
