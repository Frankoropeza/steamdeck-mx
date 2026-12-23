// SEO del sitio: metas ajustadas a SERP y un solo grafo JSON-LD por página.
// Regla dura: cero aggregateRating, cero reseñas, cero datos que no estén en el contenido.
// Un bloque, un @graph, nodos enlazados por @id (SEO-012): Organization y WebSite
// son los mismos en todas las páginas; WebPage/CollectionPage, BreadcrumbList,
// Article y FAQPage llevan el @id de la URL de la página.
import { site } from '@/config/site';

export const TITLE_MAX = 60;
export const DESC_MAX = 155;

const cutAtWord = (texto: string, max: number) => {
  if (texto.length <= max) return texto;
  const corte = texto.slice(0, max + 1).replace(/\s+\S*$/, '');
  return corte.replace(/[\s,;:|\-–—]+$/, '');
};

/** Quita segmentos finales separados por « | » hasta caber; si aún no cabe, corta en palabra. */
export function fitTitle(title: string, max = TITLE_MAX): string {
  if (title.length <= max) return title;
  const partes = title.split(' | ');
  while (partes.length > 1 && partes.join(' | ').length > max) partes.pop();
  return cutAtWord(partes.join(' | '), max);
}

/** Prefiere cortar al final de una oración; si no, en palabra y con puntos suspensivos. */
export function fitDescription(desc: string, max = DESC_MAX): string {
  if (desc.length <= max) return desc;
  const ventana = desc.slice(0, max + 1);
  const finOracion = Math.max(ventana.lastIndexOf('. '), ventana.lastIndexOf('.'));
  if (finOracion >= 90 && finOracion < max) return desc.slice(0, finOracion + 1);
  return cutAtWord(desc, max - 1) + '…';
}

export const urlAbsoluta = (path: string) => new URL(path, site.url).href;

/** Nombre del PNG social de una ruta: «/» → inicio, «/guias/x/» → guias-x. */
export const slugOg = (path: string) => path.replace(/^\/|\/$/g, '').replace(/\//g, '-') || 'inicio';

export type Miga = { nombre: string; href: string };
export type Faq = { pregunta: string; respuesta: string };
export type TipoPagina = 'inicio' | 'coleccion' | 'articulo' | 'pagina';

export interface ArticuloMeta {
  publicado: Date;
  actualizado?: Date;
  seccion: string;
  keywords?: readonly string[];
}

export interface DatosGrafo {
  tipo: TipoPagina;
  path: string;
  titulo: string;
  descripcion: string;
  /** URL absoluta de la imagen social (existe en dist/, la genera scripts/og-images.mjs). */
  imagen: string;
  migas?: readonly Miga[];
  articulo?: ArticuloMeta;
  faqs?: readonly Faq[];
}

const ID = {
  organizacion: `${site.url}/#organization`,
  logo: `${site.url}/#logo`,
  sitio: `${site.url}/#website`
} as const;

const fecha = (d: Date) => d.toISOString().slice(0, 10);

/** Un solo grafo por página. Todo @id referenciado se define en el mismo bloque. */
export function grafo(d: DatosGrafo) {
  const url = urlAbsoluta(d.path);
  const idPagina = `${url}#webpage`;
  const nodos: Array<Record<string, unknown>> = [
    {
      '@type': 'Organization',
      '@id': ID.organizacion,
      name: site.editor,
      url: site.url,
      logo: { '@type': 'ImageObject', '@id': ID.logo, url: urlAbsoluta('/favicon-512.png'), width: 512, height: 512 }
    },
    {
      '@type': 'WebSite',
      '@id': ID.sitio,
      name: site.name,
      url: site.url,
      inLanguage: site.lang,
      description: site.description,
      publisher: { '@id': ID.organizacion }
    }
  ];

  const pagina: Record<string, unknown> = {
    '@type': d.tipo === 'coleccion' ? 'CollectionPage' : 'WebPage',
    '@id': idPagina,
    url,
    name: d.titulo,
    description: d.descripcion,
    inLanguage: site.lang,
    isPartOf: { '@id': ID.sitio },
    primaryImageOfPage: { '@type': 'ImageObject', url: d.imagen, width: 1200, height: 630 }
  };
  if (d.tipo === 'inicio') pagina.about = { '@id': ID.organizacion };

  if (d.migas && d.migas.length > 1) {
    const idMigas = `${url}#breadcrumb`;
    pagina.breadcrumb = { '@id': idMigas };
    nodos.push({
      '@type': 'BreadcrumbList',
      '@id': idMigas,
      itemListElement: d.migas.map((m, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: m.nombre,
        item: urlAbsoluta(m.href)
      }))
    });
  }

  if (d.articulo) {
    const a = d.articulo;
    pagina.datePublished = fecha(a.publicado);
    pagina.dateModified = fecha(a.actualizado ?? a.publicado);
    nodos.push({
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: d.titulo,
      description: d.descripcion,
      inLanguage: site.lang,
      url,
      mainEntityOfPage: { '@id': idPagina },
      isPartOf: { '@id': ID.sitio },
      image: d.imagen,
      datePublished: fecha(a.publicado),
      dateModified: fecha(a.actualizado ?? a.publicado),
      articleSection: a.seccion,
      ...(a.keywords?.length ? { keywords: a.keywords.join(', ') } : {}),
      author: { '@id': ID.organizacion },
      publisher: { '@id': ID.organizacion }
    });
  }

  if (d.faqs?.length) {
    nodos.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: d.faqs.map((f) => ({
        '@type': 'Question',
        name: f.pregunta,
        acceptedAnswer: { '@type': 'Answer', text: f.respuesta }
      }))
    });
  }

  nodos.splice(2, 0, pagina);
  return { '@context': 'https://schema.org', '@graph': nodos };
}

/** JSON seguro dentro de <script>: «<» nunca cierra la etiqueta. */
export const jsonLdSeguro = (obj: unknown) => JSON.stringify(obj).replace(/</g, '\\u003c');
