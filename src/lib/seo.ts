// SEO del sitio: metas ajustadas a SERP y JSON-LD por tipo de página.
// Regla dura: cero aggregateRating, cero reseñas, cero datos que no estén en el contenido.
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

export type Miga = { nombre: string; href: string };

export function jsonLdWebSite() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.name,
    url: site.url,
    inLanguage: site.lang,
    description: site.description,
    publisher: { '@type': 'Organization', name: site.name, url: site.url }
  };
}

export function jsonLdBreadcrumbs(migas: Miga[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: migas.map((m, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: m.nombre,
      item: urlAbsoluta(m.href)
    }))
  };
}

export interface ArticuloLd {
  titulo: string;
  descripcion: string;
  path: string;
  publicado: Date;
  actualizado?: Date;
  seccion: string;
  keywords?: readonly string[];
}

export function jsonLdArticulo(a: ArticuloLd) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.titulo,
    description: a.descripcion,
    inLanguage: site.lang,
    mainEntityOfPage: urlAbsoluta(a.path),
    datePublished: a.publicado.toISOString().slice(0, 10),
    dateModified: (a.actualizado ?? a.publicado).toISOString().slice(0, 10),
    articleSection: a.seccion,
    keywords: a.keywords?.join(', '),
    author: { '@type': 'Organization', name: site.editor, url: site.url },
    publisher: { '@type': 'Organization', name: site.name, url: site.url }
  };
}

export function jsonLdFaq(faqs: ReadonlyArray<{ pregunta: string; respuesta: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.pregunta,
      acceptedAnswer: { '@type': 'Answer', text: f.respuesta }
    }))
  };
}

export function jsonLdColeccion(nombre: string, descripcion: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: nombre,
    description: descripcion,
    url: urlAbsoluta(path),
    inLanguage: site.lang,
    isPartOf: { '@type': 'WebSite', name: site.name, url: site.url }
  };
}
