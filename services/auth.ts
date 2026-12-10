import { cookies } from "next/headers";
import { api, ApiError } from "./api";
import type { Usuario } from "@/lib/types";

// Devuelve el usuario de la sesión, o null si no hay sesión o el token venció.
export async function getUsuarioActual(): Promise<Usuario | null> {
  const token = (await cookies()).get("token")?.value;
  if (!token) return null;
  try {
    return await api<Usuario>("/auth/me");
  } catch (e) {
    if (e instanceof ApiError && e.status === 401) return null;
    throw e;
  }
}