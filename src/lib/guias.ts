import { getCollection, type CollectionEntry } from 'astro:content';
import { categorias, type Categoria } from '@/config/site';

export type Guia = CollectionEntry<'guias'>;
export const rutaDe = (g: Guia) => `/guias/${g.id}/`;
export const guiasPublicadas = async () => (await getCollection('guias', (g) => !g.data.borrador)).sort((a, b) => a.data.orden - b.data.orden);
/** Temas en el orden de la configuración, cada uno con sus guías; sin temas vacíos. */
export const guiasPorTema = async () => {
  const todas = await guiasPublicadas();
  return (Object.keys(categorias) as Categoria[])
    .map((clave) => ({ clave, ...categorias[clave], guias: todas.filter((g) => g.data.categoria === clave) }))
    .filter((c) => c.guias.length > 0);
};
