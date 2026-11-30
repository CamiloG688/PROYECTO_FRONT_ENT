document.addEventListener("DOMContentLoaded", () => {
  const cajaNombre = document.getElementById("nombre");
  const tituloNombre = document.getElementById("inputNombre");

  const nombreGuardado = localStorage.getItem("nombreUsuario");
  if (tituloNombre && nombreGuardado) {
    tituloNombre.textContent = nombreGuardado;
  }

  if (cajaNombre) {
    if (nombreGuardado) {
      cajaNombre.value = nombreGuardado;
    }

    cajaNombre.addEventListener("input", () => {
      const texto = cajaNombre.value.trim();
      tituloNombre.textContent = texto || "nombre";
      localStorage.setItem("nombreUsuario", texto);
    });
  }
});
