// Cuando conectes el API Gateway:
//   export const API_URL = process.env.API_GATEWAY_URL!;
//   export async function api<T>(path: string, init?: RequestInit): Promise<T> {
//     const res = await fetch(`${API_URL}${path}`, init);
//     if (!res.ok) throw new Error(`Error ${res.status}`);
//     return res.json();
//   }
export {};
