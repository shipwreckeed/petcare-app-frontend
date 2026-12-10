import Link from "next/link";
import { redirect } from "next/navigation";
import Topbar from "@/components/Topbar";
import Badge from "@/components/Badge";
import AccionesSolicitud from "@/components/AccionesSolicitud";
import ServiciosPanel from "@/components/ServiciosPanel";
import { rating } from "@/lib/format";
import { getPanelProveedor } from "@/services/solicitudes";
import { getUsuarioActual } from "@/services/auth";

export const metadata = { title: "Panel del proveedor · PetCare" };

export default async function PanelProveedorPage() {
  const usuario = await getUsuarioActual();
  if (usuario?.rol !== "proveedor") redirect("/inicio");
  const d = await getPanelProveedor();

  return (
    <>
      <Topbar />
      <main className="wrap">
        <div className="dash">
          <nav className="card side" aria-label="Secciones del panel">
            <a className="on" href="#solicitudes">Solicitudes</a>
            <a href="#servicios">Mis servicios</a>
            <Link href={`/proveedor/${usuario.proveedorId}`}>Mi perfil</Link>
          </nav>

          <div style={{ display: "grid", gap: 24 }}>
            <div style={{ display: "grid", gap: 4 }}>
              <span className="eyebrow">{d.nombreNegocio}</span>
              <h1>Panel del proveedor</h1>
            </div>

            <div className="stats">
              <div className="card stat"><span className="muted">Pendientes</span><strong className="num">{d.pendientes}</strong></div>
              <div className="card stat"><span className="muted">Aceptadas</span><strong className="num">{d.aceptadasMes}</strong></div>
              <div className="card stat"><span className="muted">Valoración promedio</span><strong className="num">{d.valoracion > 0 ? `${rating(d.valoracion)} ★` : "Sin opiniones"}</strong></div>
            </div>

            <section id="solicitudes" style={{ display: "grid", gap: 12 }}>
              <h2>Solicitudes recibidas</h2>
              {d.solicitudes.length === 0 ? (
                <div className="empty">Todavía no has recibido solicitudes.</div>
              ) : (
                <div className="card table-wrap">
                  <table>
                    <thead><tr><th>Fecha</th><th>Hora</th><th>Cliente</th><th>Mascota</th><th>Servicio</th><th>Estado</th><th>Acciones</th></tr></thead>
                    <tbody className="num">
                      {d.solicitudes.map((s) => (
                        <tr key={s.id}>
                          <td>{s.fecha}</td><td>{s.hora}</td><td>{s.cliente}</td><td>{s.mascota}</td><td>{s.servicio}</td>
                          <td><Badge estado={s.estado} /></td>
                          {s.estado === "Pendiente"
                            ? <td className="actions"><AccionesSolicitud id={s.id} /></td>
                            : <td className="muted">—</td>}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            <ServiciosPanel servicios={d.servicios} />
          </div>
        </div>
      </main>
    </>
  );
}