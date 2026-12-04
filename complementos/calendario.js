/* REVISIÓN SEMANAL · calendario con vista Semana (principal) y Mes.
   Lee las actividades guardadas por RegistroActividades (localStorage "actividades"). */
(function () {
  "use strict";

  const MESES = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
  ];
  const DIAS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
  const CATEGORIAS = {
    academica: "Académica",
    trabajo: "Trabajo",
    ocio: "Ocio",
    deporte: "Deporte",
  };

  const titulo = document.getElementById("tituloPeriodo");
  const resumen = document.getElementById("resumenPeriodo");
  const enlaceRegistrar = document.getElementById("registrarVacio");
  const cuadricula = document.getElementById("cuadricula");
  const cabeceraSemana = document.getElementById("cabeceraSemana");
  const botonAnterior = document.getElementById("periodoAnterior");
  const botonSiguiente = document.getElementById("periodoSiguiente");
  const botonHoy = document.getElementById("irHoy");
  const botonesVista = document.querySelectorAll("[data-vista]");

  if (!titulo || !cuadricula) return;

  const estado = {
    vista: "semana", // la semanal es la principal
    referencia: soloFecha(new Date()),
  };

  /* ---------- Fechas (siempre en hora local, sin mutar el original) ---------- */

  function soloFecha(fecha) {
    return new Date(fecha.getFullYear(), fecha.getMonth(), fecha.getDate());
  }

  function sumarDias(fecha, dias) {
    return new Date(fecha.getFullYear(), fecha.getMonth(), fecha.getDate() + dias);
  }

  function lunesDeLaSemana(fecha) {
    const desdeLunes = (fecha.getDay() + 6) % 7;
    return sumarDias(fecha, -desdeLunes);
  }

  // "AAAA-MM-DD": mismo formato que guarda <input type="date">
  function clave(fecha) {
    const mes = String(fecha.getMonth() + 1).padStart(2, "0");
    const dia = String(fecha.getDate()).padStart(2, "0");
    return `${fecha.getFullYear()}-${mes}-${dia}`;
  }

  /* ---------- Datos ---------- */

  function aMinutos(hora) {
    const [h, m] = hora.split(":").map(Number);
    return h * 60 + m;
  }

  function leerActividades() {
    let crudas;
    try {
      crudas = JSON.parse(localStorage.getItem("actividades"));
    } catch {
      return [];
    }
    if (!Array.isArray(crudas)) return [];

    const patronFecha = /^\d{4}-\d{2}-\d{2}$/;
    const patronHora = /^\d{2}:\d{2}$/;

    return crudas
      .map((a) => ({
        nombre: String(a.nombre || "Sin nombre"),
        fecha: a.fecha,
        inicio: a.horaInicio || a.inicio,
        fin: a.horaFin || a.fin,
        categoria: a.categoria,
      }))
      .filter((a) => patronFecha.test(a.fecha) && patronHora.test(a.inicio) && patronHora.test(a.fin))
      .map((a) => ({ ...a, minutos: Math.max(0, aMinutos(a.fin) - aMinutos(a.inicio)) }))
      .sort((a, b) => a.inicio.localeCompare(b.inicio));
  }

  function agruparPorFecha(actividades) {
    const mapa = new Map();
    for (const actividad of actividades) {
      if (!mapa.has(actividad.fecha)) mapa.set(actividad.fecha, []);
      mapa.get(actividad.fecha).push(actividad);
    }
    return mapa;
  }

  function totalMinutos(lista) {
    return lista.reduce((suma, a) => suma + a.minutos, 0);
  }

  function formatoDuracion(minutos) {
    const h = Math.floor(minutos / 60);
    const m = minutos % 60;
    if (h === 0) return `${m} min`;
    return m === 0 ? `${h} h` : `${h} h ${m} min`;
  }

  function textoActividades(n) {
    return n === 1 ? "1 actividad" : `${n} actividades`;
  }

  /* ---------- Construcción del DOM (textContent: el texto del usuario no se interpreta como HTML) ---------- */

  function crear(etiqueta, clases, texto) {
    const nodo = document.createElement(etiqueta);
    if (clases) nodo.className = clases;
    if (texto !== undefined) nodo.textContent = texto;
    return nodo;
  }

  function crearEvento(actividad) {
    const categoria = CATEGORIAS[actividad.categoria] ? actividad.categoria : "otra";
    const item = crear("li", `evento cat-${categoria}`);
    item.append(
      crear("span", "evento-hora", `${actividad.inicio} – ${actividad.fin}`),
      crear("span", "evento-nombre", actividad.nombre),
      crear("span", "evento-detalle", `${CATEGORIAS[actividad.categoria] || "Otra"} · ${formatoDuracion(actividad.minutos)}`)
    );
    return item;
  }

  function dibujarSemana(porFecha) {
    const lunes = lunesDeLaSemana(estado.referencia);
    const domingo = sumarDias(lunes, 6);
    const hoy = clave(new Date());
    const enSemana = [];

    cuadricula.className = "cal-cuadricula vista-semana";
    cabeceraSemana.hidden = true;

    const dias = [];
    for (let i = 0; i < 7; i++) {
      const fecha = sumarDias(lunes, i);
      const claveDia = clave(fecha);
      const actividades = porFecha.get(claveDia) || [];
      enSemana.push(...actividades);

      const dia = crear("article", "dia dia-semana");
      if (claveDia === hoy) {
        dia.classList.add("hoy");
        dia.setAttribute("aria-current", "date");
      }

      const cabecera = crear("header", "dia-cabecera");
      const hora = crear("time", "dia-numero", String(fecha.getDate()));
      hora.dateTime = claveDia;
      cabecera.append(crear("span", "dia-nombre", DIAS[i]), hora);
      dia.append(cabecera);

      if (actividades.length === 0) {
        dia.append(crear("p", "dia-vacio", "Sin actividades"));
      } else {
        const lista = crear("ul", "eventos");
        lista.append(...actividades.map(crearEvento));
        dia.append(lista, crear("p", "dia-total", `Total: ${formatoDuracion(totalMinutos(actividades))}`));
      }
      dias.push(dia);
    }
    cuadricula.replaceChildren(...dias);

    const mismoMes = lunes.getMonth() === domingo.getMonth();
    titulo.textContent = mismoMes
      ? `${lunes.getDate()} – ${domingo.getDate()} ${MESES[domingo.getMonth()]} ${domingo.getFullYear()}`
      : `${lunes.getDate()} ${MESES[lunes.getMonth()]} – ${domingo.getDate()} ${MESES[domingo.getMonth()]} ${domingo.getFullYear()}`;
    return enSemana;
  }

  function dibujarMes(porFecha) {
    const año = estado.referencia.getFullYear();
    const mes = estado.referencia.getMonth();
    const primero = new Date(año, mes, 1);
    const ultimo = new Date(año, mes + 1, 0);
    const inicio = lunesDeLaSemana(primero);
    const totalCasillas = Math.ceil(((primero.getDay() + 6) % 7 + ultimo.getDate()) / 7) * 7;
    const hoy = clave(new Date());
    const enMes = [];

    cuadricula.className = "cal-cuadricula vista-mes";
    cabeceraSemana.hidden = false;

    const casillas = [];
    for (let i = 0; i < totalCasillas; i++) {
      const fecha = sumarDias(inicio, i);
      const claveDia = clave(fecha);
      const delMes = fecha.getMonth() === mes;
      const actividades = porFecha.get(claveDia) || [];
      if (delMes) enMes.push(...actividades);

      const casilla = crear("button", "dia dia-mes");
      casilla.type = "button";
      casilla.dataset.fecha = claveDia;
      if (!delMes) casilla.classList.add("fuera-mes");
      if (claveDia === hoy) {
        casilla.classList.add("hoy");
        casilla.setAttribute("aria-current", "date");
      }
      casilla.append(crear("span", "dia-numero", String(fecha.getDate())));

      let etiqueta = `${fecha.getDate()} de ${MESES[fecha.getMonth()]}`;
      if (actividades.length > 0) {
        const minutos = formatoDuracion(totalMinutos(actividades));
        casilla.append(crear("span", "dia-badge", textoActividades(actividades.length)), crear("span", "dia-minutos", minutos));
        etiqueta += `: ${textoActividades(actividades.length)}, ${minutos}`;
      }
      casilla.setAttribute("aria-label", `${etiqueta}. Ver semana`);
      casillas.push(casilla);
    }
    cuadricula.replaceChildren(...casillas);

    titulo.textContent = `${MESES[mes]} ${año}`;
    return enMes;
  }

  /* ---------- Render ---------- */

  function dibujar() {
    const porFecha = agruparPorFecha(leerActividades());
    const enPeriodo = estado.vista === "semana" ? dibujarSemana(porFecha) : dibujarMes(porFecha);

    const alcance = estado.vista === "semana" ? "esta semana" : "este mes";
    resumen.textContent = enPeriodo.length === 0
      ? `Aún no hay actividades registradas ${alcance}.`
      : `${textoActividades(enPeriodo.length)} · ${formatoDuracion(totalMinutos(enPeriodo))} registrados ${alcance}.`;

    // Periodo sin actividades: un solo mensaje + botón, en vez de 7 tarjetas "vacías"
    const vacio = enPeriodo.length === 0;
    cuadricula.classList.toggle("periodo-vacio", vacio);
    if (enlaceRegistrar) enlaceRegistrar.hidden = !vacio;

    for (const boton of botonesVista) {
      boton.setAttribute("aria-pressed", String(boton.dataset.vista === estado.vista));
    }
  }

  function mover(sentido) {
    const r = estado.referencia;
    estado.referencia = estado.vista === "semana"
      ? sumarDias(r, 7 * sentido)
      : new Date(r.getFullYear(), r.getMonth() + sentido, 1); // día 1: evita saltos por meses de 28-31 días
    dibujar();
  }

  /* ---------- Eventos ---------- */

  botonAnterior.addEventListener("click", () => mover(-1));
  botonSiguiente.addEventListener("click", () => mover(1));

  botonHoy.addEventListener("click", () => {
    estado.referencia = soloFecha(new Date());
    dibujar();
  });

  for (const boton of botonesVista) {
    boton.addEventListener("click", () => {
      estado.vista = boton.dataset.vista;
      dibujar();
    });
  }

  // Delegación: un solo listener para todas las casillas del mes
  cuadricula.addEventListener("click", (evento) => {
    const casilla = evento.target.closest("[data-fecha]");
    if (!casilla) return;
    const [año, mes, dia] = casilla.dataset.fecha.split("-").map(Number);
    estado.referencia = new Date(año, mes - 1, dia);
    estado.vista = "semana";
    dibujar();
  });

  // Si se registra una actividad en otra pestaña, se refleja aquí
  window.addEventListener("storage", (evento) => {
    if (evento.key === "actividades") dibujar();
  });

  dibujar();
})();
