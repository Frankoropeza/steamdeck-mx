#!/usr/bin/env node
// Gate del CÓDIGO publicado (dist/), reglas COD/SEC/SEO/AI del canon ejemplos.mx:
//   script    ningún <script> ejecutable ni atributo on* (ASTRO-010, COD-05)
//   estilo    ningún atributo style= (CSP sin unsafe-inline)
//   csp       la meta Content-Security-Policy está en toda página y cubre cada <style> por hash
//   social    og:image apunta a un PNG que existe en dist/ (SEO-008)
//   hreflang  es-MX + x-default en toda página indexable (I18N-004)
//   jsonld    un solo bloque, con @graph, parsea y todo @id referenciado existe (SEO-012, QA-006)
//   h         jerarquía de encabezados sin saltos (A11Y-004)
//   peso      presupuesto gzip por tipo de página (PERF-013, COD-10): HTML incluye el CSS inlinado
//   md        cada guía HTML tiene su .md hermano; existen /rss.xml, /llms.txt, /site.webmanifest (AI-006/007)
//   css       la hoja declara color-scheme, scrollbar-gutter, touch-action y prefers-reduced-motion (COD-13/14, FONT-008)
// Solo lee. Uso: node scripts/check-codigo.mjs [--todo]
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { createHash } from 'node:crypto';

const DIST = 'dist';
const TODO = process.argv.includes('--todo');
// KB gzip, HTML con su CSS en línea. Medido 2026-12-23: portada 5, índice 5, guía 7. Techo ≈ 3×.
const PRESUPUESTO = { portada: 16, indice: 16, guia: 24, pagina: 16 };
const tipoDe = (rel) => rel === 'index.html' ? 'portada' : rel === 'guias/index.html' ? 'indice' : rel.startsWith('guias/') ? 'guia' : 'pagina';

const paginas = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.html')) paginas.push(p);
  }
})(DIST);

const fallos = [];
const f = (rel, regla, msg) => fallos.push(`${regla.padEnd(8)} ${rel}: ${msg}`);
const pesos = [];

for (const p of paginas) {
  const html = fs.readFileSync(p, 'utf8');
  const rel = path.relative(DIST, p);
  const noindex = /<meta name="robots" content="noindex/.test(html);

  for (const m of html.matchAll(/<script\b([^>]*)>/g)) if (!/type="application\/ld\+json"/.test(m[1])) f(rel, 'script', `<script${m[1]}> ejecutable`);
  if (/\son[a-z]+="/i.test(html)) f(rel, 'script', 'atributo on*=');
  if (/\sstyle="/.test(html)) f(rel, 'estilo', 'atributo style=');

  const csp = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]*)"/)?.[1];
  if (!csp) f(rel, 'csp', 'sin meta Content-Security-Policy');
  else {
    if (/unsafe-inline|unsafe-eval/.test(csp)) f(rel, 'csp', 'unsafe-inline/unsafe-eval en la política');
    for (const m of html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)) {
      const h = `'sha256-${createHash('sha256').update(m[1], 'utf8').digest('base64')}'`;
      if (!csp.includes(h)) f(rel, 'csp', 'un <style> sin su hash en style-src');
    }
  }

  const og = html.match(/<meta property="og:image" content="([^"]*)"/)?.[1];
  if (!og) f(rel, 'social', 'sin og:image');
  else {
    const ruta = og.replace(/^https:\/\/steamdeck\.mx/, '');
    if (!ruta.startsWith('/og/') || !fs.existsSync(path.join(DIST, ruta))) f(rel, 'social', `og:image no existe en dist: ${ruta}`);
    if (!/<meta name="twitter:card" content="summary_large_image"/.test(html)) f(rel, 'social', 'sin twitter:card summary_large_image');
  }

  if (!noindex) {
    const canon = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
    for (const l of ['es-MX', 'x-default']) {
      const h = html.match(new RegExp(`<link rel="alternate" hreflang="${l}" href="([^"]*)"`))?.[1];
      if (!h) f(rel, 'hreflang', `sin hreflang ${l}`);
      else if (h !== canon) f(rel, 'hreflang', `hreflang ${l} ≠ canonical`);
    }
  }

  const bloques = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  if (bloques.length !== 1) f(rel, 'jsonld', `${bloques.length} bloques JSON-LD (se espera 1)`);
  for (const raw of bloques) {
    try {
      const data = JSON.parse(raw);
      const grafo = data['@graph'];
      if (!Array.isArray(grafo) || !grafo.length) { f(rel, 'jsonld', 'sin @graph'); continue; }
      const definidos = new Set(grafo.map((n) => n['@id']).filter(Boolean));
      const refs = [];
      const visitar = (n, raiz) => {
        if (Array.isArray(n)) return n.forEach((x) => visitar(x, false));
        if (!n || typeof n !== 'object') return;
        const k = Object.keys(n);
        if (typeof n['@id'] === 'string' && k.length === 1 && !raiz) refs.push(n['@id']);
        for (const key of k) if (key !== '@id') visitar(n[key], false);
      };
      grafo.forEach((n) => visitar(n, true));
      for (const r of new Set(refs)) if (!definidos.has(r)) f(rel, 'jsonld', `@id referenciado sin nodo: ${r}`);
      if (!noindex && !grafo.some((n) => n['@type'] === 'WebPage' || n['@type'] === 'CollectionPage')) f(rel, 'jsonld', 'sin nodo WebPage/CollectionPage');
    } catch (e) { f(rel, 'jsonld', `JSON-LD inválido: ${e.message}`); }
  }

  let nivel = 0;
  for (const m of html.matchAll(/<h([1-6])\b/g)) {
    const n = Number(m[1]);
    if (nivel && n > nivel + 1) f(rel, 'h', `salto de h${nivel} a h${n}`);
    nivel = n;
  }

  const kb = zlib.gzipSync(html).length / 1024;
  const tipo = tipoDe(rel);
  pesos.push([rel, kb]);
  if (kb > PRESUPUESTO[tipo]) f(rel, 'peso', `${kb.toFixed(1)} KB gzip > ${PRESUPUESTO[tipo]} KB (${tipo})`);

  if (tipo === 'guia') {
    const md = p.replace(/\/index\.html$/, '.md');
    if (!fs.existsSync(md)) f(rel, 'md', `falta ${path.relative(DIST, md)}`);
  }
}

for (const r of ['rss.xml', 'llms.txt', 'site.webmanifest', 'favicon-32.png', 'favicon-192.png', 'favicon-512.png', 'apple-touch-icon.png', 'robots.txt', 'sitemap-index.xml']) {
  if (!fs.existsSync(path.join(DIST, r))) f(r, 'md', 'no existe en dist/');
}
const sitemap = fs.existsSync(path.join(DIST, 'sitemap-0.xml')) ? fs.readFileSync(path.join(DIST, 'sitemap-0.xml'), 'utf8') : '';
const sinLastmod = [...sitemap.matchAll(/<url>(.*?)<\/url>/g)].filter((m) => !/<lastmod>/.test(m[1])).length;
if (sinLastmod) console.log(`  aviso: ${sinLastmod} URL(s) del sitemap sin <lastmod> (sin historial git para su fuente).`);

const css = [...paginas.map((p) => fs.readFileSync(p, 'utf8'))].map((h) => [...h.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join('\n')).join('\n');
for (const [regla, re] of [['color-scheme', /color-scheme:/], ['scrollbar-gutter', /scrollbar-gutter:\s*stable/], ['touch-action', /touch-action:\s*manipulation/], ['reduced-motion', /prefers-reduced-motion:\s*reduce/]]) {
  if (!re.test(css)) f('global.css', 'css', `falta ${regla}`);
}
if (/transition:\s*all\b/.test(css)) f('global.css', 'css', 'transition: all (enumerar propiedades)');

if (TODO) for (const [rel, kb] of pesos.sort((a, b) => b[1] - a[1])) console.log(`  ${kb.toFixed(1).padStart(5)} KB gzip  ${rel}`);
if (fallos.length) {
  console.error(`✗ check-codigo — ${fallos.length} fallo(s):`);
  for (const x of fallos) console.error(`  ${x}`);
  process.exit(1);
}
const max = Math.max(...pesos.map((x) => x[1]));
console.log(`✓ check-codigo — ${paginas.length} páginas: CSP por hash, JSON-LD en grafo, social, hreflang, jerarquía y peso (máx. ${max.toFixed(1)} KB gzip).`);
