"use client";
import { useActionState } from "react";
import { registroAction } from "@/app/actions/auth";
import type { FormState } from "@/lib/types";

export default function RegistroForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(registroAction, {});
  return (
    <form action={action} style={{ display: "grid", gap: 18 }}>
      <div className="field">
        <label htmlFor="nombre">Nombre completo</label>
        <input className="input" id="nombre" name="nombre" type="text" required minLength={2} placeholder="Andrea Bermúdez" defaultValue={state.nombre} />
      </div>
      <div className="field">
        <label htmlFor="email">Correo electrónico</label>
        <input className="input" id="email" name="email" type="email" required placeholder="example@mail.com" defaultValue={state.email} />
      </div>
      <div className="field">
        <label htmlFor="pass">Contraseña</label>
        <input className="input" id="pass" name="password" type="password" required minLength={8} placeholder="••••••••" />
        <small>Mínimo 8 caracteres.</small>
      </div>
      <fieldset className="field" style={{ border: 0, padding: 0, margin: 0 }}>
        <legend style={{ fontWeight: 600, fontSize: ".85rem", marginBottom: 6 }}>Tipo de cuenta</legend>
        <div className="role-pick">
          <label htmlFor="r1"><input type="radio" id="r1" name="rol" value="propietario" defaultChecked /><span>Propietario</span></label>
          <label htmlFor="r2"><input type="radio" id="r2" name="rol" value="proveedor" /><span>Proveedor</span></label>
        </div>
      </fieldset>
      {state.error && <p className="form-error" role="alert">{state.error}</p>}
      <button className="btn btn-primary btn-block" type="submit" disabled={pending}>
        {pending ? "Creando cuenta…" : "Crear cuenta"}
      </button>
    </form>
  );
}