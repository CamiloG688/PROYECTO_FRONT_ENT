// REGISTRO DE ACTIVIDADES
const formulario = document.getElementById("form-actividad");
const errorHora = document.getElementById("errorHora");
const mensaje = document.getElementById("mensaje");

// Esto se ejecuta cuando la persona le da a "Guardar actividad"
formulario.addEventListener("submit", function (evento) {
  // Evita que la página se recargue
  evento.preventDefault();

  const nombre = document.getElementById("nombreAct").value;
  const fecha = document.getElementById("fecha").value;
  const horaInicio = document.getElementById("hora-inicio").value;
  const horaFin = document.getElementById("hora-fin").value;
  const categoria = document.getElementById("categoria").value;
  const prioridad = document.getElementById("prioridad").value;

  //conidcional horas, si hay error se detiene
  if (horaFin <= horaInicio) {
    errorHora.hidden = false;
    return;
  }
  errorHora.hidden = true;

  const actividades = JSON.parse(localStorage.getItem("actividades")) || [];

  //se Agrega la actividad 
  actividades.push({ nombre, fecha, horaInicio, horaFin, categoria, prioridad });

  //Guardamos la lista completa (localStorage solo guarda texto, por eso JSON.stringify)
  localStorage.setItem("actividades", JSON.stringify(actividades));

  // Limpia el form y genera el mensaje de q se guardo
  formulario.reset();
  mensaje.textContent = "✓ Actividad guardada";
});

// Cuando empieza a escribir otra actividad, se quita el mensaje anterior
formulario.addEventListener("input", function () {
  mensaje.textContent = "";
});