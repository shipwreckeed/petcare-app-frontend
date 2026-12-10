"use client";
import { useState } from "react";
import Link from "next/link";
import Modal from "./Modal";
import { cop } from "@/lib/format";
import type { Proveedor } from "@/lib/types";

export default function ProveedorActions({ proveedor }: { proveedor: Proveedor }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div><button type="button" className="btn btn-primary" onClick={() => setOpen(true)}>Solicitar</button></div>
      <Modal open={open} onClose={() => setOpen(false)} title="Solicitud" titleId="sol-t">
        <p className="muted" style={{ fontSize: ".9rem" }}>{proveedor.nombre} · {proveedor.profesional}</p>
        <div className="field">
          <label htmlFor="svc">Servicio</label>
          <select className="select" id="svc">
            {proveedor.servicios.map((s) => <option key={s.id} value={s.id}>{s.nombre} – {cop(s.precio)}</option>)}
          </select>
        </div>
        <div className="row-2">
          <div className="field"><label htmlFor="fecha">Fecha</label><input className="input num" id="fecha" type="text" defaultValue="15/11/2026" /></div>
          <div className="field"><label htmlFor="hora">Hora</label>
            <select className="select num" id="hora"><option>14:20</option><option>15:00</option><option>16:30</option></select></div>
        </div>
        <small className="muted">Solo se muestran horarios disponibles. El sábado 14/11 está lleno.</small>
        <div className="field"><label htmlFor="mascota">Nombre de la mascota</label><input className="input" id="mascota" type="text" defaultValue="Toby" /></div>
        <div className="field"><label htmlFor="msg">Mensaje (opcional)</label><textarea className="textarea" id="msg" placeholder="Ej.: es nervioso con el secador" /></div>
        {/* TODO(API): llamar a crearSolicitud() antes de navegar */}
        <Link className="btn btn-primary btn-block" href="/mis-solicitudes">Enviar</Link>
      </Modal>
    </>
  );
}
