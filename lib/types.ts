export type Categoria = "Veterinaria" | "Peluquería" | "Paseo" | "Cuidado temporal";
export type EstadoSolicitud = "Pendiente" | "Aceptada" | "Rechazada";

export interface CategoriaInfo { nombre: Categoria; descripcion: string }
export interface Servicio { id: string; nombre: string; precio: number; duracion: string }
export interface Opinion { id: string; autor: string; estrellas: number; fecha: string; texto: string }

export interface Proveedor {
  id: string;
  nombre: string;
  categoria: Categoria;
  rating: number;
  totalOpiniones: number;
  registrado: string;
  descripcion: string;
  profesional: string;
  telefonos: string;
  direccion: string;
  barrio: string;
  horario: string;
  correo: string;
  servicios: Servicio[];
  opiniones: Opinion[];
}

export interface ResultadoServicio {
  id: string;
  proveedorId: string;
  proveedor: string;
  rating: number;
  servicio: string;
  barrio: string;
  precio: number;
}

export interface Solicitud {
  id: string;
  fecha: string;
  hora: string;
  proveedor: string;
  servicio: string;
  estado: EstadoSolicitud;
}

export interface SolicitudRecibida {
  id: string;
  fecha: string;
  hora: string;
  cliente: string;
  mascota: string;
  servicio: string;
  estado: EstadoSolicitud;
}

export interface PanelProveedor {
  nombreNegocio: string;
  pendientes: number;
  aceptadasMes: number;
  valoracion: number;
  solicitudes: SolicitudRecibida[];
  servicios: Servicio[];
}

export interface BusquedaParams { q?: string; cat?: string }
