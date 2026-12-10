import Topbar from "@/components/Topbar";
import SolicitudesTable from "@/components/SolicitudesTable";
import { getSolicitudes } from "@/services/solicitudes";

export const metadata = { title: "Mis solicitudes · PetCare" };

export default async function MisSolicitudesPage() {
  const solicitudes = await getSolicitudes();
  return (
    <>
      <Topbar />
      <main className="wrap">
        <div className="notice" role="status">✓ Solicitud enviada correctamente</div>
        <h1>Mis solicitudes</h1>
        <SolicitudesTable solicitudes={solicitudes} />
      </main>
    </>
  );
}
