"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="wrap">
      <div className="empty" style={{ display: "grid", gap: 12, justifyItems: "center" }}>
        <strong>No pudimos conectar con el servidor.</strong>
        <p>Verifica que el API esté encendido en el puerto 4000.</p>
        <button type="button" className="btn btn-primary" onClick={reset}>Reintentar</button>
      </div>
    </main>
  );
}