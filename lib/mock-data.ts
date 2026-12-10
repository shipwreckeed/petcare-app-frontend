import type { CategoriaInfo, PanelProveedor, Proveedor, ResultadoServicio, Solicitud } from "./types";

export const categorias: CategoriaInfo[] = [
  { nombre: "Veterinaria", descripcion: "Consultas, vacunas y controles" },
  { nombre: "Peluquería", descripcion: "Baño, corte y uñas" },
  { nombre: "Paseo", descripcion: "Paseadores por horas o paquetes" },
  { nombre: "Cuidado temporal", descripcion: "Guardería y hospedaje" },
];

export const resultados: ResultadoServicio[] = [
  { id: "s1", proveedorId: "fank-store", proveedor: "Fank Store", rating: 4.0, servicio: "Corte de uñas", barrio: "Alto Prado", precio: 15000 },
  { id: "s2", proveedorId: "can-glamour", proveedor: "Can Glamour", rating: 3.4, servicio: "Baño básico", barrio: "Las Delicias", precio: 18000 },
  { id: "s3", proveedorId: "down-store", proveedor: "Down Store", rating: 3.0, servicio: "Baño medicado", barrio: "Riomar", precio: 20000 },
  { id: "s4", proveedorId: "pet-store", proveedor: "Pet Store", rating: 4.5, servicio: "Baño y corte", barrio: "El Prado", precio: 23000 },
  { id: "s5", proveedorId: "peludos-co", proveedor: "Peludos & Co.", rating: 4.2, servicio: "Deslanado", barrio: "Boston", precio: 38000 },
  { id: "s6", proveedorId: "huellitas-spa", proveedor: "Huellitas Spa", rating: 4.8, servicio: "Baño completo raza grande", barrio: "Villa Country", precio: 45000 },
];

const downStore: Proveedor = {
  id: "down-store",
  nombre: "Down Store",
  categoria: "Peluquería",
  rating: 3.0,
  totalOpiniones: 12,
  registrado: "28/02/2026",
  descripcion: "Peluquería canina y felina con más de 5 años en el barrio Riomar. Atendemos con cita previa y usamos productos hipoalergénicos.",
  profesional: "Margarita López",
  telefonos: "+57 315 839 2215 · 601 555 2348",
  direccion: "Cra. 51B #79-120, Riomar, Barranquilla",
  barrio: "Riomar",
  horario: "Lun–Sáb 8:00–18:00 · Dom 9:00–13:00",
  correo: "No especificado",
  servicios: [
    { id: "v1", nombre: "Baño medicado", precio: 20000, duracion: "45 min" },
    { id: "v2", nombre: "Baño y corte", precio: 35000, duracion: "1 h 30 min" },
    { id: "v3", nombre: "Corte de uñas", precio: 10000, duracion: "15 min" },
  ],
  opiniones: [
    { id: "o1", autor: "Laura P.", estrellas: 4, fecha: "30/10/2026", texto: "Buen baño y trato amable. La espera fue de 15 minutos más de lo que dijeron." },
    { id: "o2", autor: "Carlos M.", estrellas: 2, fecha: "18/10/2026", texto: "Me atendieron tarde aunque tenía cita." },
    { id: "o3", autor: "Daniela R.", estrellas: 3, fecha: "02/10/2026", texto: "El lugar es limpio y Margarita conoce bien a los perros nerviosos." },
  ],
};

// Los demás proveedores reutilizan los datos de Down Store (solo ejemplo).
export const proveedores: Proveedor[] = [
  downStore,
  ...resultados
    .filter((r) => r.proveedorId !== "down-store")
    .map((r): Proveedor => ({
      ...downStore,
      id: r.proveedorId,
      nombre: r.proveedor,
      rating: r.rating,
      barrio: r.barrio,
      servicios: [{ id: `${r.id}-a`, nombre: r.servicio, precio: r.precio, duracion: "45 min" }],
    })),
];

export const solicitudes: Solicitud[] = [
  { id: "r1", fecha: "15/11/2026", hora: "14:20", proveedor: "Down Store", servicio: "Baño medicado", estado: "Pendiente" },
  { id: "r2", fecha: "28/10/2026", hora: "10:00", proveedor: "Huellitas Spa", servicio: "Baño completo", estado: "Aceptada" },
  { id: "r3", fecha: "20/10/2026", hora: "17:30", proveedor: "Clínica Vet Norte", servicio: "Consulta general", estado: "Rechazada" },
];

export const panelProveedor: PanelProveedor = {
  nombreNegocio: "Down Store",
  pendientes: 3,
  aceptadasMes: 18,
  valoracion: 3.0,
  solicitudes: [
    { id: "p1", fecha: "15/11/2026", hora: "14:20", cliente: "Andrea Bermúdez", mascota: "Toby", servicio: "Baño medicado", estado: "Pendiente" },
    { id: "p2", fecha: "16/11/2026", hora: "09:00", cliente: "Julián Ortega", mascota: "Luna", servicio: "Baño y corte", estado: "Pendiente" },
    { id: "p3", fecha: "12/11/2026", hora: "11:30", cliente: "Sofía Herrera", mascota: "Max", servicio: "Corte de uñas", estado: "Aceptada" },
    { id: "p4", fecha: "10/11/2026", hora: "17:00", cliente: "Mateo Ríos", mascota: "Kira", servicio: "Baño medicado", estado: "Rechazada" },
  ],
  servicios: downStore.servicios,
};
