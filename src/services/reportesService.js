const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080/api";

export async function obtenerKpis() {
  const res = await fetch(`${API_URL}/reportes/kpis`);
  if (!res.ok) throw new Error("Error al cargar los KPIs");
  return res.json();
}

export async function obtenerDesviaciones() {
  const res = await fetch(`${API_URL}/reportes/desviaciones`);
  if (!res.ok) throw new Error("Error al cargar las desviaciones");
  return res.json();
}