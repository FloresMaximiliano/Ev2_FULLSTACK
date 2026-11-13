const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080/api";

export async function getLotes() {
  const res = await fetch(`${API_URL}/lotes`);
  if (!res.ok) throw new Error("Error al obtener los lotes");
  return res.json();
}

export async function buscarLotePorCodigo(codigo, linea) {
  const query = linea ? `?linea=${encodeURIComponent(linea)}` : "";
  const res = await fetch(`${API_URL}/lotes/${encodeURIComponent(codigo)}${query}`);
  if (res.status === 404) throw new Error("Lote no encontrado");
  if (!res.ok) throw new Error("Error al consultar el lote");
  return res.json();
}

export async function addLote(lote) {
  const res = await fetch(`${API_URL}/lotes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lote),
  });
  if (!res.ok) throw new Error("Error al crear el lote");
  return res.json();
}

export async function updateLote(idOrLote, loteData) {
  const id = typeof idOrLote === "object" ? idOrLote.id : idOrLote;
  const payload = typeof idOrLote === "object" ? idOrLote : loteData;

  const res = await fetch(`${API_URL}/lotes/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Error al actualizar el lote");
  return res.json();
}

export async function deleteLote(id) {
  const res = await fetch(`${API_URL}/lotes/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Error al eliminar el lote");
}