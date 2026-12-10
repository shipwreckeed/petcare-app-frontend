export const cop = (n: number) => "$" + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
export const rating = (n: number) => n.toFixed(1).replace(".", ",");
export function iniciales(nombre: string) {
  const p = nombre.trim().split(/\s+/).filter(Boolean);
  if (p.length === 0) return "?";
  const txt = p.length === 1 ? p[0].slice(0, 2) : p[0][0] + p[p.length - 1][0];
  return txt.toUpperCase();
}