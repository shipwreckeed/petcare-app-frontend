import { panelProveedor, solicitudes } from "@/lib/mock-data";
import type { PanelProveedor, Solicitud } from "@/lib/types";

// TODO(API): GET /solicitudes (propietario)
export async function getSolicitudes(): Promise<Solicitud[]> {
  return solicitudes;
}
// TODO(API): POST /solicitudes
export async function crearSolicitud(_datos: { proveedorId: string; servicioId: string; fecha: string; hora: string; mascota: string; mensaje?: string }): Promise<{ ok: boolean }> {
  return { ok: true };
}
// TODO(API): POST /solicitudes/:id/calificacion
export async function calificarSolicitud(_id: string, _estrellas: number, _comentario?: string): Promise<{ ok: boolean }> {
  return { ok: true };
}
// TODO(API): GET /proveedor/panel
export async function getPanelProveedor(): Promise<PanelProveedor> {
  return panelProveedor;
}
// TODO(API): PATCH /solicitudes/:id { estado }
export async function responderSolicitud(_id: string, _estado: "Aceptada" | "Rechazada"): Promise<{ ok: boolean }> {
  return { ok: true };
}
