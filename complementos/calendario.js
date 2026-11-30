// JS REVISION SEMANAL / CALENDARIO SEMANAL no tocar plis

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
  cuadricula.innerHTML = "";

  // Lunes de la semana que se está mostrando
  const diaSemana = (fechaActual.getDay() + 6) % 7;
  const lunes = new Date(fechaActual);
  lunes.setDate(fechaActual.getDate() - diaSemana);

  const domingo = new Date(lunes);
  domingo.setDate(lunes.getDate() + 6);

  // Título con el rango de la semana
  tituloMes.textContent =
    lunes.getDate() + " " + nombresMeses[lunes.getMonth()] +
    " - " +
    domingo.getDate() + " " + nombresMeses[domingo.getMonth()] +
    " " + domingo.getFullYear();

    //Lun-Vie
  const hoy = new Date();
  for (let i = 0; i < 7; i++) {
    const fechaDia = new Date(lunes);
    fechaDia.setDate(lunes.getDate() + i);

    const casilla = document.createElement("div");
    casilla.classList.add("dia");
    casilla.textContent = fechaDia.getDate();

    const esHoy =
      fechaDia.getDate() === hoy.getDate() &&
      fechaDia.getMonth() === hoy.getMonth() &&
      fechaDia.getFullYear() === hoy.getFullYear();

    if (esHoy) {
      casilla.classList.add("hoy");
    }

    cuadricula.appendChild(casilla);
  }
}

botonAnterior.addEventListener("click", function () {
  fechaActual.setDate(fechaActual.getDate() - 7);
  dibujarCalendario();
});

botonSiguiente.addEventListener("click", function () {
  fechaActual.setDate(fechaActual.getDate() + 7);
  dibujarCalendario();
});

dibujarCalendario();