"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { ApiError, mensajeError } from "@/services/api";
import { crearSolicitud, calificarSolicitud } from "@/services/solicitudes";
import type { FormState } from "@/lib/types";

export async function crearSolicitudAction(_prev: FormState, fd: FormData): Promise<FormState> {
  const [y, m, d] = String(fd.get("fecha") ?? "").split("-"); // el input date entrega aaaa-mm-dd
  if (!y || !m || !d) return { error: "Elige una fecha" };
  try {
    await crearSolicitud({
      proveedorId: String(fd.get("proveedorId") ?? ""),
      servicioId: String(fd.get("servicioId") ?? ""),
      fecha: `${d}/${m}/${y}`, // el API y las tablas usan dd/mm/aaaa
      hora: String(fd.get("hora") ?? ""),
      mascota: String(fd.get("mascota") ?? ""),
      mensaje: String(fd.get("mensaje") ?? ""),
    });
  } catch (e) {
    if (e instanceof ApiError && e.status === 401) redirect("/login");
    return { error: mensajeError(e) };
  }
  redirect("/mis-solicitudes?enviada=1");
}

export async function calificarAction(id: string, estrellas: number, comentario: string): Promise<{ error?: string }> {
  try {
    await calificarSolicitud(id, estrellas, comentario);
  } catch (e) {
    if (e instanceof ApiError && e.status === 401) redirect("/login");
    return { error: mensajeError(e) };
  }
  revalidatePath("/mis-solicitudes");
  return {};
}