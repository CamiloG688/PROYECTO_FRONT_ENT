document.addEventListener("DOMContentLoaded", () => {
  const actividades = document.querySelectorAll(".actividad-item");

  actividades.forEach((item) => {
    const tiempoActual = Number(item.dataset.tiempoActual);
    const selectDecision = item.querySelector(".select-decision");
    const inputMeta = item.querySelector(".input-meta");

    selectDecision.addEventListener("change", () => {
      const decision = selectDecision.value;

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
    });

    inputMeta.addEventListener("input", () => {
      const valor = Number(inputMeta.value);
      if (valor > tiempoActual) inputMeta.value = tiempoActual;
      if (valor < 0) inputMeta.value = 0;
    });
  });
});
