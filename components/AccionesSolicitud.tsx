"use client";
import { useState, useTransition } from "react";
import { responderAction } from "@/app/actions/proveedor";

export default function AccionesSolicitud({ id }: { id: string }) {
  const [pending, start] = useTransition();
  const [error, setError] = useState("");

  const responder = (estado: "Aceptada" | "Rechazada") =>
    start(async () => {
      const r = await responderAction(id, estado);
      setError(r.error ?? "");
    });

  return (
    <>
      <button type="button" className="btn btn-primary btn-sm" disabled={pending} onClick={() => responder("Aceptada")}>Aceptar</button>
      <button type="button" className="btn btn-ghost btn-sm" disabled={pending} onClick={() => responder("Rechazada")}>Rechazar</button>
      {error && <span className="form-error" role="alert">{error}</span>}
    </>
  );
}