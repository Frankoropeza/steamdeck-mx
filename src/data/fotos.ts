import type { Categoria } from '@/config/site';

/** Fotos del sitio y su texto alternativo: describe lo que se ve. La consola es genérica, sin marca. */
export const FOTOS = {
  'jugar-consola-portatil-sofa': 'Persona recostada en un sofá juega con una consola portátil',
  'juegos-consola-portatil-mesa': 'Dos amigos comparten una consola portátil en la mesa del comedor',
  'consola-portatil-television-controles': 'Dos personas juegan con controles frente a la televisión, con la consola portátil en su base',
  'comprar-consola-portatil-caja': 'Manos revisan una consola portátil recién sacada de su caja',
  'configurar-consola-portatil-escritorio': 'Persona configura una consola portátil en su escritorio',
  'accesorios-consola-portatil': 'Consola portátil con tarjeta de memoria, concentrador USB-C, cargador, audífonos y estuche',
  'limpiar-consola-portatil': 'Manos limpian la pantalla de una consola portátil con un paño',
} as const;

export type NombreFoto = keyof typeof FOTOS;

export const FOTO_TEMA: Record<Categoria, NombreFoto> = {
  juegos: 'juegos-consola-portatil-mesa',
  jugar: 'consola-portatil-television-controles',
  comprar: 'comprar-consola-portatil-caja',
  configurar: 'configurar-consola-portatil-escritorio',
  accesorios: 'accesorios-consola-portatil',
  soporte: 'limpiar-consola-portatil',
};
