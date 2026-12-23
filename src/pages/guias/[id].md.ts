// /guias/<id>.md (AI-007): la guía en Markdown, desde el mismo archivo que
// genera el HTML. Encabeza con título, descripción, fechas y canónica; cierra
// con «comprueba», fuentes y preguntas frecuentes, igual que la página.
import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { site, categorias } from '@/config/site';
import { urlAbsoluta } from '@/lib/seo';

export const getStaticPaths: GetStaticPaths = async () => {
  const guias = await getCollection('guias', (g) => !g.data.borrador);
  return guias.map((guia) => ({ params: { id: guia.id }, props: { guia } }));
};

export const GET: APIRoute = ({ props }) => {
  const { guia } = props as { guia: Awaited<ReturnType<typeof getCollection<'guias'>>>[number] };
  const d = guia.data;
  const f = (x: Date) => x.toISOString().slice(0, 10);
  const partes = [
    `# ${d.title}`,
    '',
    `> ${d.description}`,
    '',
    `- Sitio: ${site.name} · Tema: ${categorias[d.categoria].nombre}`,
    `- Canónica (HTML): ${urlAbsoluta(`/guias/${guia.id}/`)}`,
    `- Publicada: ${f(d.pubDate)}${d.updatedDate ? ` · Actualizada: ${f(d.updatedDate)}` : ''} · Revisada: ${f(d.revisado)}`,
    '',
    (guia.body ?? '').trim(),
    ''
  ];
  if (d.verificar.length) partes.push('## Antes de decidir, comprueba', '', ...d.verificar.map((v) => `- ${v}`), '');
  partes.push('## Fuentes', '', ...d.fuentes.map((s, i) => `${i + 1}. [${s.titulo}](${s.url})`), '');
  if (d.faqs.length) partes.push('## Preguntas frecuentes', '', ...d.faqs.flatMap((q) => [`### ${q.pregunta}`, '', q.respuesta, '']));
  partes.push(`---`, site.avisoMarcas, '');
  return new Response(partes.join('\n'), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
