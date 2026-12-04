const Datos = {
  leer() {
    try {
      return JSON.parse(localStorage.getItem("actividades")) || [];
    } catch {
      return [];
    }
  },
  guardar(lista) {
    localStorage.setItem("actividades", JSON.stringify(lista));
  },
  minutos(a) {
    const aMin = (h) => Number(h.slice(0, 2)) * 60 + Number(h.slice(3, 5));
    return aMin(a.fin) - aMin(a.inicio);
  },
};
