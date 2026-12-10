import Link from "next/link";
import Topbar from "@/components/Topbar";
import Placeholder from "@/components/Placeholder";
import { getUsuarioActual } from "@/services/auth";
import { getCategorias } from "@/services/proveedores";

export const metadata = { title: "Inicio · PetCare" };
const [categorias, usuario] = await Promise.all([getCategorias(), getUsuarioActual()]);

export default async function InicioPage() {
  const categorias = await getCategorias();
  return (
    <>
      <Topbar />
      <main className="wrap">
        <section className="banner" aria-label="Destacados">
          <div className="text">
            <span className="eyebrow">Hola, {usuario?.nombre.split(" ")[0]}</span>
            <h1>¿Qué necesita tu mascota hoy?</h1>
            <p className="muted">Compara precios, horarios y opiniones de proveedores en Barranquilla y reserva sin llamar uno por uno.</p>
            <div><Link className="btn btn-primary" href="/resultados">Explorar servicios</Link></div>
            <div className="dots" aria-hidden="true"><span className="on" /><span /><span /></div>
          </div>
          <Placeholder label="Imagen destacada" />
        </section>

        <section style={{ display: "grid", gap: 16 }} aria-labelledby="cats">
          <h2 id="cats">Categorías</h2>
          <div className="grid-cards">
            {categorias.map((c) => (
              <Link key={c.nombre} className="card cat-card" href={`/resultados?cat=${encodeURIComponent(c.nombre)}`}>
                <Placeholder label={c.nombre} />
                <div className="body"><h3>{c.nombre}</h3><p className="muted" style={{ fontSize: ".88rem" }}>{c.descripcion}</p></div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
