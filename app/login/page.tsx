import Link from "next/link";
import Logo from "@/components/Logo";
import AuthBlobs from "@/components/AuthBlobs";
import LoginForm from "@/components/LoginForm";
import ThemeToggle from "@/components/ThemeToggle";
export const metadata = { title: "Iniciar sesión · PetCare" };

export default function LoginPage() {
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
            Iniciar sesión
          </h1>
          <p className="muted">
            Encuentra y reserva servicios para tu mascota.
          </p>
        </div>
        <LoginForm />
        <p className="muted" style={{ textAlign: "center", fontSize: ".9rem" }}>
          ¿No tienes cuenta?{" "}
          <Link href="/registro" style={{ fontWeight: 700 }}>
            Regístrate
          </Link>
        </p>
      </section>
    </main>
  );
}
