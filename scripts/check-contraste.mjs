#!/usr/bin/env node
// Gate de contraste (A11Y-011, WCAG 1.4.3): los pares texto/fondo que usa la
// hoja se leen de los tokens de src/styles/tokens.css y deben dar ≥ 4.5:1.
// Nació de un defecto real: el botón primario daba 3.68:1 y la meta 4.49:1.
import fs from 'node:fs';

const css = fs.readFileSync('src/styles/tokens.css', 'utf8');
const token = (n) => {
  const m = css.match(new RegExp(`--${n}:\\s*(#[0-9a-fA-F]{6})`));
  if (!m) { console.error(`✗ check-contraste — no encontré --${n} en tokens.css`); process.exit(1); }
  return m[1];
};
const lum = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

// Pares que la hoja usa de verdad (texto sobre fondo). Añadir uno al introducir un color.
const PARES = [
  ['blanco sobre botón primario', '#ffffff', token('acento-oscuro')],
  ['blanco sobre botón primario (hover)', '#ffffff', token('acento-boton-hover')],
  ['tinta-3 (meta, fechas, pie) sobre papel', token('tinta-3'), token('papel')],
  ['tinta-3 sobre papel-2', token('tinta-3'), token('papel-2')],
  ['tinta-3 sobre blanco (tarjeta)', token('tinta-3'), '#ffffff'],
  ['tinta-2 sobre papel', token('tinta-2'), token('papel')],
  ['azul (enlaces) sobre papel', token('azul'), token('papel')],
  ['azul (enlaces) sobre blanco', token('azul'), '#ffffff'],
  ['acento-oscuro (eyebrow) sobre papel', token('acento-oscuro'), token('papel')],
  ['acento (etiqueta hero) sobre tinta', token('acento'), token('tinta')],
  ['papel sobre tinta (encabezado, pie)', token('papel'), token('tinta')],
  ['humo sobre tinta (pie)', token('humo'), token('tinta')],
  ['humo sobre tinta-0 (franja)', token('humo'), token('tinta-0')],
  ['papel sobre tinta-1 (menú)', token('papel'), token('tinta-1')],
  ['acento-claro sobre tinta-1 (menú)', token('acento-claro'), token('tinta-1')],
  ['legal del pie sobre tinta', token('humo-2'), token('tinta')]
];
const fallos = PARES.filter(([, a, b]) => ratio(a, b) < 4.5);
for (const [n, a, b] of PARES) console.log(`  ${ratio(a, b) >= 4.5 ? '·' : '✗'} ${n}: ${ratio(a, b).toFixed(2)}:1`);
if (fallos.length) { console.error(`✗ check-contraste — ${fallos.length} par(es) por debajo de 4.5:1`); process.exit(1); }
console.log(`✓ check-contraste — ${PARES.length} pares ≥ 4.5:1.`);
