// Fuente única de verdad del sitio (SSoT). Todo lo que nombre al sitio sale de aquí.
// Sin datos de contacto: steamdeck.mx es un sitio de guías sin empresa detrás todavía.
// Cuando haya cliente o giro comercial, los datos reales entran aquí y en ningún otro lado.
export const site = {
  name: 'steamdeck.mx',
  domain: 'steamdeck.mx',
  url: 'https://steamdeck.mx',
  lang: 'es-MX',
  tagline: 'Guías de Steam Deck en español para México',
  description:
    'Guías independientes sobre Steam Deck para México: cómo comprarla, LCD u OLED, configuración inicial, accesorios, juegos verificados y solución de problemas.',
  /** Aviso de marcas: nominativo, en pie y en «Acerca». No se retira. */
  avisoMarcas:
    'Sitio independiente. No está afiliado a Valve Corporation ni respaldado por ella. Steam, Steam Deck y SteamOS son marcas de Valve Corporation.',
  /** Origen de las guías: se declara en cada página para que nadie las tome por oficiales. */
  editor: 'Equipo editorial de steamdeck.mx'
} as const;

export type Categoria = 'comprar' | 'configurar' | 'accesorios' | 'juegos' | 'soporte';

/** Nombre visible de cada categoría. La clave es la que lleva el frontmatter. */
export const categorias: Record<Categoria, { nombre: string; descripcion: string }> = {
  comprar: {
    nombre: 'Comprar',
    descripcion: 'Qué modelo elegir y cómo conseguir una Steam Deck desde México.'
  },
  configurar: {
    nombre: 'Configurar',
    descripcion: 'Primer encendido, cuenta, idioma, modo escritorio y actualizaciones.'
  },
  accesorios: {
    nombre: 'Accesorios',
    descripcion: 'Dock, microSD, funda, cargador y lo que sí vale la pena.'
  },
  juegos: {
    nombre: 'Juegos',
    descripcion: 'Programa Deck Verified y cómo saber qué corre bien.'
  },
  soporte: {
    nombre: 'Soporte',
    descripcion: 'Problemas comunes y cómo resolverlos sin abrir la consola.'
  }
};

/** Navegación principal. El ancla es la palabra clave del destino (regla CON-02). */
export const navegacion = [
  { href: '/guias/', texto: 'Guías de Steam Deck' },
  { href: '/acerca/', texto: 'Acerca del sitio' }
] as const;
