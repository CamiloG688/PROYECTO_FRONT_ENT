document.addEventListener("DOMContentLoaded", () => {
  const actividades = document.querySelectorAll(".actividad-item");
  const totalRecuperadoEl = document.getElementById("minutosRecuperados");

  function actualizarMinutosRecuperados() {
    let totalRecuperado = 0;

    actividades.forEach((item) => {
      const tiempoActual = Number(item.dataset.tiempoActual);
      const inputMeta = item.querySelector(".input-meta");
      const nuevaMeta = Number(inputMeta.value) || 0;

      if (nuevaMeta < tiempoActual) {
        totalRecuperado += tiempoActual - nuevaMeta;
      }
    });

    totalRecuperadoEl.textContent = totalRecuperado;
  }

  actividades.forEach((item) => {
    const tiempoActual = Number(item.dataset.tiempoActual);
    const selectDecision = item.querySelector(".select-decision");
    const inputMeta = item.querySelector(".input-meta");
    const btnGuardar = item.querySelector(".btn-guardar");
    const estadoGuardado = item.querySelector(".estado-guardado");

    selectDecision.addEventListener("change", () => {
      const decision = selectDecision.value;
      estadoGuardado.textContent = "";

      if (decision === "mantener") {
        inputMeta.value = tiempoActual;
        inputMeta.disabled = true;
      } else if (decision === "eliminar") {
        inputMeta.value = 0;
        inputMeta.disabled = true;
      } else if (decision === "reducir") {
        inputMeta.disabled = false;
        inputMeta.focus();
      }

      actualizarMinutosRecuperados();
    });

    inputMeta.addEventListener("input", () => {
      const valor = Number(inputMeta.value);
      if (valor > tiempoActual) inputMeta.value = tiempoActual;
      if (valor < 0) inputMeta.value = 0;

      actualizarMinutosRecuperados();
    });

    btnGuardar.addEventListener("click", () => {
      const decisionTexto =
        selectDecision.options[selectDecision.selectedIndex].text;
      estadoGuardado.textContent = ` ✓ Guardado (${decisionTexto}: ${inputMeta.value} min)`;
      actualizarMinutosRecuperados();
    });
  });
});
