import Link from "next/link";
import Logo from "@/components/Logo";
import AuthBlobs from "@/components/AuthBlobs";

export const metadata = { title: "Iniciar sesión · PetCare" };

export default function LoginPage() {
  return (
    <main className="auth">
      <AuthBlobs />
      <section className="card auth-card" aria-labelledby="t">
        <Logo href="/login" />
        <div className="sub">
          <h1 id="t" style={{ fontSize: "1.4rem" }}>Iniciar sesión</h1>
          <p className="muted">Encuentra y reserva servicios para tu mascota.</p>
        </div>
        <div className="field"><label htmlFor="email">Correo electrónico</label><input className="input" id="email" type="email" placeholder="example@mail.com" /></div>
        <div className="field"><label htmlFor="pass">Contraseña</label><input className="input" id="pass" type="password" defaultValue="contraseña" /></div>
        {/* TODO(API): iniciarSesion() de services/auth.ts */}
        <Link className="btn btn-primary btn-block" href="/inicio">Ingresar</Link>
        <p className="muted" style={{ textAlign: "center", fontSize: ".9rem" }}>¿No tienes cuenta? <Link href="/registro"><strong>Regístrate</strong></Link></p>
        <p className="muted" style={{ textAlign: "center", fontSize: ".8rem" }}>Prototipo: <Link href="/panel-proveedor">entrar como proveedor</Link></p>
      </section>
    </main>
  );
}
