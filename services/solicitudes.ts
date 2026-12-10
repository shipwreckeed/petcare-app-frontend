import { api } from "./api";
import type { PanelProveedor, Solicitud } from "@/lib/types";

export const getSolicitudes = () => api<Solicitud[]>("/solicitudes");

export const crearSolicitud = (d: {
  proveedorId: string; servicioId: string; fecha: string; hora: string; mascota: string; mensaje?: string;
}) => api<Solicitud>("/solicitudes", { method: "POST", body: JSON.stringify(d) });

export const calificarSolicitud = (id: string, estrellas: number, comentario?: string) =>
  api<{ ok: boolean }>(`/solicitudes/${encodeURIComponent(id)}/calificacion`, {
    method: "POST",
    body: JSON.stringify({ estrellas, comentario }),
  });

export const getPanelProveedor = () => api<PanelProveedor>("/proveedor/panel");

export const responderSolicitud = (id: string, estado: "Aceptada" | "Rechazada") =>
  api<{ ok: boolean }>(`/solicitudes/${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify({ estado }) });