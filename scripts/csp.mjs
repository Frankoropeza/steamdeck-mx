#!/usr/bin/env node
// Content-Security-Policy por <meta http-equiv> (SEC-001/002/003, ASTRO-011).
// GitHub Pages no permite cabeceras HTTP propias, así que la política va en el
// documento. Cada <style> inlinado por Astro se autoriza por su hash SHA-256:
// style-src sin 'unsafe-inline' (mejor que la referencia, que lo conserva).
// Lo que una meta no puede expresar (frame-ancestors, HSTS, X-Frame-Options)
// queda como excepción fechada en README.md → «Decisiones».
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';

const DIST = 'dist';
const hash = (s) => `'sha256-${createHash('sha256').update(s, 'utf8').digest('base64')}'`;

const paginas = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.html')) paginas.push(p);
  }
})(DIST);

let n = 0;
for (const p of paginas) {
  let html = fs.readFileSync(p, 'utf8');
  if (html.includes('http-equiv="Content-Security-Policy"')) continue;
  if (/<script\b(?![^>]*type="application\/ld\+json")[^>]*>/.test(html)) {
    console.error(`✗ csp — ${path.relative(DIST, p)}: hay un <script> ejecutable; esta política no lo contempla (ASTRO-010).`);
    process.exit(1);
  }
  if (/\sstyle="/.test(html) || /\son[a-z]+="/i.test(html)) {
    console.error(`✗ csp — ${path.relative(DIST, p)}: atributo style= u on*= en el HTML (COD).`);
    process.exit(1);
  }
  const hashes = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => hash(m[1]));
  const styleSrc = hashes.length ? `style-src ${[...new Set(hashes)].join(' ')}` : `style-src 'none'`;
  const politica = [
    `default-src 'none'`,
    `script-src 'none'`,
    styleSrc,
    `img-src 'self' data:`,
    `font-src 'self'`,
    `connect-src 'none'`,
    `manifest-src 'self'`,
    `base-uri 'none'`,
    `form-action 'none'`,
    `object-src 'none'`,
    `upgrade-insecure-requests`
  ].join('; ');
  html = html.replace('<meta charset="utf-8">', `<meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${politica}">`);
  fs.writeFileSync(p, html);
  n++;
}
console.log(`✓ csp — política inyectada en ${n} página(s), style-src por hash.`);
