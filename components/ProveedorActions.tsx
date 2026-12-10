"use client";
import { useActionState, useState } from "react";
import Modal from "./Modal";
import { crearSolicitudAction } from "@/app/actions/solicitudes";
import { cop } from "@/lib/format";
import type { FormState, Proveedor } from "@/lib/types";

const HORAS = Array.from({ length: 19 }, (_, i) => {
  const min = 8 * 60 + i * 30;
  return `${String(Math.floor(min / 60)).padStart(2, "0")}:${min % 60 ? "30" : "00"}`;
});
const hoyLocal = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);

function SolicitudForm({ proveedor }: { proveedor: Proveedor }) {
  const [state, action, pending] = useActionState<FormState, FormData>(crearSolicitudAction, {});
  return (
    <form action={action} style={{ display: "grid", gap: 16 }}>
      <p className="muted" style={{ fontSize: ".9rem" }}>{proveedor.nombre} · {proveedor.profesional}</p>
      <input type="hidden" name="proveedorId" value={proveedor.id} />
      <div className="field">
        <label htmlFor="svc">Servicio</label>
        <select className="select" id="svc" name="servicioId" required>
          {proveedor.servicios.map((s) => <option key={s.id} value={s.id}>{s.nombre} – {cop(s.precio)}</option>)}
        </select>
      </div>
      <div className="row-2">
        <div className="field"><label htmlFor="fecha">Fecha</label><input className="input num" id="fecha" name="fecha" type="date" min={hoyLocal()} required /></div>
        <div className="field"><label htmlFor="hora">Hora</label>
          <select className="select num" id="hora" name="hora" required>{HORAS.map((h) => <option key={h}>{h}</option>)}</select></div>
      </div>
      <small className="muted">Tu solicitud queda pendiente hasta que el proveedor la acepte.</small>
      <div className="field"><label htmlFor="mascota">Nombre de la mascota</label><input className="input" id="mascota" name="mascota" type="text" required /></div>
      <div className="field"><label htmlFor="msg">Mensaje (opcional)</label><textarea className="textarea" id="msg" name="mensaje" maxLength={250} placeholder="Ej.: es nervioso con el secador" /></div>
      {state.error && <p className="form-error" role="alert">{state.error}</p>}
      <button type="submit" className="btn btn-primary btn-block" disabled={pending}>{pending ? "Enviando…" : "Enviar"}</button>
    </form>
  );
}

export default function ProveedorActions({ proveedor, puedeSolicitar }: { proveedor: Proveedor; puedeSolicitar: boolean }) {
  const [open, setOpen] = useState(false);
  if (!puedeSolicitar) return null;
  if (proveedor.servicios.length === 0) return <p className="muted">Este proveedor aún no tiene servicios disponibles.</p>;
  return (
    <>
      <div><button type="button" className="btn btn-primary" onClick={() => setOpen(true)}>Solicitar</button></div>
      <Modal open={open} onClose={() => setOpen(false)} title="Solicitud" titleId="sol-t">
        <SolicitudForm proveedor={proveedor} />
      </Modal>
    </>
  );
}