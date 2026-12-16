type Region = { nombre: string };

/**
 * Nombres de las regiones de un club, ordenados, a partir del embed
 * `regiones(nombre)`. Acepta también un objeto suelto: es lo que devuelve la
 * base antes de la migración que permite varias regiones por club.
 */
export function nombresRegiones(regiones: unknown): string[] {
  if (!regiones) return [];
  const lista = (Array.isArray(regiones) ? regiones : [regiones]) as Region[];
  return lista.map((r) => r.nombre).sort((a, b) => a.localeCompare(b, "es"));
}
