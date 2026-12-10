"use client";
import { useActionState, useEffect, useState, useTransition } from "react";
import Modal from "./Modal";
import { eliminarServicioAction, guardarServicioAction } from "@/app/actions/proveedor";
import { cop } from "@/lib/format";
import type { FormState, Servicio } from "@/lib/types";

function ServicioForm({ servicio, onDone }: { servicio?: Servicio; onDone: () => void }) {
  const [state, action, pending] = useActionState<FormState, FormData>(guardarServicioAction, {});
  useEffect(() => { if (state.ok) onDone(); }, [state.ok, onDone]);
  return (
    <form action={action} style={{ display: "grid", gap: 16 }}>
      {servicio && <input type="hidden" name="id" value={servicio.id} />}
      <div className="field"><label htmlFor="sv-nombre">Nombre del servicio</label>
        <input className="input" id="sv-nombre" name="nombre" required defaultValue={servicio?.nombre} placeholder="Baño medicado" /></div>
      <div className="row-2">
        <div className="field"><label htmlFor="sv-precio">Precio (COP)</label>
          <input className="input num" id="sv-precio" name="precio" type="number" min={1} step={500} required defaultValue={servicio?.precio} placeholder="20000" /></div>
        <div className="field"><label htmlFor="sv-dur">Tiempo estimado</label>
          <input className="input" id="sv-dur" name="duracion" required defaultValue={servicio?.duracion} placeholder="45 min" /></div>
      </div>
      {state.error && <p className="form-error" role="alert">{state.error}</p>}
      <button type="submit" className="btn btn-primary btn-block" disabled={pending}>{pending ? "Guardando…" : "Guardar"}</button>
    </form>
  );
}

export default function ServiciosPanel({ servicios }: { servicios: Servicio[] }) {
  const [edit, setEdit] = useState<Servicio | "nuevo" | undefined>();
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const cerrar = () => setEdit(undefined);

  function eliminar(s: Servicio) {
    if (!confirm(`¿Eliminar "${s.nombre}"?`)) return;
    start(async () => {
      const r = await eliminarServicioAction(s.id);
      setError(r.error ?? "");
    });
  }

  return (
    <section id="servicios" className="card panel">
      <div className="section-head">
        <h2>Mis servicios</h2>
        <button type="button" className="btn btn-primary btn-sm" onClick={() => setEdit("nuevo")}>+ Agregar servicio</button>
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      {servicios.length === 0 ? (
        <div className="empty">Aún no tienes servicios. Agrega el primero para aparecer en las búsquedas.</div>
      ) : (
        <ul className="svc-list num">
          {servicios.map((s) => (
            <li key={s.id}>
              <div><strong>{s.nombre}</strong><p className="muted" style={{ fontSize: ".88rem" }}>{cop(s.precio)} · {s.duracion}</p></div>
              <div style={{ display: "flex", gap: 8 }}>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => setEdit(s)}>Editar</button>
                <button type="button" className="btn btn-ghost btn-sm" disabled={pending} onClick={() => eliminar(s)}>Eliminar</button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <Modal open={edit !== undefined} onClose={cerrar} title={edit === "nuevo" ? "Agregar servicio" : "Editar servicio"} titleId="svc-t">
        {edit !== undefined && <ServicioForm servicio={edit === "nuevo" ? undefined : edit} onDone={cerrar} />}
      </Modal>
    </section>
  );
}