import Link from "next/link";
import Logo from "@/components/Logo";
import AuthBlobs from "@/components/AuthBlobs";

export const metadata = { title: "Crear cuenta · PetCare" };

export default function RegistroPage() {
  return (
    <main className="auth">
      <AuthBlobs />
      <section className="card auth-card" aria-labelledby="t">
        <Logo href="/login" />
        <div className="sub">
          <h1 id="t" style={{ fontSize: "1.4rem" }}>Crear cuenta</h1>
          <p className="muted">Regístrate como propietario o como proveedor.</p>
        </div>
        <div className="field"><label htmlFor="nombre">Nombre completo</label><input className="input" id="nombre" type="text" placeholder="Andrea Bermúdez" /></div>
        <div className="field"><label htmlFor="email">Correo electrónico</label><input className="input" id="email" type="email" placeholder="example@mail.com" /></div>
        <div className="field"><label htmlFor="pass">Contraseña</label><input className="input" id="pass" type="password" placeholder="••••••••" /><small>Mínimo 8 caracteres.</small></div>
        <fieldset className="field" style={{ border: 0, padding: 0, margin: 0 }}>
          <legend style={{ fontWeight: 600, fontSize: ".85rem", marginBottom: 6 }}>Tipo de cuenta</legend>
          <div className="role-pick">
            <label htmlFor="r1"><input type="radio" id="r1" name="rol" defaultChecked /><span>Propietario</span></label>
            <label htmlFor="r2"><input type="radio" id="r2" name="rol" /><span>Proveedor</span></label>
          </div>
        </fieldset>
        {/* TODO(API): registrar() de services/auth.ts */}
        <Link className="btn btn-primary btn-block" href="/login">Crear cuenta</Link>
        <p className="muted" style={{ textAlign: "center", fontSize: ".9rem" }}>¿Ya tienes cuenta? <Link href="/login"><strong>Inicia sesión</strong></Link></p>
      </section>
    </main>
  );
}
