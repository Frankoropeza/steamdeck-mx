// Feed RSS 2.0 de las guías. Sin dependencias: el XML se arma a mano desde la
// colección (misma fuente que el HTML, AI-009). Lo descubre <link rel="alternate">.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site, categorias } from '@/config/site';
import { urlAbsoluta } from '@/lib/seo';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async () => {
  const guias = (await getCollection('guias', (g) => !g.data.borrador)).sort(
    (a, b) => (b.data.updatedDate ?? b.data.pubDate).getTime() - (a.data.updatedDate ?? a.data.pubDate).getTime()
  );
  const items = guias
    .map((g) => {
      const url = urlAbsoluta(`/guias/${g.id}/`);
      const fecha = (g.data.updatedDate ?? g.data.pubDate).toUTCString();
      return `    <item>
      <title>${esc(g.data.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${fecha}</pubDate>
      <category>${esc(categorias[g.data.categoria].nombre)}</category>
      <description>${esc(g.data.description)}</description>
    </item>`;
    })
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(`Guías de ${site.name}`)}</title>
    <link>${site.url}/</link>
    <atom:link href="${urlAbsoluta('/rss.xml')}" rel="self" type="application/rss+xml" />
    <description>${esc(site.description)}</description>
    <language>${site.lang.toLowerCase()}</language>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
