import Link from "next/link";
import Topbar from "@/components/Topbar";
import Badge from "@/components/Badge";
import { cop, rating } from "@/lib/format";
import { getPanelProveedor } from "@/services/solicitudes";

export const metadata = { title: "Panel del proveedor · PetCare" };

export default async function PanelProveedorPage() {
  const d = await getPanelProveedor();
  return (
    <>
      <Topbar variant="proveedor" />
      <main className="wrap">
        <div className="dash">
          <nav className="card side" aria-label="Secciones del panel">
            <a className="on" href="#solicitudes">Solicitudes</a>
            <a href="#servicios">Mis servicios</a>
            <Link href="/proveedor/down-store">Mi perfil</Link>
          </nav>

          <div style={{ display: "grid", gap: 24 }}>
            <div style={{ display: "grid", gap: 4 }}>
              <span className="eyebrow">{d.nombreNegocio}</span>
              <h1>Panel del proveedor</h1>
            </div>

            <div className="stats">
              <div className="card stat"><span className="muted">Pendientes</span><strong className="num">{d.pendientes}</strong></div>
              <div className="card stat"><span className="muted">Aceptadas este mes</span><strong className="num">{d.aceptadasMes}</strong></div>
              <div className="card stat"><span className="muted">Valoración promedio</span><strong className="num">{rating(d.valoracion)} ★</strong></div>
            </div>

            <section id="solicitudes" style={{ display: "grid", gap: 12 }}>
              <h2>Solicitudes recibidas</h2>
              <div className="card table-wrap">
                <table>
                  <thead><tr><th>Fecha</th><th>Hora</th><th>Cliente</th><th>Mascota</th><th>Servicio</th><th>Estado</th><th>Acciones</th></tr></thead>
                  <tbody className="num">
                    {d.solicitudes.map((s) => (
                      <tr key={s.id}>
                        <td>{s.fecha}</td><td>{s.hora}</td><td>{s.cliente}</td><td>{s.mascota}</td><td>{s.servicio}</td><td><Badge estado={s.estado} /></td>
                        {s.estado === "Pendiente" ? (
                          <td className="actions"><button type="button" className="btn btn-primary btn-sm">Aceptar</button><button type="button" className="btn btn-ghost btn-sm">Rechazar</button></td>
                        ) : <td className="muted">—</td>}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section id="servicios" className="card panel">
              <div className="section-head"><h2>Mis servicios</h2><button type="button" className="btn btn-primary btn-sm">+ Agregar servicio</button></div>
              <ul className="svc-list num">
                {d.servicios.map((s) => (
                  <li key={s.id}>
                    <div><strong>{s.nombre}</strong><p className="muted" style={{ fontSize: ".88rem" }}>{cop(s.precio)} · {s.duracion}</p></div>
                    <div style={{ display: "flex", gap: 8 }}><button type="button" className="btn btn-ghost btn-sm">Editar</button><button type="button" className="btn btn-ghost btn-sm">Eliminar</button></div>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
