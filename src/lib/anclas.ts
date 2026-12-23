// ============================================================================
// src/lib/anclas.ts — El texto de TODO enlace es la palabra clave del destino.
// ----------------------------------------------------------------------------
// Regla CON-02 (regla general de la flota OrigenLab, 2026-11-30): ningún enlace
// ni botón lleva texto genérico. El ancla ES la palabra clave del destino.
// Prohibido abrir un ancla con verbo o relleno («Ver», «Ir», «Leer», «Clic»…).
// Única excepción: acciones de contacto que nombran canal y propósito.
// El build lo vigila: scripts/check-anclas.mjs lee estas dos listas y falla
// si un enlace visible del HTML las incumple.
// Copia fiel de la referencia canónica: ORIGENLAB-ASTRO/src/lib/anclas.ts.
// ============================================================================

/** Palabras con las que NINGÚN ancla puede empezar (comparación sin mayúsculas). */
export const INICIOS_PROHIBIDOS = [
  'ver', 'ir', 'ficha', 'leer', 'lee', 'clic', 'click', 'haz', 'aquí', 'aqui', 'más', 'mas',
  'conoce', 'descubre', 'explora', 'explorar', 'entra', 'entrar', 'accede', 'visita',
  'mira', 'consulta', 'continuar', 'continúa', 'sigue', 'abrir', 'abre', 'saber', 'echa',
] as const;

/** Anclas genéricas completas (cuando el texto entero es relleno). */
export const ANCLAS_GENERICAS = [
  'más información', 'mas informacion', 'detalles', 'todo', 'todos', 'aquí', 'aqui',
  'este enlace', 'esta página', 'esta pagina', 'enlace', 'link', 'página', 'pagina',
  'siguiente', 'anterior', 'inicio rápido',
] as const;

/** Palabra clave de un título: el tramo antes de « · », « — », « | » o «: ». */
export function keywordDe(titulo: string): string {
  return titulo.split(/\s+[·—|]\s+|:\s+/)[0].trim();
}

/** Ancla de un destino: su palabra clave, sin verbo delante. */
export function anclaDe(titulo: string): string {
  return keywordDe(titulo);
}

/** Normaliza un texto visible para compararlo con las listas. */
export function normalizarAncla(texto: string): string {
  return texto.toLocaleLowerCase('es-MX').replace(/[→←›‹»«…:.!¡¿?"“”]/g, '').replace(/\s+/g, ' ').trim();
}

/** ¿El ancla es genérica o abre con una palabra prohibida? Devuelve el motivo o null. */
export function motivoAnclaGenerica(texto: string): string | null {
  const t = normalizarAncla(texto);
  if (!t) return null;
  if ((ANCLAS_GENERICAS as readonly string[]).includes(t)) return `«${t}» es genérico`;
  const primera = t.split(' ')[0];
  if ((INICIOS_PROHIBIDOS as readonly string[]).includes(primera)) return `abre con «${primera}»`;
  return null;
}
