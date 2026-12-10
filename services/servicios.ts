import { api } from "./api";
import type { Servicio } from "@/lib/types";

type Datos = Omit<Servicio, "id">;
const base = "/proveedor/servicios";

export const crearServicio = (d: Datos) => api<Servicio>(base, { method: "POST", body: JSON.stringify(d) });
export const editarServicio = (id: string, d: Datos) =>
  api<Servicio>(`${base}/${encodeURIComponent(id)}`, { method: "PUT", body: JSON.stringify(d) });
export const eliminarServicio = (id: string) => api<void>(`${base}/${encodeURIComponent(id)}`, { method: "DELETE" });