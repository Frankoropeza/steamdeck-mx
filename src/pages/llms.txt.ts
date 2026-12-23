// /llms.txt (AI-006): qué es el sitio y qué recursos tiene, generado de la
// misma colección que el HTML. Cada guía enlaza su versión Markdown (AI-007).
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site, categorias } from '@/config/site';
import { urlAbsoluta } from '@/lib/seo';

export const GET: APIRoute = async () => {
  const guias = (await getCollection('guias', (g) => !g.data.borrador)).sort((a, b) => a.data.orden - b.data.orden);
  const porCategoria = Object.entries(categorias)
    .map(([clave, c]) => {
      const lista = guias.filter((g) => g.data.categoria === clave);
      if (!lista.length) return '';
      const lineas = lista.map((g) => `- [${g.data.title}](${urlAbsoluta(`/guias/${g.id}.md`)}): ${g.data.description} Revisada el ${g.data.revisado.toISOString().slice(0, 10)}.`);
      return `## ${c.nombre}\n${c.descripcion}\n\n${lineas.join('\n')}`;
    })
    .filter(Boolean)
    .join('\n\n');

  const texto = `# ${site.name} — ${site.tagline}

> ${site.description}

Idioma: español (es-MX). País: México. Sitio editorial independiente: ${site.avisoMarcas}
Sin afiliados ni reseñas patrocinadas. Cada guía declara fuentes oficiales, fecha de revisión y qué datos debe comprobar el lector por su cuenta.

## Para agentes (empieza aquí)
- Cada guía existe en HTML (/guias/<id>/) y en Markdown (/guias/<id>.md) generados de la misma fuente; el Markdown es la versión para contexto.
- [Feed RSS de las guías](${urlAbsoluta('/rss.xml')})
- [Mapa del sitio](${urlAbsoluta('/sitemap-index.xml')})
- [Acerca del sitio e independencia editorial](${urlAbsoluta('/acerca/')})

${porCategoria}
`;
  return new Response(texto, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
