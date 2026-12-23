#!/usr/bin/env node
// Revisa dist/**/*.html: un <title> ≤ 60, una meta description ≤ 155, una canonical
// absoluta con barra final, un solo <h1>, títulos únicos entre páginas y
// coherencia con el sitemap (indexables dentro, noindex fuera).
import fs from 'node:fs';
import path from 'node:path';

const paginas = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.html')) paginas.push(p);
  }
})('dist');

const fallos = [];
const titulos = new Map();
const sitemap = fs.existsSync('dist/sitemap-0.xml') ? fs.readFileSync('dist/sitemap-0.xml', 'utf8') : '';
const attr = (tag, n) => tag.match(new RegExp(`\\s${n}="([^"]*)"`, 'i'))?.[1] ?? '';
for (const p of paginas) {
  const html = fs.readFileSync(p, 'utf8');
  const rel = path.relative('dist', p);
  const es404 = rel.startsWith('404');
  const title = (html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? '').trim();
  if (!title) fallos.push(`${rel}: sin <title>`);
  else if (title.length > 60) fallos.push(`${rel}: title de ${title.length} car. «${title}»`);
  if (title && !es404) {
    if (titulos.has(title)) fallos.push(`${rel}: title repetido con ${titulos.get(title)}`);
    titulos.set(title, rel);
  }
  const metas = [...html.matchAll(/<meta\b[^>]*>/g)].map((m) => m[0]);
  const desc = metas.filter((m) => /name="description"/i.test(m));
  if (desc.length !== 1) fallos.push(`${rel}: ${desc.length} meta description`);
  else {
    const c = attr(desc[0], 'content');
    if (c.length < 50 || c.length > 155) fallos.push(`${rel}: description de ${c.length} car.`);
  }
  const canon = [...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*>/g)];
  if (!es404) {
    if (canon.length !== 1) fallos.push(`${rel}: ${canon.length} canonical`);
    else {
      const href = attr(canon[0][0], 'href');
      if (!/^https:\/\/steamdeck\.mx\/.*\/$|^https:\/\/steamdeck\.mx\/$/.test(href)) fallos.push(`${rel}: canonical «${href}»`);
    }
  }
  const h1 = (html.match(/<h1\b/g) ?? []).length;
  if (h1 !== 1) fallos.push(`${rel}: ${h1} h1`);
  // QA-005: toda página indexable en el sitemap y ninguna noindex dentro.
  const noindex = /<meta name="robots" content="noindex/.test(html);
  const url = `https://steamdeck.mx/${rel.replace(/index\.html$/, '').replace(/404\.html$/, '404/')}`;
  if (!es404 && !noindex && !sitemap.includes(`<loc>${url}</loc>`)) fallos.push(`${rel}: indexable pero fuera del sitemap`);
  if ((es404 || noindex) && sitemap.includes(`<loc>${url}</loc>`)) fallos.push(`${rel}: noindex pero en el sitemap`);
}
if (fallos.length) {
  console.error(`✗ check-metas — ${fallos.length} problema(s):`);
  for (const f of fallos) console.error(`  ${f}`);
  process.exit(1);
}
console.log(`✓ check-metas — ${paginas.length} páginas: title, description, canonical y h1 en orden.`);
