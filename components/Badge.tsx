import type { EstadoSolicitud } from "@/lib/types";

const cls: Record<EstadoSolicitud, string> = { Pendiente: "badge-wait", Aceptada: "badge-ok", Rechazada: "badge-no" };

export default function Badge({ estado }: { estado: EstadoSolicitud }) {
  return <span className={`badge ${cls[estado]}`}>{estado}</span>;
}
