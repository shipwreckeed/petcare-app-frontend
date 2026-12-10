import { categorias, proveedores, resultados } from "@/lib/mock-data";
import type { BusquedaParams, CategoriaInfo, Proveedor, ResultadoServicio } from "@/lib/types";

// TODO(API): GET /categorias
export async function getCategorias(): Promise<CategoriaInfo[]> {
  return categorias;
}
// TODO(API): GET /servicios?q=&cat=
export async function buscarServicios(_params: BusquedaParams = {}): Promise<ResultadoServicio[]> {
  return resultados;
}
// TODO(API): GET /proveedores/:id
export async function getProveedor(id: string): Promise<Proveedor | undefined> {
  return proveedores.find((p) => p.id === id);
}
