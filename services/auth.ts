// TODO(API): POST /auth/login y POST /auth/register
export async function iniciarSesion(_email: string, _password: string): Promise<{ ok: boolean }> {
  return { ok: true };
}
export async function registrar(_datos: { nombre: string; email: string; password: string; rol: "propietario" | "proveedor" }): Promise<{ ok: boolean }> {
  return { ok: true };
}
