import Link from "next/link";
import { redirect } from "next/navigation";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { logoutAction } from "@/app/actions/auth";
import { getUsuarioActual } from "@/services/auth";
import { iniciales } from "@/lib/format";

export default async function Topbar() {
  const usuario = await getUsuarioActual();
  if (!usuario) redirect("/login"); // cookie ausente o sesión vencida
  const prov = usuario.rol === "proveedor";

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
          <ThemeToggle />
          <a className="icon-btn" href="#" title="Ayuda" aria-label="Ayuda">?</a>
          <div className="user-menu">
            <button type="button" aria-haspopup="true" aria-label={`Menú de ${usuario.nombre}`} title={usuario.nombre}>
              <span className="avatar">{iniciales(usuario.nombre)}</span><span aria-hidden="true">▾</span>
            </button>
            <nav className="dropdown">
              {prov ? (
                <Link href="/panel-proveedor">Panel del proveedor</Link>
              ) : (
                <><Link href="/inicio">Inicio</Link><Link href="/mis-solicitudes">Mis solicitudes</Link></>
              )}
              <form action={logoutAction}><button type="submit">Cerrar sesión</button></form>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}