"use client";
import { useActionState } from "react";
import { loginAction } from "@/app/actions/auth";
import type { FormState } from "@/lib/types";

export default function LoginForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(loginAction, {});
  return (
    <form action={action} style={{ display: "grid", gap: 18 }}>
      <div className="field">
        <label htmlFor="email">Correo electrónico</label>
        <input className="input" id="email" name="email" type="email" required placeholder="example@mail.com" defaultValue={state.email} />
      </div>
      <div className="field">
        <label htmlFor="pass">Contraseña</label>
        <input className="input" id="pass" name="password" type="password" required />
      </div>
      {state.error && <p className="form-error" role="alert">{state.error}</p>}
      <button className="btn btn-primary btn-block" type="submit" disabled={pending}>
        {pending ? "Ingresando…" : "Ingresar"}
      </button>
    </form>
  );
}