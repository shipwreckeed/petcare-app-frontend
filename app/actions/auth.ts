"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { api, ApiError } from "@/services/api";
import type { AuthResponse, FormState } from "@/lib/types";

async function guardarSesion(token: string) {
  (await cookies()).set("token", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8, // igual que el JWT del API (8 h)
  });
}

const mensaje = (e: unknown) =>
  e instanceof ApiError ? e.message : "No pudimos conectar con el servidor. Verifica que el API esté encendido.";

const destinoPorRol = (rol: string) => (rol === "proveedor" ? "/panel-proveedor" : "/inicio");

export async function loginAction(_prev: FormState, fd: FormData): Promise<FormState> {
  const email = String(fd.get("email") ?? "");
  const password = String(fd.get("password") ?? "");
  let destino = "/inicio";
  try {
    const r = await api<AuthResponse>("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
    await guardarSesion(r.token);
    destino = destinoPorRol(r.usuario.rol);
  } catch (e) {
    return { error: mensaje(e), email };
  }
  redirect(destino); // fuera del try: redirect funciona lanzando una excepción interna
}

export async function registroAction(_prev: FormState, fd: FormData): Promise<FormState> {
  const datos = {
    nombre: String(fd.get("nombre") ?? ""),
    email: String(fd.get("email") ?? ""),
    password: String(fd.get("password") ?? ""),
    rol: String(fd.get("rol") ?? "propietario"),
  };
  let destino = "/inicio";
  try {
    const r = await api<AuthResponse>("/auth/register", { method: "POST", body: JSON.stringify(datos) });
    await guardarSesion(r.token); // el registro inicia sesión automáticamente
    destino = destinoPorRol(r.usuario.rol);
  } catch (e) {
    return { error: mensaje(e), nombre: datos.nombre, email: datos.email };
  }
  redirect(destino);
}

export async function logoutAction() {
  (await cookies()).delete("token");
  redirect("/login");
}