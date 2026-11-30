const inputSueno = document.getElementById("sueno");
const resultadoSueno = document.getElementById("minutosSueño");

const inputNombre = document.getElementById("nombreCompromiso");
const inputMinutos = document.getElementById("minutosCompromiso");
const botonAgregar = document.getElementById("agregar");
const lista = document.getElementById("listaCompromisos");
const totalCompromisosTexto = document.getElementById(
  "minutosCompromisosTotal",
);

let totalMinutosCompromisos = 0;

if (inputSueno) {
  inputSueno.addEventListener("input", () => {
    const horas = Number(inputSueno.value) || 0;
    resultadoSueno.textContent = horas * 60;
  });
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
    totalCompromisosTexto.textContent = `${totalMinutosCompromisos} min compromisos`;

    inputNombre.value = "";
    inputMinutos.value = "";
  });
}
