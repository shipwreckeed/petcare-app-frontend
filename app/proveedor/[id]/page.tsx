import Link from "next/link";
import { notFound } from "next/navigation";
import Topbar from "@/components/Topbar";
import Placeholder from "@/components/Placeholder";
import Stars from "@/components/Stars";
import MapSvg from "@/components/MapSvg";
import ProveedorActions from "@/components/ProveedorActions";
import { cop } from "@/lib/format";
import { getProveedor } from "@/services/proveedores";
import { getUsuarioActual } from "@/services/auth";

export default async function ProveedorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [p, usuario] = await Promise.all([getProveedor(id), getUsuarioActual()]);
  if (!p) notFound();

  return (
    <>
      <Topbar />
      <main className="wrap">
        <Link href="/resultados" className="muted" style={{ textDecoration: "none", fontSize: ".9rem" }}>← Volver a resultados</Link>

        <div className="profile">
          <section className="card panel" aria-labelledby="pname">
            <div className="profile-head">
              <span className="eyebrow">Perfil del proveedor</span>
              <div className="title"><h1 id="pname">{p.nombre}</h1><Stars value={p.rating} count={p.totalOpiniones} /></div>
              <p className="muted" style={{ fontSize: ".88rem" }}>{p.categoria} · Registrado el {p.registrado}</p>
            </div>
            <p>{p.descripcion}</p>

            <div className="contact">
              <Placeholder person label={`Foto de ${p.profesional}`} />
              <div>
                <p className="eyebrow" style={{ fontSize: ".7rem" }}>Profesional que atiende</p>
                <p style={{ fontWeight: 700 }}>{p.profesional}</p>
                <p className="muted num" style={{ fontSize: ".88rem" }}>{p.telefonos}</p>
              </div>
            </div>

            <dl className="facts">
              <dt>Dirección</dt><dd>{p.direccion}</dd>
              <dt>Horario</dt><dd>{p.horario}</dd>
              <dt>Correo</dt><dd>{p.correo}</dd>
            </dl>

            <div style={{ display: "grid", gap: 10 }}>
              <h2>Servicios</h2>
              <div className="card table-wrap">
                <table>
                  <thead><tr><th>Servicio</th><th>Precio</th><th>Tiempo estimado</th></tr></thead>
                  <tbody className="num">
                    {p.servicios.map((s) => <tr key={s.id}><td>{s.nombre}</td><td>{cop(s.precio)}</td><td>{s.duracion}</td></tr>)}
                  </tbody>
                </table>
              </div>
            </div>

            <ProveedorActions proveedor={p} puedeSolicitar={usuario?.rol === "propietario"} />
          </section>

          <aside className="card panel" aria-labelledby="ubic">
            <h2 id="ubic">Ubicación</h2>
            <MapSvg />
            <p className="muted" style={{ fontSize: ".85rem" }}>Mapa de referencia. El mapa interactivo queda fuera del MVP.</p>
          </aside>
        </div>

        <section className="card panel" aria-labelledby="ops">
          <h2 id="ops">Opiniones</h2>
          <div>
            {p.opiniones.map((o) => (
              <article className="review" key={o.id}>
                <header><strong>{o.autor}</strong><span className="stars">{"★".repeat(o.estrellas) + "☆".repeat(5 - o.estrellas)}</span><span className="muted" style={{ fontSize: ".82rem" }}>{o.fecha}</span></header>
                <p>{o.texto}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
