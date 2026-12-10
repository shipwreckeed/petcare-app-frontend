import { api, ApiError } from "./api";
import type { BusquedaParams, CategoriaInfo, Proveedor, ResultadoServicio } from "@/lib/types";

export const getCategorias = () => api<CategoriaInfo[]>("/categorias");

export function buscarServicios(params: BusquedaParams = {}) {
  const qs = new URLSearchParams();
  if (params.q) qs.set("q", params.q);
  if (params.cat && params.cat !== "Categoría") qs.set("cat", params.cat);
  const s = qs.toString();
  return api<ResultadoServicio[]>(`/servicios${s ? `?${s}` : ""}`);
}

export async function getProveedor(id: string): Promise<Proveedor | undefined> {
  try {
    return await api<Proveedor>(`/proveedores/${encodeURIComponent(id)}`);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) return undefined; // dispara notFound() en la página
    throw e;
  }
}