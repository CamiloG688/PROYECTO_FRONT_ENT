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
  inputSueno.addEventListener("input", actualizarPresupuesto);
}

if (botonAgregar) {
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
    totalCompromisosTexto.textContent = totalMinutosCompromisos;

    inputNombre.value = "";
    inputMinutos.value = "";

    actualizarPresupuesto();
  });
}
