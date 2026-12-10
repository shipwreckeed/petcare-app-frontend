import Link from "next/link";
import Logo from "@/components/Logo";

const propietario = [
  ["/login", "Iniciar sesión", "HU-01"], ["/registro", "Crear cuenta", "HU-01"], ["/inicio", "Inicio y categorías", "HU-02"],
  ["/resultados", "Resultados de búsqueda", "HU-02"], ["/proveedor/down-store", "Perfil del proveedor", "HU-03"],
  ["/proveedor/down-store", "Solicitud de reserva (botón Solicitar)", "HU-05"], ["/mis-solicitudes", "Mis solicitudes", "HU-07"],
  ["/mis-solicitudes", "Calificar servicio (botón Calificar)", "HU-08"],
];
const proveedor = [["/login", "Iniciar sesión", "HU-01"], ["/panel-proveedor", "Panel: solicitudes y servicios", "HU-04 · HU-06"]];

function Flujo({ items }: { items: string[][] }) {
  return (
    <ol className="flow">
      {items.map(([href, label, hu], i) => (
        <li key={i}><Link href={href}><span className="step num">{i + 1}</span><span>{label}</span><span className="hu">{hu}</span></Link></li>
      ))}
    </ol>
  );
}

export default function Hub() {
  return (
    <main className="wrap">
      <div className="hub-head">
        <Logo href="/login" />
        <span className="eyebrow">Prototipo de alta fidelidad · No funcional</span>
        <h1>Pantallas del MVP</h1>
        <p className="muted" style={{ maxWidth: "62ch" }}>Prototipo basado en los bocetos en papel y en las historias de usuario del ERS. Los botones solo navegan entre pantallas; no hay datos reales.</p>
        <div><Link className="btn btn-primary" href="/login">Empezar recorrido</Link></div>
      </div>
      <div className="hub-grid">
        <section className="card panel"><h2>Flujo del propietario</h2><Flujo items={propietario} /></section>
        <section className="card panel"><h2>Flujo del proveedor</h2><Flujo items={proveedor} /></section>
      </div>
      <p className="muted" style={{ fontSize: ".85rem" }}>Análisis y Diseño de Software · Corporación Universitaria Iberoamericana · 2026</p>
    </main>
  );
}
