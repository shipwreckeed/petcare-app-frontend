"use client";
import { useState } from "react";
import Link from "next/link";
import Badge from "./Badge";
import Modal from "./Modal";
import type { Solicitud } from "@/lib/types";

export default function SolicitudesTable({ solicitudes }: { solicitudes: Solicitud[] }) {
  const [sel, setSel] = useState<Solicitud | null>(null);
  const [stars, setStars] = useState(4);

  return (
    <>
      <div className="card table-wrap">
        <table className="stack-table">
          <thead><tr><th>Fecha</th><th>Hora</th><th>Proveedor</th><th>Servicio</th><th>Estado</th><th></th></tr></thead>
          <tbody className="num">
            {solicitudes.map((s) => (
              <tr key={s.id}>
                <td data-label="Fecha">{s.fecha}</td><td data-label="Hora">{s.hora}</td><td data-label="Proveedor">{s.proveedor}</td>
                <td data-label="Servicio">{s.servicio}</td><td data-label="Estado"><Badge estado={s.estado} /></td>
                <td>
                  {s.estado === "Aceptada" && <button type="button" className="btn btn-ghost btn-sm" onClick={() => setSel(s)}>Calificar</button>}
                  {s.estado === "Rechazada" && <Link className="btn btn-ghost btn-sm" href="/resultados">Buscar otro servicio</Link>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={!!sel} onClose={() => setSel(null)} title="Calificar servicio" titleId="cal-t">
        {sel && <p className="muted" style={{ fontSize: ".9rem" }}>{sel.proveedor} · {sel.servicio} · {sel.fecha}</p>}
        <div className="rating-pick" aria-label={`${stars} de 5 estrellas`}>
          {[1, 2, 3, 4, 5].map((n) => (
            <span key={n} className={n <= stars ? "on" : ""} role="button" tabIndex={0} aria-label={`${n} estrellas`}
              onClick={() => setStars(n)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setStars(n)}>★</span>
          ))}
        </div>
        <div className="field">
          <label htmlFor="com">Comentario (opcional)</label>
          <textarea className="textarea" id="com" maxLength={250} defaultValue="Muy puntuales y Toby quedó feliz." />
          <small>Máximo 250 caracteres.</small>
        </div>
        {/* TODO(API): llamar a calificarSolicitud(sel.id, stars, comentario) */}
        <button type="button" className="btn btn-primary btn-block" onClick={() => setSel(null)}>Enviar calificación</button>
      </Modal>
    </>
  );
}
