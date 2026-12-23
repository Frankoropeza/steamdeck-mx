import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { tablasDesplazables } from './src/lib/markdown.mjs';

// steamdeck.mx — sitio estático de guías. Publica GitHub Pages por Actions
// (ver .github/workflows/deploy.yml); el dominio lo reclama public/CNAME.
// Decisión CF-001: GitHub Pages (estático puro, sin lógica de servidor); el
// motivo y sus límites (cabeceras HTTP) están en README.md → «Decisiones».

const BASE = fileURLToPath(new URL('.', import.meta.url));

// lastmod veraz (SEO-010): la fecha del último commit del archivo fuente, nunca
// la del build. Sin git (tarball, CI superficial) la URL sale sin lastmod.
function fechasGit() {
  const mapa = new Map();
  try {
    const out = execFileSync('git', ['log', '--format=%x00%aI', '--name-only', '--', 'src/content', 'src/pages'], {
      cwd: BASE, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 16 * 1024 * 1024
    });
    for (const bloque of out.split('\0')) {
      const [fecha, ...archivos] = bloque.split('\n').map((l) => l.trim()).filter(Boolean);
      if (!fecha) continue;
      for (const a of archivos) if (!mapa.has(a)) mapa.set(a, fecha);
    }
  } catch { /* sin historial */ }
  return mapa;
}
const FECHAS = fechasGit();

/** Archivo fuente de una URL del sitemap: la guía .md o la página .astro. */
function fuenteDe(url) {
  const ruta = new URL(url).pathname.replace(/\/$/, '');
  if (ruta === '') return 'src/pages/index.astro';
  const guia = ruta.match(/^\/guias\/([^/]+)$/);
  if (guia) return `src/content/guias/${guia[1]}.md`;
  for (const c of [`src/pages${ruta}.astro`, `src/pages${ruta}/index.astro`]) if (existsSync(new URL(c, import.meta.url))) return c;
  return null;
}

/** Para una guía sin commit todavía: updatedDate o pubDate del frontmatter (dato editorial, no del build). */
function fechaFrontmatter(archivo) {
  try {
    const fm = readFileSync(new URL(archivo, import.meta.url), 'utf8').split('\n---')[0];
    const m = fm.match(/^updatedDate:\s*(\S+)/m) ?? fm.match(/^pubDate:\s*(\S+)/m);
    return m ? new Date(m[1].replace(/['"]/g, '')) : null;
  } catch { return null; }
}

function lastmodDe(url) {
  const archivo = fuenteDe(url);
  if (!archivo) return undefined;
  const git = FECHAS.get(archivo);
  if (git) return new Date(git);
  return archivo.endsWith('.md') ? fechaFrontmatter(archivo) ?? undefined : undefined;
}

export default defineConfig({
  site: 'https://steamdeck.mx',
  trailingSlash: 'always',
  build: {
    // Una sola hoja pequeña: va en línea (sin petición bloqueante) y la cubre
    // el hash de style-src que inyecta scripts/csp.mjs en el postbuild.
    inlineStylesheets: 'always'
  },
  markdown: {
    processor: satteri({ mdastPlugins: [tablasDesplazables()] })
  },
  integrations: [
    sitemap({
      filter: (page) => !new URL(page).pathname.startsWith('/404'),
      serialize: (item) => {
        const lastmod = lastmodDe(item.url);
        return lastmod ? { ...item, lastmod } : item;
      }
    })
  ]
});
