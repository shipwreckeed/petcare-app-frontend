import Link from "next/link";
import Logo from "@/components/Logo";
import AuthBlobs from "@/components/AuthBlobs";
import ThemeToggle from "@/components/ThemeToggle";
import RegistroForm from "@/components/RegistroForm";

export const metadata = { title: "Crear cuenta · PetCare" };

export default function RegistroPage() {
  return (
    <main className="auth">
      <div className="theme-float">
        <ThemeToggle />
      </div>
      <AuthBlobs />
      <section className="card auth-card" aria-labelledby="t">
        <Logo href="/login" />
        <div className="sub">
          <h1 id="t" style={{ fontSize: "1.4rem" }}>
            Crear cuenta
          </h1>
          <p className="muted">Regístrate como propietario o como proveedor.</p>
        </div>
        <RegistroForm />
        <p className="muted" style={{ textAlign: "center", fontSize: ".9rem" }}>
          ¿Ya tienes cuenta?{" "}
          <Link href="/login">
            <strong>Inicia sesión</strong>
          </Link>
        </p>
      </section>
    </main>
  );
}
