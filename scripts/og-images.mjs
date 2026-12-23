#!/usr/bin/env node
// Imagen social por página (SEO-008). Lee dist/**/*.html, toma og:title y la ruta
// de og:image y genera el PNG 1200×630 con sharp (SVG → PNG) en dist/og/.
// Una imagen distinta por página, generada del mismo título que ve el lector:
// nada que mantener a mano. Corre en postbuild antes de los gates.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const DIST = 'dist';
const ANCHO = 1200, ALTO = 630;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const decodificar = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

/** Parte el título en líneas de ≤ max caracteres, sin cortar palabras. */
function lineas(texto, max, maxLineas) {
  const out = [];
  let actual = '';
  for (const palabra of texto.split(/\s+/)) {
    if ((actual + ' ' + palabra).trim().length > max && actual) { out.push(actual); actual = palabra; }
    else actual = (actual + ' ' + palabra).trim();
  }
  if (actual) out.push(actual);
  if (out.length > maxLineas) { out.length = maxLineas; out[maxLineas - 1] = out[maxLineas - 1].replace(/\s+\S*$/, '') + '…'; }
  return out;
}

function svg(titulo, pie) {
  const sinMarca = titulo.replace(/\s*\|\s*steamdeck\.mx\s*$/i, '');
  const grande = sinMarca.length <= 60;
  const tam = grande ? 66 : 54;
  const ls = lineas(sinMarca, grande ? 28 : 34, 4);
  const alto = tam * 1.15;
  const y0 = 250 - ((ls.length - 1) * alto) / 2;
  const texto = ls.map((l, i) => `<text x="80" y="${(y0 + i * alto).toFixed(1)}" font-family="Helvetica Neue, Helvetica, Arial, 'DejaVu Sans', sans-serif" font-size="${tam}" font-weight="700" fill="#ffffff">${esc(l)}</text>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${ANCHO}" height="${ALTO}" viewBox="0 0 ${ANCHO} ${ALTO}">
  <rect width="${ANCHO}" height="${ALTO}" fill="#14161c"/>
  <rect x="80" y="112" width="72" height="8" rx="4" fill="#e4572e"/>
  <g>${texto}</g>
  <g transform="translate(80 520)">
    <rect width="48" height="48" rx="11" fill="#262a33"/>
    <rect x="7.5" y="15" width="33" height="18" rx="6" fill="none" stroke="#f6f4ef" stroke-width="2.3"/>
    <circle cx="15.75" cy="24" r="3" fill="#e4572e"/><circle cx="32.25" cy="24" r="3" fill="#e4572e"/>
    <rect x="21" y="22.5" width="6" height="3" rx="1.5" fill="#f6f4ef"/>
  </g>
  <text x="144" y="553" font-family="Helvetica Neue, Helvetica, Arial, 'DejaVu Sans', sans-serif" font-size="30" font-weight="700" fill="#f6f4ef">steamdeck.mx</text>
  <text x="372" y="553" font-family="Helvetica Neue, Helvetica, Arial, 'DejaVu Sans', sans-serif" font-size="26" fill="#c9ccd6">${esc(pie)}</text>
</svg>`;
}

const paginas = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.html')) paginas.push(p);
  }
})(DIST);

fs.mkdirSync(path.join(DIST, 'og'), { recursive: true });
let n = 0;
const hechas = new Set();
for (const p of paginas) {
  const html = fs.readFileSync(p, 'utf8');
  const titulo = decodificar(html.match(/<meta property="og:title" content="([^"]*)"/)?.[1] ?? '');
  const imagen = html.match(/<meta property="og:image" content="[^"]*?(\/og\/[^"]+\.png)"/)?.[1];
  if (!titulo || !imagen || hechas.has(imagen)) continue;
  hechas.add(imagen);
  const png = await sharp(Buffer.from(svg(titulo, 'Guías de Steam Deck en español'))).png({ compressionLevel: 9, palette: true }).toBuffer();
  fs.writeFileSync(path.join(DIST, imagen), png);
  n++;
}
console.log(`✓ og-images — ${n} imagen(es) sociales en dist/og/`);
