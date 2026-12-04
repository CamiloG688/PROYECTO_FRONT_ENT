document.addEventListener("DOMContentLoaded", () => {
  const listaEl = document.getElementById("listaAuditoria");
  const totalRecuperadoEl = document.getElementById("minutosRecuperados");
  const totalRegistradoEl = document.getElementById("totalRegistrado");
  const evaluadasEl = document.getElementById("evaluadas");
  const avanceEl = document.getElementById("avance");
  const resumenEl = document.getElementById("resumenCategorias");
  const filtroEl = document.getElementById("filtro");
  const vacioEl = document.getElementById("vacio");
  const avisoEl = document.getElementById("avisoEjemplo");
  const rangoEl = document.getElementById("rangoSemana");
  const btnEjemplo = document.getElementById("verEjemplo");

  let actividades = Datos.leer();
  let esEjemplo = false;

  // Fecha en formato AAAA-MM-DD con la hora local
  function formatearFecha(fecha) {
    const mes = String(fecha.getMonth() + 1).padStart(2, "0");
    const dia = String(fecha.getDate()).padStart(2, "0");
    return `${fecha.getFullYear()}-${mes}-${dia}`;
  }

  // Semana actual: lunes a domingo
  const lunes = new Date();
  lunes.setDate(lunes.getDate() - ((lunes.getDay() + 6) % 7));
  const domingo = new Date(lunes);
  domingo.setDate(lunes.getDate() + 6);

  function actividadesDeLaSemana() {
    return actividades.filter(
      (a) =>
        a.fecha >= formatearFecha(lunes) && a.fecha <= formatearFecha(domingo),
    );
  }

  function actualizarMinutosRecuperados() {
    const semana = actividadesDeLaSemana();
    let totalRecuperado = 0;
    let totalRegistrado = 0;
    let evaluadas = 0;

    semana.forEach((actividad) => {
      const tiempoActual = Datos.minutos(actividad);
      totalRegistrado += tiempoActual;

      if (actividad.decision === "eliminar") {
        totalRecuperado += tiempoActual;
      } else if (actividad.decision === "reducir") {
        totalRecuperado += tiempoActual - actividad.meta;
      }

      if (actividad.evaluada) evaluadas++;
    });

    totalRecuperadoEl.textContent = `${totalRecuperado} min`;
    totalRegistradoEl.textContent = `${totalRegistrado} min`;
    evaluadasEl.textContent = `${evaluadas} / ${semana.length}`;
    avanceEl.max = semana.length || 1;
    avanceEl.value = evaluadas;
  }

  function actualizarCategorias() {
    const totales = {};
    let total = 0;

    actividadesDeLaSemana().forEach((actividad) => {
      const minutos = Datos.minutos(actividad);
      totales[actividad.categoria] =
        (totales[actividad.categoria] || 0) + minutos;
      total += minutos;
    });

    resumenEl.innerHTML = "";
    if (total === 0) resumenEl.textContent = "Sin datos todavía.";

    Object.entries(totales)
      .sort((a, b) => b[1] - a[1])
      .forEach(([categoria, minutos]) => {
        const fila = document.createElement("div");
        fila.className = "fila-categoria";

        const nombre = document.createElement("span");
        nombre.textContent = categoria;

        const barra = document.createElement("progress");
        barra.max = total;
        barra.value = minutos;
        barra.setAttribute("aria-label", categoria);

        const detalle = document.createElement("span");
        detalle.textContent = `${minutos} min · ${Math.round((minutos / total) * 100)}%`;

        fila.append(nombre, barra, detalle);
        resumenEl.appendChild(fila);
      });
  }

  function validarDecision(decision, nuevaMeta, tiempoActual) {
    if (decision === "") {
      return "Elige una opción.";
    }

    const metaValida =
      Number.isInteger(nuevaMeta) && nuevaMeta >= 1 && nuevaMeta < tiempoActual;

    if (decision === "reducir" && !metaValida) {
      return `La meta debe ser un número entero menor que ${tiempoActual} y mayor que 0.`;
    }

    return "";
  }

  function crearTarjeta(actividad) {
    const tiempoActual = Datos.minutos(actividad);
    let decision = actividad.evaluada ? actividad.decision : "";

    const item = document.createElement("article");
    item.className = "tarjeta";
    item.dataset.decision = decision;

    item.innerHTML = `
      <h3></h3>
      <p class="suave"></p>
      <div class="opciones">
        <button type="button" value="mantener">Mantener</button>
        <button type="button" value="reducir">Reducir</button>
        <button type="button" value="eliminar">Eliminar</button>
      </div>
      <input type="number" class="input-meta" placeholder="Nueva meta en minutos">
      <button type="button" class="boton btn-guardar">Guardar</button>
      <p class="estado" role="status"></p>
    `;

    const botonesDecision = item.querySelectorAll(".opciones button");
    const inputMeta = item.querySelector(".input-meta");
    const btnGuardar = item.querySelector(".btn-guardar");
    const estadoGuardado = item.querySelector(".estado");

    item.querySelector("h3").textContent = actividad.nombre;
    item.querySelector(".suave").textContent =
      `${actividad.categoria} · ${actividad.fecha} · ${tiempoActual} min` +
      (actividad.prioridad ? "" : " · sin prioridad");

    inputMeta.setAttribute(
      "aria-label",
      `Nueva meta en minutos para ${actividad.nombre}`,
    );
    inputMeta.min = 1;
    inputMeta.max = tiempoActual - 1;
    inputMeta.value = actividad.meta ?? "";
    inputMeta.hidden = decision !== "reducir";
    estadoGuardado.textContent = actividad.evaluada ? "✓ Guardado" : "";

    botonesDecision.forEach((boton) => {
      boton.setAttribute("aria-pressed", boton.value === decision);

      boton.addEventListener("click", () => {
        decision = boton.value;
        botonesDecision.forEach((b) =>
          b.setAttribute("aria-pressed", b === boton),
        );
        inputMeta.hidden = decision !== "reducir";
        estadoGuardado.textContent = "Cambios sin guardar";
      });
    });

    inputMeta.addEventListener("input", () => {
      estadoGuardado.textContent = "Cambios sin guardar";
    });

    btnGuardar.addEventListener("click", () => {
      const nuevaMeta = Number(inputMeta.value);
      const error = validarDecision(decision, nuevaMeta, tiempoActual);

      estadoGuardado.classList.toggle("error", error !== "");
      if (error !== "") {
        estadoGuardado.textContent = error;
        return;
      }

      actividad.decision = decision;
      actividad.meta = decision === "reducir" ? nuevaMeta : null;
      actividad.evaluada = true;
      if (!esEjemplo) Datos.guardar(actividades);

      item.dataset.decision = decision;
      estadoGuardado.textContent = "✓ Guardado";
      actualizarMinutosRecuperados();
    });

    return item;
  }

  function mostrarActividades() {
    const semana = actividadesDeLaSemana();
    listaEl.innerHTML = "";

    semana.forEach((actividad) => {
      if (filtroEl.value === "" || actividad.categoria === filtroEl.value) {
        listaEl.appendChild(crearTarjeta(actividad));
      }
    });

    vacioEl.hidden = semana.length > 0;
  }

  function cargarPagina() {
    const categorias = new Set(actividadesDeLaSemana().map((a) => a.categoria));
    filtroEl.innerHTML = "";
    filtroEl.add(new Option("Todas", ""));
    categorias.forEach((c) => filtroEl.add(new Option(c, c)));

    actualizarMinutosRecuperados();
    actualizarCategorias();
    mostrarActividades();
  }

  filtroEl.addEventListener("change", mostrarActividades);

  btnEjemplo.addEventListener("click", () => {
    const hoy = formatearFecha(new Date());
    esEjemplo = true;
    actividades = [
      {
        nombre: "Proyecto Front-End",
        categoria: "academica",
        inicio: "08:00",
        fin: "12:00",
        prioridad: "1",
        fecha: hoy,
      },
      {
        nombre: "Redes sociales",
        categoria: "ocio",
        inicio: "13:00",
        fin: "16:00",
        prioridad: "",
        fecha: hoy,
      },
      {
        nombre: "Gimnasio",
        categoria: "deporte",
        inicio: "17:00",
        fin: "18:30",
        prioridad: "2",
        fecha: hoy,
      },
    ];
    avisoEl.hidden = false;
    cargarPagina();
  });

  rangoEl.textContent = `Semana del ${lunes.toLocaleDateString("es-CO")} al ${domingo.toLocaleDateString("es-CO")}`;
  cargarPagina();
});
