import Link from "next/link";
import Logo from "./Logo";

export default function Topbar({ variant = "propietario", initials }: { variant?: "propietario" | "proveedor"; initials?: string }) {
  const prov = variant === "proveedor";
  return (
    <header className="topbar">
      <div className="wrap">
        <Logo href={prov ? "/panel-proveedor" : "/inicio"} />
        <form className="search" action="/resultados" role="search">
          <label htmlFor="q" hidden>Buscar</label>
          <input id="q" name="q" type="search" placeholder="Buscar servicios para tu mascota…" />
          <select id="cat" name="cat" aria-label="Categoría" defaultValue="">
            <option value="">Categoría</option>
            <option>Veterinaria</option>
            <option>Peluquería</option>
            <option>Paseo</option>
            <option>Cuidado temporal</option>
          </select>
        </form>
        <div className="top-actions">
          <a className="icon-btn" href="#" title="Ayuda" aria-label="Ayuda">?</a>
          <div className="user-menu">
            <button type="button" aria-haspopup="true" aria-label="Menú de usuario">
              <span className="avatar">{initials ?? (prov ? "ML" : "AB")}</span><span aria-hidden="true">▾</span>
            </button>
            <nav className="dropdown">
              {prov ? (
                <Link href="/panel-proveedor">Panel del proveedor</Link>
              ) : (
                <><Link href="/inicio">Inicio</Link><Link href="/mis-solicitudes">Mis solicitudes</Link></>
              )}
              <Link href="/login">Cerrar sesión</Link>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
