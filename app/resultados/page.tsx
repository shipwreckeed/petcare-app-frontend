import Link from "next/link";
import Topbar from "@/components/Topbar";
import Placeholder from "@/components/Placeholder";
import Stars from "@/components/Stars";
import { cop } from "@/lib/format";
import { buscarServicios } from "@/services/proveedores";

export const metadata = { title: "Resultados · PetCare" };

export default async function ResultadosPage({ searchParams }: { searchParams: Promise<{ q?: string; cat?: string }> }) {
  const params = await searchParams;
  const resultados = await buscarServicios(params);
  return (
    <>
      <Topbar />
      <main className="wrap">
        <div style={{ display: "grid", gap: 6 }}>
          <span className="eyebrow">{params.cat || "Todas las categorías"}</span>
          <h1>{params.q ? `Resultados de búsqueda: “${params.q}”` : "Servicios disponibles"}</h1>
          <p className="muted">{resultados.length} servicios encontrados</p>
        </div>





        <div className="toolbar">
          <div className="filters">
            <div className="field"><label htmlFor="ubic">Ubicación</label>
              <select className="select" id="ubic"><option>Barranquilla – Todos los barrios</option><option>El Prado</option><option>Riomar</option><option>Alto Prado</option></select></div>
            <div className="field"><label htmlFor="cat2">Categoría</label>
              <select className="select" id="cat2"><option>Peluquería</option><option>Veterinaria</option><option>Paseo</option><option>Cuidado temporal</option></select></div>
          </div>
          <div className="field"><label htmlFor="orden">Ordenar por</label>
            <select className="select" id="orden"><option>Precio: menor a mayor</option><option>Precio: mayor a menor</option><option>Mejor calificados</option></select></div>
        </div>

        {resultados.length > 0 ? (
          <div className="grid-cards">
            {resultados.map((r) => (
              <Link key={r.id} className="card result-card" href={`/proveedor/${r.proveedorId}`}>
                <div className="store"><span>{r.proveedor}</span><Stars value={r.rating} compact /></div>
                <Placeholder label={r.servicio} />
                <div className="body">
                  <h3>{r.servicio}</h3>
                  <p className="muted" style={{ fontSize: ".85rem" }}>Barranquilla · {r.barrio}</p>
                  <p className="price num">{cop(r.precio)}</p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="empty">No hay servicios disponibles para esta búsqueda.</div>
        )}
      </main>
    </>
  );
}
