"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { ApiError, mensajeError } from "@/services/api";
import { responderSolicitud } from "@/services/solicitudes";
import { crearServicio, editarServicio, eliminarServicio } from "@/services/servicios";
import type { FormState } from "@/lib/types";

async function ejecutar(fn: () => Promise<unknown>): Promise<{ error?: string }> {
  try {
    await fn();
  } catch (e) {
    if (e instanceof ApiError && e.status === 401) redirect("/login");
    return { error: mensajeError(e) };
  }
  revalidatePath("/panel-proveedor");
  return {};
}

export const responderAction = async (id: string, estado: "Aceptada" | "Rechazada") =>
  ejecutar(() => responderSolicitud(id, estado));

export const eliminarServicioAction = async (id: string) => ejecutar(() => eliminarServicio(id));

export async function guardarServicioAction(_prev: FormState, fd: FormData): Promise<FormState> {
  const id = String(fd.get("id") ?? "");
  const datos = {
    nombre: String(fd.get("nombre") ?? ""),
    precio: Number(fd.get("precio")),
    duracion: String(fd.get("duracion") ?? ""),
  };
  const r = await ejecutar(() => (id ? editarServicio(id, datos) : crearServicio(datos)));
  return r.error ? { error: r.error } : { ok: true };
}