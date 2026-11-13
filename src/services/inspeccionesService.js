const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080/api";

export async function obtenerProductos() {
  const res = await fetch(`${API_URL}/productos`);
  if (!res.ok) throw new Error("Error al cargar los productos");
  return res.json();
}

export async function registrarInspeccion(datosInspeccion) {
  const res = await fetch(`${API_URL}/inspecciones`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datosInspeccion),
  });
  if (!res.ok) throw new Error("Error al registrar la inspección");
  return res.json();
}