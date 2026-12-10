import { redirect } from "next/navigation";
import Topbar from "@/components/Topbar";
import SolicitudesTable from "@/components/SolicitudesTable";
import { getSolicitudes } from "@/services/solicitudes";
import { getUsuarioActual } from "@/services/auth";

export const metadata = { title: "Mis solicitudes · PetCare" };

export default async function MisSolicitudesPage({ searchParams }: { searchParams: Promise<{ enviada?: string }> }) {
  const usuario = await getUsuarioActual();
  if (usuario?.rol === "proveedor") redirect("/panel-proveedor");
  const [solicitudes, { enviada }] = await Promise.all([getSolicitudes(), searchParams]);
  return (
    <>
      <Topbar />
      <main className="wrap">
        {enviada && <div className="notice" role="status">✓ Solicitud enviada correctamente</div>}
        <h1>Mis solicitudes</h1>
        <SolicitudesTable solicitudes={solicitudes} />
      </main>
    </>
  );
}