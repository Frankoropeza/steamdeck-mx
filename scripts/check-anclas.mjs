#!/usr/bin/env node
// ============================================================================
// scripts/check-anclas.mjs — Todo enlace visible lleva la palabra clave (CON-02).
// Recorre dist/**/*.html y revisa el texto visible de cada <a> y su nombre
// accesible declarado a mano (aria-label, title). Falla si el texto entero es
// relleno o si ABRE con una palabra prohibida. Las listas viven en src/lib/anclas.ts.
// Corre en postbuild. Solo lee; no modifica nada.
// Uso: node scripts/check-anclas.mjs [--todo]
// ============================================================================
import fs from 'node:fs';
import path from 'node:path';

const fuente = fs.readFileSync('src/lib/anclas.ts', 'utf8');
const lista = (nombre) => {
  const b = fuente.match(new RegExp(`${nombre} = \\[([\\s\\S]*?)\\] as const`));
  if (!b) { console.error(`✗ check-anclas — no encontré ${nombre} en src/lib/anclas.ts`); process.exit(1); }
  return new Set([...b[1].matchAll(/'([^']+)'/g)].map((m) => m[1]));
};
const INICIOS = lista('INICIOS_PROHIBIDOS');
const GENERICAS = lista('ANCLAS_GENERICAS');

const limpiar = (t) => t
  .replace(/<span class="sr-only"[^>]*>[\s\S]*?<\/span>/g, '')
  .replace(/<svg[\s\S]*?<\/svg>/g, '')
  .replace(/<(span|i|b|em)\b[^>]*aria-hidden="true"[^>]*>[\s\S]*?<\/\1>/g, '')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&[a-z]+;|&#\d+;/g, '')
  .toLocaleLowerCase('es-MX')
  .replace(/[→←›‹»«…:.!¡¿?"“”]/g, '')
  .replace(/\s+/g, ' ').trim();

const motivo = (t) => {
  if (GENERICAS.has(t)) return 'genérica';
  const primera = t.split(' ')[0];
  return INICIOS.has(primera) ? `abre con «${primera}»` : null;
};

const atributo = (tag, nombre) => {
  const m = tag.match(new RegExp(`\\s${nombre}="([^"]*)"`, 'i'));
  return m ? limpiar(m[1]) : '';
};

const fallos = [];
let enlaces = 0;
let nombres = 0;
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { walk(p); continue; }
    if (!e.name.endsWith('.html')) continue;
    const html = fs.readFileSync(p, 'utf8');
    for (const m of html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)) {
      enlaces++;
      const tag = m[1];
      for (const attr of ['aria-label', 'title']) {
        const valor = atributo(tag, attr);
        if (!valor) continue;
        nombres++;
        const mot = motivo(valor);
        if (mot) fallos.push({ pagina: path.relative('dist', p), texto: `${attr}="${valor}"`, mot });
      }
      const texto = limpiar(m[2]);
      const mot = texto && motivo(texto);
      if (mot) fallos.push({ pagina: path.relative('dist', p), texto, mot });
    }
  }
})('dist');

if (fallos.length) {
  console.error(`✗ check-anclas — ${fallos.length} enlace(s) sin palabra clave (regla CON-02):`);
  const porTexto = {};
  for (const f of fallos) porTexto[f.texto] = (porTexto[f.texto] ?? 0) + 1;
  const orden = Object.entries(porTexto).sort((a, b) => b[1] - a[1]);
  for (const [t, n] of (process.argv.includes('--todo') ? orden : orden.slice(0, 40))) console.error(`  «${t}» ×${n}`);
  process.exit(1);
}
console.log(`✓ check-anclas — ${enlaces} enlaces y ${nombres} nombres accesibles revisados.`);
